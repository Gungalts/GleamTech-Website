const socialLinks = [
  { name: "X", href: "https://x.com/GleamTech_id", slug: "x" },
  { name: "Instagram", href: "https://www.instagram.com/gleamtech_id/", slug: "instagram" },
  { name: "Threads", href: "https://www.threads.com/@gleamtech_id", slug: "threads" },
  { name: "TikTok", href: "https://www.tiktok.com/@gleamtech_id", slug: "tiktok" },
  { name: "YouTube", href: "https://www.youtube.com/@gleamtech_id", slug: "youtube" },
];

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      {socialLinks.map((item) => (
        <a
          key={item.name}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.name}
          className="opacity-70 transition-opacity duration-300 ease-fluid hover:opacity-100"
        >
          <img
            src={`https://cdn.simpleicons.org/${item.slug}/5c6370`}
            alt=""
            className="h-[18px] w-[18px]"
          />
        </a>
      ))}
    </div>
  );
}
