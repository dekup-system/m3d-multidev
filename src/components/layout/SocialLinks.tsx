import { Youtube } from "lucide-react";

const SOCIAL_LINKS = [
  { name: "YouTube", href: "https://www.youtube.com/@m3dmultidev" },
] as const;

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {SOCIAL_LINKS.map((link) => (
        <a
          key={link.name}
          href={link.href}
          target="_blank"
          rel="me noopener noreferrer"
          aria-label={`M3D Multidev no ${link.name}`}
          title={`M3D Multidev no ${link.name}`}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E4E4E7] bg-white/85 text-[#52525B] transition-colors hover:border-[#008CDD] hover:text-[#008CDD]"
        >
          <Youtube className="h-4 w-4" aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

export default SocialLinks;
