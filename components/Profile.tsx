import SectionTitle from "./SectionTitle";

const strengths = ["시스템 구현", "UI", "협업 경험", "문제 해결", "재미 제공", "꾸준히 발전"];

export default function Profile() {
  return (
    <section id="profile" className="mx-auto max-w-7xl px-6 py-28">
      <SectionTitle index="01" label="PROFILE" title="Who I Am" />

      <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-lg border border-white/10 bg-[#131722] p-8 md:p-10">
          <p className="text-lg leading-9 text-gray-300">
            저는{" "}
            <span className="font-bold text-[#58E0A3]">
              학습, 테스트, 적용, 개선
            </span>
            의 과정을 통해 성장하는 개발자입니다. Unity 기반 게임 시스템, UI,
            코어 시스템 구현에 관심이 있으며 단순히 기능을 만드는 것을 넘어
            플레이어가 자연스럽게 이해하고 몰입할 수 있는 경험을 만드는 것을
            목표로 하며 최종적으로 게임을 플레이 하는 플레이어에게 즐거움을 
            선사할 수 있는 방향을 지향하고 있습니다.
          </p>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {strengths.map((item) => (
              <div
                key={item}
                className="rounded-lg border border-white/10 bg-white/[0.03] p-5"
              >
                <p className="font-bold text-[#58E0A3]"># {item}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-white/10 bg-[#131722] p-8">
          <p className="text-sm font-black tracking-widest text-[#7AA2FF]">
            DEVELOPER NOTE
          </p>

          <h3 className="mt-5 text-3xl font-black">김근호</h3>
          <p className="mt-2 text-gray-400">Unity Game Client Developer</p>

          <div className="mt-8 space-y-5">
            <Meter label="GamePlay Logic" value={85} />
            <Meter label="Teamwork" value={80} />
            <Meter label="UI / UX" value={75} />
            <Meter label="Interaction Design" value={70} />
            <Meter label="Optimization" value={60} />

          </div>
        </div>
      </div>
    </section>
  );
}

function Meter({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="mb-2 flex justify-between text-sm">
        <span className="text-gray-300">{label}</span>
        <span className="text-[#58E0A3]">{value}%</span>
      </div>
      <div className="h-2 rounded-full bg-white/10">
        <div
          className="h-2 rounded-full bg-[#58E0A3]"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}
