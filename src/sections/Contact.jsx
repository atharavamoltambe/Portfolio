import { ArrowUpRight, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "../components/BrandIcons";
import { siteConfig } from "../data/siteConfig";

export default function Contact() {
  const { heading, description, email, githubUrl, linkedinUrl } = siteConfig.contact;

  return (
    <section id="contact" className="bg-[#06101F] py-16 sm:py-22">
      <div className="mx-auto grid max-w-5xl gap-8 px-6 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-5">
          <h2 className="font-editorial text-4xl font-semibold tracking-tight text-[#EAF0FA]">
            {heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#9BAEC9]">
            {description}
          </p>
        </div>

        <div id="contact-channels" className="md:col-span-7 md:self-center">
          <div className="divide-y divide-[#1B3760] border-y border-[#1B3760]">
            <div className="flex flex-wrap items-center justify-between gap-2 py-4">
              <span className="font-mono text-base text-[#9BAEC9] sm:text-sm">Email</span>
              {email ? (
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-2 break-all text-base text-[#EAF0FA] transition-colors hover:text-[#7DA8FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7DA8FF] sm:text-sm"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#7DA8FF]" aria-hidden="true" />
                  <span>{email}</span>
                </a>
              ) : (
                <span className="font-mono text-sm text-[#9BAEC9]">
                  Add email in src/data/siteConfig.js
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 py-4">
              <span className="font-mono text-base text-[#9BAEC9] sm:text-sm">GitHub</span>
              {githubUrl ? (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-base text-[#EAF0FA] transition-colors hover:text-[#7DA8FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7DA8FF] sm:text-sm"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub profile</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#9BAEC9]" />
                </a>
              ) : (
                <span className="font-mono text-sm text-[#9BAEC9]">
                  Add URL in src/data/siteConfig.js
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 py-4">
              <span className="font-mono text-base text-[#9BAEC9] sm:text-sm">LinkedIn</span>
              {linkedinUrl ? (
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-base text-[#EAF0FA] transition-colors hover:text-[#7DA8FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7DA8FF] sm:text-sm"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn profile</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#9BAEC9]" />
                </a>
              ) : (
                <span className="font-mono text-sm text-[#9BAEC9]">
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
