import { useState } from 'react';
import { motion } from 'motion/react';
import { SKILL_GROUPS } from '../data/portfolio';

export function SkillsSection() {
  const [selectedSkills, setSelectedSkills] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    SKILL_GROUPS.forEach((group) => {
      if (group.skills.length > 0) {
        initial[group.id] = group.skills[0].name;
      }
    });
    return initial;
  });

  const handleSelectSkill = (groupId: string, skillName: string) => {
    setSelectedSkills((prev) => ({
      ...prev,
      [groupId]: skillName,
    }));
  };

  return (
    <section
      id="skills"
      className="relative border-t border-[rgba(244,114,182,0.14)] bg-gradient-to-b from-white via-[#FDF2F4]/55 to-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 max-w-2xl"
        >
          <p className="text-sm font-medium tracking-wide text-[#BE185D]">
            Capabilities &amp; Craft
          </p>
          <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight text-[#1F172A] sm:text-5xl text-balance">
            Skills &amp; Technical Stack
          </h2>
          <p className="mt-4 text-sm font-light leading-relaxed text-[#475569] sm:text-base">
            Select any skill below to explore how each capability is applied across modern interfaces and e-commerce builds.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {SKILL_GROUPS.map((group, groupIndex) => {
            const activeSkillName = selectedSkills[group.id];
            const activeSkill =
              group.skills.find((item) => item.name === activeSkillName) ?? group.skills[0];
            const isCenteredLastOdd =
              SKILL_GROUPS.length % 2 === 1 && groupIndex === SKILL_GROUPS.length - 1;

            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: groupIndex * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`flex flex-col justify-between rounded-3xl border border-[rgba(244,114,182,0.2)] bg-white/90 p-7 shadow-[0_14px_38px_-18px_rgba(31,23,42,0.06)] backdrop-blur-sm transition-all duration-300 hover:border-[rgba(244,114,182,0.36)] hover:shadow-[0_20px_50px_-16px_rgba(244,114,182,0.22)] sm:p-8 ${
                  isCenteredLastOdd
                    ? 'md:col-span-2 md:mx-auto md:w-[calc(50%-0.75rem)] lg:w-[calc(50%-1rem)]'
                    : ''
                }`}
              >
                <div>
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-[#1F172A]">
                    {group.title}
                  </h3>
                  <p className="mt-1.5 text-xs font-light text-[#64748B] sm:text-sm">
                    {group.subtitle}
                  </p>

                  {/* Interactive Skill Controls */}
                  <div className="mt-6 flex flex-wrap gap-2.5">
                    {group.skills.map((skill) => {
                      const isSelected = skill.name === activeSkill.name;
                      return (
                        <button
                          key={skill.name}
                          type="button"
                          onClick={() => handleSelectSkill(group.id, skill.name)}
                          aria-pressed={isSelected}
                          className={`min-h-[40px] max-w-full rounded-full border px-4 py-2 text-center text-xs font-medium leading-snug shrink-0 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EC4899] sm:whitespace-nowrap sm:text-[13px] ${
                            isSelected
                              ? 'border-[#F472B6] bg-[#FDF2F4] text-[#BE185D] shadow-[0_6px_18px_-6px_rgba(236,72,153,0.35)]'
                              : 'border-[rgba(244,114,182,0.2)] bg-white text-[#334155] hover:border-[rgba(244,114,182,0.45)] hover:bg-[#FDF2F4]/60 hover:text-[#1F172A]'
                          }`}
                        >
                          {skill.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Contextual Skill Application Note separated via hairline divider */}
                <div className="mt-7 border-t border-[rgba(244,114,182,0.14)] pt-4">
                  <p className="text-xs leading-relaxed text-[#475569] sm:text-sm">
                    <span className="font-semibold text-[#1F172A]">{activeSkill.name}</span>
                    <span className="mx-2 text-[#F472B6]" aria-hidden="true">
                      &middot;
                    </span>
                    <span className="font-light">{activeSkill.summary}</span>
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
