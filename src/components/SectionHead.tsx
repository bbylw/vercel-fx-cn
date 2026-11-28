type Props = {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  desc?: React.ReactNode;
};

export default function SectionHead({ index, eyebrow, title, desc }: Props) {
  return (
    <div className="reveal mx-auto mb-14 max-w-2xl text-center">
      <div className="mb-5 flex items-center justify-center gap-3 font-mono text-xs text-ink-3">
        <span className="h-px w-8 bg-line-2" />
        <span className="text-accent">{index}</span>
        <span>/</span>
        <span>{eyebrow}</span>
        <span className="h-px w-8 bg-line-2" />
      </div>
      <h2 className="text-[30px] font-bold leading-tight tracking-tight sm:text-[38px]">
        {title}
      </h2>
      {desc && <p className="mt-4 text-[15px] leading-relaxed text-ink-2">{desc}</p>}
    </div>
  );
}
