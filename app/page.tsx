import { Header } from "@/components/sections/header";
import { Footer } from "@/components/sections/footer";

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/*
          AI: replace this placeholder with the demo landing page sections.
          - Read DESIGN.md and follow its tokens (colors, typography, spacing, voice).
          - Build hero + features + cta + any other sections that fit the brief.
          - Put each section in components/sections/ as its own file.
          - Korean for all visible copy.
        */}
        <section className="mx-auto flex max-w-5xl flex-col items-center justify-center gap-4 px-6 py-32 text-center">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">
            Demo placeholder
          </h1>
          <p className="text-muted-foreground max-w-prose">
            AI가 이 페이지를 DESIGN.md와 브리프에 맞춰 다시 작성합니다.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
