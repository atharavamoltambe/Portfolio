import { ArrowRight } from "lucide-react";
import SplitText from "../components/reactbits/SplitText";
import { siteConfig } from "../data/siteConfig";

export default function Hero() {
  return (
    <section
      id="top"
      className="border-b border-[#1B3760] bg-[#06101F] py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-5xl items-center gap-12 px-6 md:grid-cols-12 md:gap-10">
        {/* Left: Editorial introduction */}
        <div className="md:col-span-7">
          <p className="font-mono text-base tracking-wide text-[#7DA8FF] sm:text-sm">
            {siteConfig.metaLine}
          </p>

          <SplitText
            text={siteConfig.headline}
            tag="h1"
            splitType="words"
            delay={45}
            duration={0.6}
            from={{ opacity: 0, y: 14 }}
            to={{ opacity: 1, y: 0 }}
            className="font-editorial mt-4 text-4xl font-medium leading-[1.12] tracking-tight text-[#EAF0FA] sm:text-5xl lg:text-[3.35rem]"
          />

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#9BAEC9]">
            {siteConfig.supportingCopy}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-md bg-[#7DA8FF] px-5 py-2.5 text-base font-medium text-[#06101F] transition-colors duration-150 hover:bg-[#9BBFFF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7DA8FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#06101F] sm:text-sm"
            >
              View projects
              <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </a>

            <a
              href="#contact"
              className="border-b border-[#1B3760] pb-0.5 text-base font-medium text-[#EAF0FA] transition-colors duration-150 hover:border-[#7DA8FF] hover:text-[#7DA8FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7DA8FF] sm:text-sm"
            >
              Contact me
            </a>
          </div>
        </div>

        {/* Right: Editorial tilted print card with layered navy geometry */}
        <div className="md:col-span-5">
          <div className="relative mx-auto max-w-[300px] py-4 sm:max-w-[320px] md:ml-auto md:mr-4">
            {/* Top-right accent circle */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 top-0 h-20 w-20 rounded-full border border-[#1B3760] bg-[#102442]"
            />

            {/* Bottom-left tilted backing shape */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2 -left-6 h-40 w-36 -rotate-12 rounded-sm border border-[#1B3760] bg-[#0A1930]"
            />

            {/* Tilted photo print card */}
            <figure className="relative rotate-[1.75deg] rounded-sm border border-[#1B3760] bg-[#102442] p-3 shadow-2xl shadow-[#030812]/80 transition-transform duration-300 ease-out hover:rotate-0 motion-reduce:rotate-0 motion-reduce:transition-none">
              <div className="aspect-[4/5] overflow-hidden bg-[#06101F]">
                <img
                  src={siteConfig.photo.src}
                  alt={siteConfig.photo.alt}
                  className="h-full w-full object-cover object-top"
                  loading="eager"
                />
              </div>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
