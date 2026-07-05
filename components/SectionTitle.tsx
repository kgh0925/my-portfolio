export default function SectionTitle({
  index,
  label,
  title,
}: {
  index: string;
  label: string;
  title: string;
}) {
  return (
    <div className="mb-14">
      <p className="mb-3 text-sm font-black tracking-widest text-[#58E0A3]">
        {index} / {label}
      </p>
      <h2 className="text-4xl font-black md:text-6xl">{title}</h2>
    </div>
  );
}
