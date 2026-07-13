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

        <div className="mt-5">
          <div className="mb-1.5 flex items-center justify-between text-[11px]">
            <span className="text-gray-500">{category.proficiencyLabel}</span>
            <span className="font-medium text-gray-400">{category.proficiency}%</span>
          </div>
          <div className="progress-track">
            <div
              className="progress-fill transition-all duration-700"
              style={{ width: `${category.proficiency}%` }}
            />
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2 border-t border-white/[0.08] pt-5">
          {category.skills.map((s) => (
            <span key={s} className="badge">
              {s}
            </span>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
