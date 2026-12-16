import { useMemo, useState } from 'react';
import { Code, Database, Server, Cpu, Wrench, Layers } from 'lucide-react';
import { TechLogo } from '../ui/TechLogo';
import { useSkills } from '../../hooks/usePortfolio';
import type { Skill, SkillCategory } from '../../types';

const categoryMeta: Record<
  SkillCategory,
  {
    label: string;
    icon: typeof Code;
  }
> = {
  frontend: { label: 'Frontend', icon: Code },
  backend: { label: 'Backend & Languages', icon: Server },
  database: { label: 'Databases', icon: Database },
  devops: { label: 'Cloud & AI', icon: Cpu },
  tools: { label: 'Tools & IDEs', icon: Wrench },
  soft: { label: 'Soft Skills', icon: Layers },
  other: { label: 'Other', icon: Layers },
};

function Skills() {
  const { data: skills = [], isLoading } = useSkills();
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('frontend');

  const groupedCategories = useMemo(() => {
    const order: SkillCategory[] = ['frontend', 'backend', 'database', 'devops', 'tools', 'soft', 'other'];
    const map = new Map<SkillCategory, Skill[]>();
    for (const skill of skills) {
      const list = map.get(skill.category) || [];
      list.push(skill);
      map.set(skill.category, list);
    }
    return order
      .filter((cat) => map.has(cat))
      .map((cat) => ({
        id: cat,
        ...categoryMeta[cat],
        skills: map.get(cat)!,
      }));
  }, [skills]);

  const currentCategory =
    groupedCategories.find((c) => c.id === activeCategory) || groupedCategories[0];

  return (
    <section id="skills" className="section border-t border-white/10 bg-black">
      <div className="container">
        <div className="mx-auto max-w-6xl">
          {/* Header */}
          <div className="mb-10">
            <span className="section-eyebrow">04 // Technical Stack</span>
            <h2 className="section-title">Tools &amp; Architecture</h2>
            <p className="section-subtitle">
              Languages, frameworks, databases, and developer tooling across full-stack, mobile, and desktop workflows.
            </p>
          </div>

          {isLoading || !currentCategory ? (
            <div className="grid grid-cols-1 gap-px border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-3 animate-pulse">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="h-20 bg-black" />
              ))}
            </div>
          ) : (
            <>
              {/* Monochrome Category Tabs */}
              <div
                className="mb-8 flex flex-wrap gap-px border border-white/15 bg-white/15 w-fit"
                role="tablist"
                aria-label="Skill categories"
              >
                {groupedCategories.map((category) => {
                  const Icon = category.icon;
                  const isActive = currentCategory.id === category.id;
                  return (
                    <button
                      key={category.id}
                      onClick={() => setActiveCategory(category.id)}
                      role="tab"
                      aria-selected={isActive}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-white text-black font-medium'
                          : 'bg-black text-white/60 hover:bg-white/[0.05] hover:text-white'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {category.label}
                    </button>
                  );
                })}
              </div>

              {/* Active Category 1px Grid with Tech Logos */}
              <div className="grid grid-cols-1 gap-px border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-3">
                {currentCategory.skills.map((skill) => (
                  <div
                    key={skill._id}
                    className="flex items-center gap-4 bg-black p-4 transition-colors hover:bg-white/[0.04]"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/20 bg-black">
                      <TechLogo name={skill.name} className="h-5 w-5" />
                    </div>
                    <h4 className="truncate text-sm font-medium text-white">{skill.name}</h4>
                  </div>
                ))}
              </div>

              {/* All Categories Overview 1px Grid */}
              <div className="mt-14">
                <h3 className="mb-5 font-mono text-xs uppercase tracking-[0.26em] text-white/50">
                  Full Matrix
                </h3>
                <div className="grid grid-cols-1 gap-px border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-3">
                  {groupedCategories.map((category) => {
                    const Icon = category.icon;
                    return (
                      <div key={category.id} className="bg-black p-6">
                        <div className="mb-4 flex items-center gap-3.5">
                          <div className="flex h-9 w-9 items-center justify-center border border-white/20 bg-black">
                            <Icon className="h-4 w-4 text-white" />
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-white">{category.label}</h4>
                            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                              {category.skills.length} items
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {category.skills.slice(0, 8).map((skill) => (
                            <span
                              key={skill._id}
                              className="inline-flex items-center gap-1.5 border border-white/15 bg-black px-2.5 py-1 font-mono text-[11px] text-white/80"
                            >
                              <TechLogo name={skill.name} className="h-3.5 w-3.5" />
                              {skill.name}
                            </span>
                          ))}
                          {category.skills.length > 8 && (
                            <span className="border border-white/25 bg-white/10 px-2.5 py-1 font-mono text-[11px] text-white">
                              +{category.skills.length - 8}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export default Skills;
