import SectionBlock from './SectionBlock';
import { ScrollReveal } from './ui/ScrollReveal';

const experiences = [
  {
    role: 'Academic Associate',
    company: 'NavGurukul Eternal Campus',
    period: '[2025 – Present]',
    description:
      'Mentored and guided 133 students through their academic learning journey. Provided technical support on full-stack projects, evaluated student performance, and delivered actionable constructive feedback to accelerate learning outcomes.',
  },
  {
    role: 'Academic Associate Intern',
    company: 'NavGurukul Raipur Campus',
    period: '[MAR 2025 – JUN 2025]',
    description:
      'Completed a three-month internship, providing academic support and placement-oriented guidance for 40 students. Assisted with interview preparation, study planning, and foundational programming concepts.',
  },
];

const ExperienceSection = () => (
  <SectionBlock id="experience" title="Experience">
    <ScrollReveal animation="stagger-fade-up" className="space-y-12">
      {experiences.map((exp) => (
        <div
          key={exp.role}
          className="relative pl-8 md:pl-0 border-l md:border-l-0 border-black/20 md:grid md:grid-cols-[1fr_2fr] md:gap-8 pb-12 last:pb-0"
        >
          <div className="md:text-right md:pr-8 md:border-r border-black/20 relative">
            <div className="hidden md:block absolute top-1 -right-[5px] w-[9px] h-[9px] rounded-none bg-black"></div>
            <div className="md:hidden absolute top-1 -left-[5px] w-[9px] h-[9px] rounded-none bg-black"></div>

            <h4 className="font-mono text-xs tracking-widest text-foreground/60 uppercase mb-1">
              {exp.period}
            </h4>
            <h3 className="font-bold text-base md:text-lg">{exp.company}</h3>
          </div>

          <div className="mt-2 md:mt-0">
            <h3 className="text-base font-bold text-foreground md:hidden mb-2">
              {exp.role}
            </h3>
            <h3 className="text-lg font-bold text-foreground hidden md:block mb-3">
              {exp.role}
            </h3>
            <p className="body-text text-sm">{exp.description}</p>
          </div>
        </div>
      ))}
    </ScrollReveal>
  </SectionBlock>
);

export default ExperienceSection;
