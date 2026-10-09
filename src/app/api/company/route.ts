import type { Company } from "@/lib/company";
import { admin, userFrom } from "@/server/db";

const clean = (s: unknown, max = 300) => String(s ?? "").trim().slice(0, max);

/** The signed-in user's company with its brand kit and rules, or null if they have not set one up. */
export async function GET(req: Request) {
  try {
    const user = await userFrom(req);
    if (!user) return Response.json({ error: "Please log in." }, { status: 401 });
    const s = admin();
    const { data: member } = await s.from("memberships").select("company_id,role").eq("user_id", user.id).order("created_at").limit(1).maybeSingle();
    if (!member) return Response.json({ company: null });
    const [{ data: c }, { data: kit }, { data: banned }, { data: sub }] = await Promise.all([
      s.from("companies").select("*").eq("id", member.company_id).single(),
      s.from("brand_kits").select("*").eq("company_id", member.company_id).single(),
      s.from("banned_phrases").select("phrase").eq("company_id", member.company_id),
      s.from("subscriptions").select("plan,status,posts_per_month,current_period_end").eq("company_id", member.company_id).single(),
    ]);
    if (!c) return Response.json({ company: null });
    const company: Company = {
      name: c.name, industry: c.industry, city: c.city ?? "", language: c.language, website: c.website ?? "",
      logo: "", logoTransparent: "",
      social: { instagram: "", linkedin: "", facebook: "", youtube: "", ...(c.social ?? {}) },
      description: kit?.description ?? "", colours: kit?.colours ?? [], fonts: kit?.fonts ?? [],
      phone: kit?.contact?.phone ?? "", email: kit?.contact?.email ?? "",
      banned: (banned ?? []).map((b) => b.phrase), requiredLine: kit?.required_line ?? "",
    };
    return Response.json({ company, role: member.role, subscription: sub, email: user.email });
  } catch (err) {
    return Response.json({ error: err instanceof Error ? err.message : "Could not load your company." }, { status: 500 });
  }
}

/** Saves the company set-up. Creates the company the first time, updates it after that. */
export async function POST(req: Request) {
  try {
    const user = await userFrom(req);
    if (!user) return Response.json({ error: "Please log in." }, { status: 401 });
    const c = (await req.json()) as Company;
    if (clean(c.name).length < 2) return Response.json({ error: "Company name is required." }, { status: 400 });
    const s = admin();
    const fields = { name: clean(c.name, 120), industry: clean(c.industry, 60), city: clean(c.city, 80), language: clean(c.language, 40), website: clean(c.website), social: c.social ?? {} };

    const { data: member } = await s.from("memberships").select("company_id,role").eq("user_id", user.id).order("created_at").limit(1).maybeSingle();
    let id = member?.company_id as string | undefined;
    if (id) {
      if (member!.role !== "owner") return Response.json({ error: "Only the owner can change the company set-up." }, { status: 403 });
      const { error } = await s.from("companies").update(fields).eq("id", id);
      if (error) throw new Error(error.message);
    } else {
      // A database trigger makes this user the owner and starts the trial.
      const { data, error } = await s.from("companies").insert({ ...fields, created_by: user.id }).select("id").single();
      if (error) throw new Error(error.message);
      id = data.id;
    }

    const kit = await s.from("brand_kits").update({
      description: clean(c.description, 1000),
      colours: (c.colours ?? []).filter((h) => /^#[0-9a-f]{6}$/i.test(h)).slice(0, 8),
      fonts: (c.fonts ?? []).map((f) => clean(f, 40)).slice(0, 5),
      contact: { phone: clean(c.phone, 40), email: clean(c.email, 120) },
      required_line: clean(c.requiredLine, 300),
      updated_at: new Date().toISOString(),
    }).eq("company_id", id);
    if (kit.error) throw new Error(kit.error.message);

    const phrases = [...new Set((c.banned ?? []).map((b) => clean(b, 80).toLowerCase()).filter(Boolean))].slice(0, 60);
    await s.from("banned_phrases").delete().eq("company_id", id);
    if (phrases.length) {
      const ins = await s.from("banned_phrases").insert(phrases.map((phrase) => ({ company_id: id, phrase })));
      if (ins.error) throw new Error(ins.error.message);
    }
    return Response.json({ ok: true, companyId: id });
  } catch (err) {
    return Response.json({ error: err instanceof Error ? err.message : "Could not save your company." }, { status: 500 });
  }
}
