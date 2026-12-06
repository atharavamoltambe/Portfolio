import { siteConfig } from "../data/siteConfig";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#1B3760] bg-[#06101F] py-7">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6">
        <p className="font-mono text-sm text-[#9BAEC9]">
          © {year} {siteConfig.name}
        </p>
      </div>
    </footer>
  );
}
