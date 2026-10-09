import { Logo, Mark } from "@/components/logo";

/** Logo sheet. `npm run brand` captures each block as a transparent PNG into public/brand. */
export default function BrandAssets() {
  return (
    <main className="space-y-10 p-10">
      <h1 className="text-2xl font-bold">Sabhaa logo files</h1>
      <div className="flex flex-wrap items-center gap-10">
        <div id="logo-light" className="inline-block p-6"><Logo size={96} tone="light" /></div>
        <div className="rounded-3xl bg-cream"><div id="logo-dark" className="inline-block p-6"><Logo size={96} tone="dark" /></div></div>
        <div id="mark-light" className="inline-block p-4"><Mark size={256} tone="light" /></div>
        <div className="rounded-3xl bg-cream"><div id="mark-dark" className="inline-block p-4"><Mark size={256} tone="dark" /></div></div>
        <div id="app-icon" className="grid size-[256px] place-items-center rounded-[56px] bg-ink"><Mark size={190} tone="light" /></div>
      </div>
    </main>
  );
}
