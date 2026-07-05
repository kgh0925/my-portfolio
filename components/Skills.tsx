import { skills } from "@/data/skills";
import SectionTitle from "./SectionTitle";

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-7xl px-6 py-28">
      <SectionTitle index="02" label="TOOLKIT" title="What I Use" />

      <div className="grid gap-5 md:grid-cols-3">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="group rounded-lg border border-white/10 bg-[#131722] p-7 transition hover:-translate-y-2 hover:border-[#58E0A3]"
          >
            <h3 className="text-2xl font-black text-white">{skill.name}</h3>
            <p className="mt-4 min-h-14 leading-7 text-gray-400">
              {skill.desc}
            </p>

            <div className="mt-6 h-2 rounded-full bg-white/10">
              <div
                className="h-2 rounded-full bg-[#7AA2FF] group-hover:bg-[#58E0A3]"
                style={{ width: `${skill.level}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
