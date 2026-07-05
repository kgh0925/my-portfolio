export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6"
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:72px_72px]" />

      <div className="relative mx-auto w-full max-w-7xl">
        <p className="mb-5 text-sm font-black tracking-[0.4em] text-[#58E0A3]">
          GAME CLIENT DEVELOPER
        </p>

        <h1 className="text-6xl font-black leading-tight md:text-8xl">
          김근호
        </h1>

        <p className="mt-8 max-w-2xl text-xl leading-9 text-gray-300 md:text-2xl">
          게임의 흐름을 설계하고, 플레이어가 이해하기 쉬운 시스템과 UI를
          구현하는 Unity 클라이언트 개발자입니다.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-full bg-[#58E0A3] px-7 py-3 font-bold text-black"
          >
            프로젝트 보기
          </a>
          <a
            href="#profile"
            className="rounded-full border border-white/20 px-7 py-3 font-bold text-white hover:border-[#58E0A3]"
          >
            소개 보기
          </a>
        </div>
      </div>
    </section>
  );
}
