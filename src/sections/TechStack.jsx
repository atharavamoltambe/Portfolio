import ScrollReveal from "../components/reactbits/ScrollReveal";
import { toolkitCategories } from "../data/techStack";

export default function TechStack() {
  return (
    <section
      id="toolkit"
      className="border-b border-[#1B3760] bg-[#06101F] py-18 sm:py-24"
    >
      <div className="mx-auto grid max-w-5xl gap-10 px-6 md:grid-cols-12 md:gap-12">
        {/* Left: Editorial heading */}
        <div className="text-center md:col-span-4 md:self-center">
          <h2 className="font-editorial text-5xl font-semibold leading-[1.08] tracking-tight text-[#EAF0FA] sm:text-6xl">
            Tech <span className="italic text-[#7DA8FF]">Stack.</span>
          </h2>
        </div>

        {/* Right: Clean 2-column numbered category grid */}
        <div className="md:col-span-8">
          <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
            {toolkitCategories.map((group, idx) => (
              <ScrollReveal
                key={group.category}
                baseOpacity={0}
                translateY={10}
                duration={0.45}
                className="h-full"
              >
                <div className="h-full border-b border-[#1B3760] pb-6">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-sm font-bold text-[#7DA8FF]">
                      0{idx + 1}
                    </span>
                    <h3 className="font-editorial text-2xl font-semibold text-[#EAF0FA] sm:text-3xl">
                      {group.category}
                    </h3>
                  </div>

                  <p className="mt-3 pl-8 text-lg font-bold leading-relaxed text-[#9BAEC9] sm:text-xl">
                    {group.items.map((item) => item.name).join(", ")}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
