import { education } from "@/data/education";
import SectionTitle from "./SectionTitle";

export default function Education() {
  return (
    <section id="education" className="mx-auto max-w-7xl px-6 py-28">
      <SectionTitle index="04" label="TIMELINE" title="Learning Journey" />

      <div className="relative mx-auto max-w-4xl">
        <div className="absolute left-4 top-0 h-full w-px bg-white/15 md:left-1/2" />

        <div className="space-y-10">
          {education.map((item, index) => (
            <div
              key={item.title}
              className={`relative flex ${
                index % 2 === 0 ? "md:justify-start" : "md:justify-end"
              }`}
            >
              <div className="absolute left-4 top-8 h-4 w-4 -translate-x-1/2 rounded-full border-4 border-[#58E0A3] bg-[#090B11] md:left-1/2" />

              <div className="ml-10 w-full rounded-lg border border-white/10 bg-[#131722] p-7 md:ml-0 md:w-[45%]">
                <p className="text-sm font-black text-[#58E0A3]">{item.year}</p>
                <h3 className="mt-3 text-2xl font-black">{item.title}</h3>
                <p className="mt-1 text-sm text-[#7AA2FF]">{item.type}</p>
                <p className="mt-5 leading-8 text-gray-300">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
