import SiteHeader from "@/components/site-header";
import YesPunkStage from "@/components/yespunk-stage";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-black">
      <SiteHeader current="home" />

      <main className="mx-auto w-full max-w-4xl px-6 py-10">
        <YesPunkStage />

        <section className="mt-10 border-b border-black/50 py-4">
        </section>

        <footer className="pt-6">
          <div className="font-display text-[14px] uppercase tracking-[0.2em]">
            Links
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-body text-[15px] leading-7">
            <div>
              API:{" "}
              <a
                className="underline"
                href="https://api.yespunks.xyz"
                target="_blank"
                rel="noreferrer"
              >
                api.yespunks.xyz
              </a>
            </div>

            <div>
              GitHub:{" "}
              <a
                className="underline"
                href="https://github.com/yespunks"
                target="_blank"
                rel="noreferrer"
              >
                github.com/yespunks
              </a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}