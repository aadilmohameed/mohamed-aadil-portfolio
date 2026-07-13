import Counter from "./Counter";
import Reveal from "./Reveal";
import { stats } from "@/lib/data";

export default function StatsSection() {
  return (
    <section className="relative border-y border-white/10 bg-secondary/40 py-16">
      <div className="container-section">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-6">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.07} className="text-center">
              <div className="font-display text-3xl font-bold text-white sm:text-4xl">
                <Counter value={s.value} suffix={s.suffix} />
              </div>
              <p className="mt-2 text-xs leading-snug text-gray-500 sm:text-[13px]">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
