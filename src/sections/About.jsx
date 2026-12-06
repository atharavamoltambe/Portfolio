import FadeContent from "../components/reactbits/FadeContent";

export default function About() {
  return (
    <section
      id="about"
      className="border-b border-[#1B3760] bg-[#06101F] py-18 sm:py-24"
    >
      <div className="mx-auto grid max-w-5xl gap-8 px-6 md:grid-cols-12 md:gap-12">
        <FadeContent duration={500} className="text-center md:col-span-4 md:self-center">
          <h2 className="font-editorial text-4xl font-semibold tracking-tight text-[#EAF0FA] sm:text-5xl">
            About
          </h2>
        </FadeContent>

        <div className="md:col-span-8">
          <FadeContent duration={550} delay={60}>
            <div className="space-y-5 text-lg leading-relaxed text-[#EAF0FA] sm:text-xl">
              <p>
                I'm a second-year Computer Engineering student at Smt. Indira Gandhi College of
                Engineering with a strong curiosity for how things work beneath the surface.
              </p>
              <p>
                I approach problems with structured thinking, patience in debugging, and a focus on
                clarity and reliability—preferring to understand a problem deeply, build step by
                step, and learn through real implementation.
              </p>
            </div>
          </FadeContent>
        </div>
      </div>
    </section>
  );
}
