import { Rise } from "../utils/motion";

type Props = {
  projects: number;
  tools: number;
  groups: number;
  quests: number;
};

/** Honest counts, derived from data/*.json at render time. */
const StatsBand = ({ projects, tools, groups, quests }: Props) => {
  const stats = [
    { value: projects, label: "Projects" },
    { value: tools, label: "Tools & languages" },
    { value: groups, label: "Skill groups" },
    { value: quests, label: "Hidden modes" },
  ];

  return (
    <div className="grid grid-cols-2 gap-px border-y border-[var(--border)] bg-[var(--border)] md:grid-cols-4">
      {stats.map((stat, i) => (
        <div key={stat.label} className="bg-[var(--background)] px-5 py-6 sm:px-8 sm:py-8">
          <Rise scroll delay={i * 0.06}>
            <p className="stat-num text-[var(--foreground)]">
              {String(stat.value).padStart(2, "0")}
            </p>
            <p className="eyebrow mt-3">{stat.label}</p>
          </Rise>
        </div>
      ))}
    </div>
  );
};

export default StatsBand;
