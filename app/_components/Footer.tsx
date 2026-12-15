import { site } from "@/data/site";
import Mark from "./Mark";
import { ArrowLink } from "./ui";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-line px-5 pb-6 pt-10 text-[15px] md:px-8">
      <div className="grid gap-8 md:grid-cols-12">
        <div className="md:col-span-6">
          <p className="flex items-baseline gap-2 font-semibold tracking-[0.06em]">
            <Mark />
            {site.name}
          </p>
          <p className="mt-1 text-mute">{site.tagline}</p>
        </div>

        <div className="flex flex-col gap-1 md:col-span-3">
          <a href={`mailto:${site.email}`} className="hover:text-mute">
            {site.email}
          </a>
          <a
            href={site.instagram.url}
            target="_blank"
            rel="noreferrer"
            className="hover:text-mute"
          >
            Instagram {site.instagram.handle}
          </a>
        </div>

        <div className="flex flex-col gap-1 md:col-span-3">
          <p>{site.location}</p>
          <ArrowLink href="/contact" className="self-start">
            Project inquiry
          </ArrowLink>
        </div>
      </div>

      <p className="mt-12 text-mute">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </p>
    </footer>
  );
}
