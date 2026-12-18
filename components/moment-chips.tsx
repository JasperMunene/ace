import { moments } from "@/lib/moments";
import { Chip } from "./ui";

export function MomentChips() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="label mr-2">Browse by moment</span>
      {moments.map((m) => (
        <Chip key={m.slug} tone={m.tone} href={`/moments/${m.slug}`}>
          {m.label}
        </Chip>
      ))}
    </div>
  );
}
