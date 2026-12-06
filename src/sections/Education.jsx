import BlurText from "../components/reactbits/BlurText";
import { educationEntries } from "../data/education";

export default function Education() {
  return (
    <section
      id="education"
      className="border-b border-[#1B3760] bg-[#06101F] py-18 sm:py-24"
    >
      <div className="mx-auto grid max-w-5xl gap-10 px-6 md:grid-cols-12 md:gap-12">
        {/* Left: Section heading */}
        <div className="md:col-span-4">
          <BlurText
            text="Education"
            as="h2"
            delay={70}
            stepDuration={0.35}
            blur={5}
            className="font-editorial text-4xl font-semibold tracking-tight text-[#EAF0FA] sm:text-5xl"
          />
        </div>

        {/* Right: Vertical timeline */}
        <div className="md:col-span-8">
          <div className="relative pl-8">
            {/* Vertical timeline line */}
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-2 top-2 w-px bg-[#1B3760]"
            />

            <div className="space-y-8">
              {educationEntries.map((entry) => (
                <article key={entry.id} className="relative">
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] top-1.5 h-3 w-3 rounded-full border-2 border-[#7DA8FF] bg-[#06101F]"
                  />

                  <p className="font-mono text-base font-bold tracking-wide text-[#7DA8FF] sm:text-sm">
                    {entry.period}
                  </p>
                  <h3 className="font-editorial mt-2 text-2xl font-semibold text-[#EAF0FA] sm:text-3xl">
                    {entry.degree}
                  </h3>
                  <p className="mt-1.5 text-lg font-medium text-[#9BAEC9]">
                    {entry.institution}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
