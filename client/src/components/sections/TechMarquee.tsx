import { TechLogo } from '../ui/TechLogo';

const marqueeItems = [
  'MongoDB',
  'Express.js',
  'React',
  'Node.js',
  'TypeScript',
  'Tailwind CSS',
  'Generative AI',
  'Java',
  'C#',
  'Vercel',
];

function TechMarquee() {
  const repeated = [...marqueeItems, ...marqueeItems, ...marqueeItems];

  return (
    <div
      aria-hidden="true"
      className="relative z-20 overflow-hidden border-y border-white/15 bg-black/50 py-3.5 backdrop-blur-md"
    >
      <div className="flex w-max items-center gap-10 slx-marquee">
        {repeated.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="flex shrink-0 items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-white/65"
          >
            <TechLogo name={item} className="h-3.5 w-3.5 grayscale brightness-125" />
            <span>{item}</span>
            <span className="text-white/25">/</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TechMarquee;
