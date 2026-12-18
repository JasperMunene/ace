import { PortableText, type PortableTextComponents } from "@portabletext/react";
import type { PortableTextBlock } from "@portabletext/react";
import { SanityPicture } from "./post-image";
import type { SanityImage } from "@/lib/posts";

function CheckIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true" className="flex-none">
      <circle cx="11" cy="11" r="9.5" fill="none" stroke="#1F3A57" strokeWidth="2" />
      <path d="M6.5 11.5 L9.8 14.5 L15.5 8" fill="none" stroke="#1F3A57" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p className="text-[18px] leading-[1.75]">{children}</p>,
  },
  marks: {
    strong: ({ children }) => <strong className="font-extrabold">{children}</strong>,
    link: ({ children, value }) => (
      <a href={value?.href} className="font-extrabold underline underline-offset-2">
        {children}
      </a>
    ),
  },
  types: {
    image: ({ value }: { value: SanityImage }) => (
      <figure className="my-2 flex flex-col gap-2">
        <SanityPicture
          image={value}
          width={1480}
          height={990}
          sizes="(min-width: 768px) 740px, 100vw"
          className="rounded-[28px] border-2 border-ink"
        />
        {value.caption && <figcaption className="text-sm">{value.caption}</figcaption>}
      </figure>
    ),
    pullQuote: ({ value }: { value: { text: string } }) => (
      <blockquote className="my-2 -rotate-1 rounded-[28px] border-2 border-ink bg-sunny px-7 py-6 shadow-chunk-lg">
        <p className="font-display text-2xl font-extrabold leading-snug">{value.text}</p>
      </blockquote>
    ),
    tips: ({ value }: { value: { title: string; items: string[] } }) => (
      <aside className="mt-4 rounded-[32px] bg-sky px-7 py-6">
        <h2 className="font-display text-2xl font-extrabold">{value.title}</h2>
        <ul className="mt-4 flex flex-col gap-3">
          {value.items?.map((item) => (
            <li key={item} className="flex items-center gap-3 text-[16px]">
              <CheckIcon />
              {item}
            </li>
          ))}
        </ul>
      </aside>
    ),
  },
};

export function PostBody({ value }: { value: PortableTextBlock[] }) {
  return <PortableText value={value} components={components} />;
}
