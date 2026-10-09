import { admin } from "@/server/db";

/**
 * Creates an account. The email is marked as confirmed straight away so people
 * can start without waiting for an email. Before public launch, switch this to
 * a confirmation email so nobody can sign up with someone else's address.
 */
export async function POST(req: Request) {
  try {
    const { name, email, password } = (await req.json()) as { name?: string; email?: string; password?: string };
    const mail = String(email ?? "").trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(mail)) return Response.json({ error: "Enter a valid email address." }, { status: 400 });
    if (String(password ?? "").length < 8) return Response.json({ error: "Use at least 8 characters for your password." }, { status: 400 });
    const { error } = await admin().auth.admin.createUser({ email: mail, password, email_confirm: true, user_metadata: { full_name: String(name ?? "").trim().slice(0, 80) } });
    if (error) {
      const taken = /already|registered|exists/i.test(error.message);
      return Response.json({ error: taken ? "An account with this email already exists. Log in instead." : error.message }, { status: taken ? 409 : 400 });
    }
    return Response.json({ ok: true });
  } catch (err) {
    return Response.json({ error: err instanceof Error ? err.message : "Could not create the account." }, { status: 500 });
  }
}
