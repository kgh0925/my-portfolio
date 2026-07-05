import SectionTitle from "./SectionTitle";

const contact = {
  email: "alstjrdl4067@naver.com",
  github: "https://github.com/kgh0925",
  blog: "https://velog.io/@alstjrdl4067/posts",
};

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-7xl px-6 py-28">
      <SectionTitle index="05" label="CONTACT" title="Let's Connect" />

      <div className="rounded-lg border border-white/10 bg-[#131722] p-10 text-center">
        <p className="text-lg leading-8 text-gray-300">
          프로젝트와 성장 기록은 계속 업데이트됩니다.
          <br />
          아래 링크를 통해 더 많은 작업물을 확인할 수 있습니다.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <span className="group relative inline-flex">
            <button
              type="button"
              className="rounded-full border border-white/20 px-7 py-3 font-bold transition hover:border-[#58E0A3] hover:text-[#58E0A3] focus:border-[#58E0A3] focus:text-[#58E0A3] focus:outline-none"
            >
              EMAIL
            </button>
            <span className="pointer-events-none absolute bottom-full left-1/2 mb-3 -translate-x-1/2 whitespace-nowrap rounded-md border border-[#58E0A3]/40 bg-[#090B11] px-4 py-2 text-sm font-bold text-[#58E0A3] opacity-0 shadow-lg shadow-black/30 transition group-hover:opacity-100 group-focus-within:opacity-100">
              {contact.email}
            </span>
          </span>

          <a
            href={contact.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/20 px-7 py-3 font-bold transition hover:border-[#58E0A3] hover:text-[#58E0A3]"
          >
            GITHUB
          </a>

          <a
            href={contact.blog}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/20 px-7 py-3 font-bold transition hover:border-[#58E0A3] hover:text-[#58E0A3]"
          >
            BLOG
          </a>
        </div>
      </div>
    </section>
  );
}
