import { socialLinks } from "@/data/socials";

export default function SocialLinks() {
  return (
    <div
      className="
        mt-10
        grid
        grid-cols-3
        gap-3
        w-full
        max-w-[480px]
      "
    >
      {socialLinks.map((link) => {
        const Icon = link.icon;
        return (
          <a
            key={link.name}
            href={link.href}
            target={link.href ? "_blank" : undefined}
            rel={link.href ? "noopener noreferrer" : undefined}
            className="
              h-12
              rounded-xl
              border
              border-zinc-800
              bg-zinc-950
              flex
              items-center
              justify-center
              gap-2
              transition-all
              duration-300
              hover:-translate-y-1
              hover:border-zinc-700
              hover:bg-zinc-900
            "
          >
            {Icon && (
              <Icon
                className={`${link.color} text-lg transition-transform duration-300 group-hover:scale-110`}
              />
            )}
            <span className="text-sm font-medium">
              {link.name}
            </span>
          </a>
        );
      })}
    </div>
  );
}