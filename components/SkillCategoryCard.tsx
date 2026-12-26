import { Icon } from "./IconMap";
import { SkillCategory } from "@/lib/data";
import Reveal from "./Reveal";

export default function SkillCategoryCard({
  category,
  index
}: {
  category: SkillCategory;
  index: number;
}) {
  return (
    <Reveal delay={(index % 4) * 0.08}>
      <div className="glass-card h-full p-7">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent-light">
            <Icon name={category.icon} className="h-5 w-5" />
          </div>
          <h3 className="font-display text-base font-semibold text-white">{category.title}</h3>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-gray-500">Tools, technologies and hands-on focus areas</p>
        <div className="mt-4 flex flex-wrap gap-2 border-t border-white/[0.08] pt-5">
          {category.skills.map((skill) => (
            <span key={skill} className="badge">{skill}</span>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
