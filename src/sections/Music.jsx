import CurvedLoop from "../components/reactbits/CurvedLoop";

export default function Music() {
  return (
    <section
      id="music"
      className="border-b border-[#1B3760] bg-[#06101F] py-16 text-[#EAF0FA] sm:py-22"
    >
      <div className="mx-auto grid max-w-5xl gap-8 px-6 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-4">
          <h2 className="font-editorial text-3xl font-medium leading-tight tracking-tight text-[#EAF0FA] sm:text-4xl">
            Outside the code
          </h2>
          <p className="font-editorial mt-3 text-3xl font-medium leading-tight tracking-tight text-[#EAF0FA] sm:text-4xl">
            Between logic and melody.
          </p>
        </div>

        <div className="space-y-5 text-base leading-relaxed text-[#EAF0FA] md:col-span-8 sm:text-lg">
          <p>
            Away from software and terminals, I play the harmonium and study Hindustani classical
            music.
          </p>
          <p>
            I am currently pursuing{" "}
            <span className="font-medium">
              Visharad in Music from Gandharva Mahavidyalaya
            </span>
            . Working through ragas and reed phrasing takes patience, attentive listening, and
            steady practice—the same habits I try to bring to building software.
          </p>
        </div>
      </div>

      <div className="mt-10 border-t border-[#1B3760]/70 pt-4">
        <CurvedLoop
          marqueeText="ENGINEERING · MUSIC · CURIOSITY · "
          speed={0.55}
          curveAmount={90}
          direction="left"
          interactive={false}
        />
      </div>
    </section>
  );
}
