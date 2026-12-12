import { BookOpen, BrainCircuit, Code2, Database, Eye, Globe, Wrench } from 'lucide-react';
import { SKILL_GROUPS, SkillGroup } from '../data/skills';

function SkillIcon({ name }: { name: SkillGroup['iconName'] }) {
  const props = { className: 'w-4 h-4 text-[#080808]', 'aria-hidden': true as const };
  switch (name) {
    case 'code':
      return <Code2 {...props} />;
    case 'globe':
      return <Globe {...props} />;
    case 'brain':
      return <BrainCircuit {...props} />;
    case 'eye':
      return <Eye {...props} />;
    case 'database':
      return <Database {...props} />;
    case 'wrench':
      return <Wrench {...props} />;
    case 'book':
      return <BookOpen {...props} />;
  }
}

export function Skills() {
  return (
    <section id="skills" className="py-20 lg:py-24 border-t border-[#E6E6E6] bg-white">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs text-[#858585]">Technical Stack</p>
            <h2 className="mt-3 font-display font-bold text-[#080808] text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.08] tracking-[-0.03em] text-balance">
              Core Skills &amp; Technologies
            </h2>
            <p className="mt-4 text-sm sm:text-[15px] text-[#858585] leading-[1.65] max-w-sm">
              Languages, frameworks, deep learning libraries, and academic tooling used across software engineering and research workflows. Core focus areas are highlighted in blue.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {SKILL_GROUPS.map((group) => (
              <div key={group.category} className="pt-4 border-t border-[#E6E6E6]">
                <div className="flex items-center gap-2.5">
                  <SkillIcon name={group.iconName} />
                  <h3 className="font-display font-semibold text-base text-[#080808]">
                    {group.category}
                  </h3>
                </div>

                <ul className="mt-4 space-y-2">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className={`text-sm font-medium ${
                        item.primary ? 'text-[#315EFF]' : 'text-[#222222]'
                      }`}
                    >
                      {item.name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
