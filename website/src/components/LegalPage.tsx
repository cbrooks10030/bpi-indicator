import { Footer } from "./Footer";
import { Header } from "./Header";

export function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <Header variant="main" />
      <main id="main" className="container-x max-w-3xl py-16">
        <h1 className="text-4xl font-extrabold tracking-tight">{title}</h1>
        <div className="prose-legal mt-6">{children}</div>
      </main>
      <Footer variant="main" />
    </>
  );
}
