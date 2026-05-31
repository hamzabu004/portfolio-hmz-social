import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { ButtonPrimary } from "@/components/ButtonPrimary";
import { Navbar } from "@/components/Navbar";

const description =
  "A portfolio for a Computer Scientist specializing in Product Development, Data Extraction, Business Intelligence, Process Automation, Visual Intelligence, HPC Solutions, and Technical Training.";

export const metadata: Metadata = {
  title: "Hamza — Computer Scientist | HMZ.SOCIAL",
  description,
  openGraph: {
    title: "Hamza — Computer Scientist | HMZ.SOCIAL",
    description,
  },
};

export default function Home() {
  return (
    <div className="grid min-h-screen grid-rows-[auto_1fr] bg-background text-foreground">
      <Navbar />
      <main id="top" className="grid min-h-full grid-cols-1">
        <Hero />

        <section id="main" className="mx-auto grid w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid gap-6 border-t border-hairline pt-8 md:grid-cols-12 md:gap-6">
            <div className="md:col-span-4">
              <p className="type-label-caps text-foreground/70">02 — MAIN</p>
              <h2 className="type-h1 mt-2 text-foreground">Architectural minimalism with technical depth.</h2>
            </div>
            <div className="md:col-span-8 md:grid md:grid-cols-2 md:gap-6">
              <p className="type-body-md text-foreground/80">
                HMZ.SOCIAL is a concise portfolio space for product-minded engineering work, data extraction systems,
                analytics, automation, and technically rigorous training.
              </p>
              <p className="type-body-md mt-4 text-foreground/80 md:mt-0">
                The layout emphasizes strong typography, precise spacing, and clear hierarchy so the work can speak
                with editorial confidence.
              </p>
            </div>
          </div>
        </section>

        <section id="project" className="mx-auto grid w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="border-t border-hairline pt-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="type-label-caps text-foreground/70">03 — PROJECT</p>
                <h2 className="type-h1 mt-2 text-foreground">Selected focus areas</h2>
              </div>
              <p className="type-body-md max-w-xl text-foreground/80">
                Project examples and case studies can live here later. For now, these cards establish the structure
                and visual language for the expanded portfolio.
              </p>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {[
                "Product systems and delivery",
                "Data extraction and intelligence pipelines",
                "Automation, HPC, and technical training",
              ].map((item) => (
                <article key={item} className="border border-hairline bg-background p-4 shadow-[0_0_0_1px_var(--color-hairline)]">
                  <p className="type-label-caps text-foreground/60">Case Study</p>
                  <h3 className="type-h1 mt-3 text-foreground" style={{ fontSize: "1.75rem" }}>
                    {item}
                  </h3>
                  <p className="type-body-md mt-3 text-foreground/80">
                    Placeholder editorial content for the eventual project narrative and outcomes.
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="extra" className="mx-auto grid w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="border-t border-hairline pt-8">
            <p className="type-label-caps text-foreground/70">04 — EXTRA</p>
            <div className="mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl space-y-4">
                <h2 className="type-h1 text-foreground">Let&apos;s build something sharp.</h2>
                <p className="type-body-md text-foreground/80">
                  Use this section for direct contact, scheduling, or a short project intake summary once you are
                  ready to publish the full site.
                </p>
              </div>

              <ButtonPrimary asChild>
                <a href="mailto:hello@hmz.social">Let&apos;s Talk</a>
              </ButtonPrimary>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
