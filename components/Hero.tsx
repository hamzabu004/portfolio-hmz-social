import { ButtonPrimary } from "@/components/ButtonPrimary";
import { ServicesMarquee } from "@/components/ServicesMarquee";

function PortraitPlaceholder() {
  return (
    <div className="mx-auto w-full max-w-[280px] overflow-hidden border border-border bg-background shadow-[5px_5px_0_0_var(--color-shadow-color)] sm:max-w-[320px] md:max-w-[300px] lg:max-w-[250px]">
      <div className="relative aspect-[4/5] w-full bg-hairline/40">
        <svg aria-hidden="true" viewBox="0 0 400 500" className="absolute inset-0 h-full w-full text-foreground/20">
          <rect width="400" height="500" fill="none" />
          <circle cx="200" cy="165" r="58" fill="currentColor" />
          <path
            d="M122 388c0-57 35-99 78-99s78 42 78 99v20H122v-20Z"
            fill="currentColor"
          />
          <path
            d="M157 174c14-22 35-34 43-34s29 12 43 34c11 16 17 34 17 55 0 22-8 38-22 47-12 8-25 13-38 13s-26-5-38-13c-14-9-22-25-22-47 0-21 6-39 17-55Z"
            fill="var(--background)"
          />
          <path d="M171 160c6-8 18-16 29-16s23 8 29 16" stroke="currentColor" strokeWidth="10" strokeLinecap="round" fill="none" />
          <path d="M160 224c11 10 26 16 40 16s29-6 40-16" stroke="currentColor" strokeWidth="8" strokeLinecap="round" fill="none" opacity="0.6" />
        </svg>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="mx-auto w-full max-w-6xl py-8">
      <div className="grid gap-3 md:grid-cols-14 md:gap-4">
        <div className="space-y-4 md:col-span-5 md:row-start-2">
          <p className="type-label-caps md:hidden text-foreground/70">01 — INTRODUCTION</p>

        </div>

        <div className="space-y-4 md:col-span-7 md:col-start-6 md:row-start-1 pt-12">
          <p className="section-heading hidden text-foreground/70 md:block">01 — INTRODUCTION</p>
          <h1 id="hero-heading" className="type-display-hero text-foreground">
            COMPUTER SCIENTIST
          </h1>
          <div className="hidden h-px bg-hairline md:block" />
          <div className="flex items-center gap-3 text-foreground/80 mt-12">
            <p className="type-label-caps whitespace-nowrap text-xs sm:text-sm font-semibold tracking-widest">Providing services in</p>
            <div className="flex-1 min-w-0">
              <ServicesMarquee />
            </div>
          </div>
        </div>

        <div className="space-y-4 md:col-span-5 md:row-start-1">
          <div className={"flex flex-col items-center gap-4 md:gap-6 lg:gap-8"}>
            <PortraitPlaceholder />
            <div className="space-y-1">
              <p className="type-h1 text-foreground">Hamza Tariq</p>
              <p className="type-label-caps text-foreground/70">PORTFOLIO</p>
            </div>
          </div>
        </div>

        <div className="md:hidden">
          <ButtonPrimary asChild>
            <a href="#project">View work</a>
          </ButtonPrimary>
        </div>
      </div>
    </section>
  );
}
