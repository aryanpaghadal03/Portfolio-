import { useMemo, useState } from 'react';
import { Code, Database, Server, Cpu, Wrench, Layers } from 'lucide-react';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import { TechLogo } from '../ui/TechLogo';
import { useSkills } from '../../hooks/usePortfolio';
import type { Skill, SkillCategory } from '../../types';

const categoryMeta: Record<
  SkillCategory,
  {
    label: string;
    icon: typeof Code;
    bg: string;
    text: string;
    border: string;
  }
> = {
  frontend: {
    label: 'Frontend',
    icon: Code,
    bg: 'bg-amber-500/10',
    text: 'text-amber-300',
    border: 'border-amber-500/40',
  },
  backend: {
    label: 'Backend & Languages',
    icon: Server,
    bg: 'bg-emerald-500/10',
    text: 'text-emerald-300',
    border: 'border-emerald-500/40',
  },
  database: {
    label: 'Databases',
    icon: Database,
    bg: 'bg-orange-500/10',
    text: 'text-orange-300',
    border: 'border-orange-500/40',
  },
  devops: {
    label: 'Cloud & AI',
    icon: Cpu,
    bg: 'bg-rose-500/10',
    text: 'text-rose-300',
    border: 'border-rose-500/40',
  },
  tools: {
    label: 'Tools & IDEs',
    icon: Wrench,
    bg: 'bg-zinc-800',
    text: 'text-zinc-200',
    border: 'border-zinc-600',
  },
  soft: {
    label: 'Soft Skills',
    icon: Layers,
    bg: 'bg-lime-500/10',
    text: 'text-lime-300',
    border: 'border-lime-500/40',
  },
  other: {
    label: 'Other',
    icon: Layers,
    bg: 'bg-zinc-800',
    text: 'text-zinc-300',
    border: 'border-zinc-700',
  },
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
    <section id="skills" className="section bg-[#0a0a0b] border-t border-zinc-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="mb-10">
            <span className="section-eyebrow mb-2">Skills</span>
            <h2 className="section-title">Technical Stack</h2>
            <p className="section-subtitle">
              Languages, frameworks, databases, and developer tools I work with.
            </p>
          </div>

          {isLoading || !currentCategory ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-pulse">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="h-20 bg-[#121215] border border-zinc-800 rounded-xl" />
              ))}
            </div>
          ) : (
            <>
              {/* Category Tabs */}
              <div className="flex flex-wrap gap-2.5 mb-8" role="tablist" aria-label="Skill categories">
                {groupedCategories.map((category) => {
                  const Icon = category.icon;
                  return (
                    <button
                      key={category.id}
                      onClick={() => setActiveCategory(category.id)}
                      role="tab"
                      aria-selected={currentCategory.id === category.id}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                        currentCategory.id === category.id
                          ? `${category.bg} ${category.text} border ${category.border}`
                          : 'bg-[#121215] text-zinc-400 border border-zinc-800 hover:text-zinc-100 hover:border-zinc-700'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {category.label}
                    </button>
                  );
                })}
              </div>

              {/* Skills Grid with Logos */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {currentCategory.skills.map((skill) => (
                  <Card
                    key={skill._id}
                    className="p-4 flex items-center gap-3.5 hover:border-amber-500/40"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#0a0a0b] border border-zinc-800 flex items-center justify-center flex-shrink-0">
                      <TechLogo name={skill.name} className="w-5 h-5" />
                    </div>
                    <h4 className="font-semibold text-zinc-100 truncate">{skill.name}</h4>
                  </Card>
                ))}
              </div>

              {/* All Categories Summary */}
              <div className="mt-14">
                <h3 className="text-lg font-bold text-zinc-100 mb-6">All Categories Overview</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {groupedCategories.map((category) => {
                    const Icon = category.icon;

                    return (
                      <Card key={category.id} className="p-6 hover:border-zinc-700">
                        <div className="flex items-center gap-3.5 mb-4">
                          <div
                            className={`w-10 h-10 rounded-lg flex items-center justify-center ${category.bg}`}
                          >
                            <Icon className={`w-5 h-5 ${category.text}`} />
                          </div>
                          <div>
                            <h4 className="text-base font-bold text-zinc-100">{category.label}</h4>
                            <p className="text-xs font-mono text-zinc-500">
                              {category.skills.length} technologies
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {category.skills.slice(0, 8).map((skill) => (
                            <span
                              key={skill._id}
                              className="inline-flex items-center gap-1.5 font-mono text-xs px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-zinc-300"
                            >
                              <TechLogo name={skill.name} className="w-3.5 h-3.5" />
                              {skill.name}
                            </span>
                          ))}
                          {category.skills.length > 8 && (
                            <Badge variant="primary" size="sm">
                              +{category.skills.length - 8} more
                            </Badge>
                          )}
                        </div>
                      </Card>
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
