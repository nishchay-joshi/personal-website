import { socialLinks } from "@/data/socials";

export default function SocialLinks() {
  return (
    <div
      className="
        mt-10
        grid
        w-full
        max-w-[31.25rem]
        grid-cols-2
        gap-3

        sm:grid-cols-3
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
              flex
              h-12
              items-center
              justify-center
              gap-2
              rounded-xl
              border
              border-zinc-800
              bg-zinc-950
              transition-all
              duration-300
              hover:-translate-y-1
              hover:border-zinc-700
              hover:bg-zinc-900
            "
          >
            {Icon && (
              <Icon
                className={`${link.color} text-lg`}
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