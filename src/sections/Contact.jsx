import { ArrowUpRight, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "../components/BrandIcons";
import { siteConfig } from "../data/siteConfig";

export default function Contact() {
  const { heading, description, email, githubUrl, linkedinUrl } = siteConfig.contact;

  return (
    <section id="contact" className="bg-[#06101F] py-16 sm:py-22">
      <div className="mx-auto grid max-w-5xl gap-8 px-6 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-5">
          <h2 className="font-editorial text-3xl font-medium tracking-tight text-[#EAF0FA] sm:text-4xl">
            {heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#9BAEC9] sm:text-base">
            {description}
          </p>
        </div>

        <div id="contact-channels" className="md:col-span-7 md:self-center">
          <div className="divide-y divide-[#1B3760] border-y border-[#1B3760]">
            <div className="flex items-center justify-between py-4">
              <span className="font-mono text-sm text-[#9BAEC9]">Email</span>
              {email ? (
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-2 text-sm text-[#EAF0FA] transition-colors hover:text-[#7DA8FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7DA8FF]"
                >
                  <Mail className="h-4 w-4 text-[#7DA8FF]" aria-hidden="true" />
                  <span>{email}</span>
                </a>
              ) : (
                <span className="font-mono text-xs text-[#9BAEC9]">
                  Add email in src/data/siteConfig.js
                </span>
              )}
            </div>

            <div className="flex items-center justify-between py-4">
              <span className="font-mono text-sm text-[#9BAEC9]">GitHub</span>
              {githubUrl ? (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-[#EAF0FA] transition-colors hover:text-[#7DA8FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7DA8FF]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub profile</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#9BAEC9]" />
                </a>
              ) : (
                <span className="font-mono text-xs text-[#9BAEC9]">
                  Add URL in src/data/siteConfig.js
                </span>
              )}
            </div>

            <div className="flex items-center justify-between py-4">
              <span className="font-mono text-sm text-[#9BAEC9]">LinkedIn</span>
              {linkedinUrl ? (
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-[#EAF0FA] transition-colors hover:text-[#7DA8FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7DA8FF]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn profile</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#9BAEC9]" />
                </a>
              ) : (
                <span className="font-mono text-xs text-[#9BAEC9]">
                  Add URL in src/data/siteConfig.js
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
