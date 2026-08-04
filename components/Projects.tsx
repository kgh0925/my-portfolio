"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { projects } from "@/data/projects";
import SectionTitle from "./SectionTitle";

type ProjectMedia = {
  type: "image" | "gif" | "video" | "youtube";
  src: string;
  alt?: string;
  label?: string;
  poster?: string;
  thumbnail?: string;
};

export default function Projects() {
  const [selected, setSelected] = useState(0);
  const [mediaIndex, setMediaIndex] = useState(0);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isLinksOpen, setIsLinksOpen] = useState(false);
  const project = projects[selected];
  const media = getProjectMedia(project);
  const currentMedia = media[Math.min(mediaIndex, media.length - 1)];

  useEffect(() => {
    if (!isDetailOpen && !isLinksOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (isLinksOpen) {
          setIsLinksOpen(false);
          return;
        }

        setIsDetailOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isDetailOpen, isLinksOpen]);

  return (
    <section id="projects" className="mx-auto max-w-7xl px-6 py-28">
      <SectionTitle
        index="03"
        label="PROJECT ARCHIVE"
        title="Development Album"
      />

      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-lg border border-white/10 bg-[#131722] p-1">
          <div className="overflow-hidden rounded-md bg-[#090B11]">
            <ProjectMediaViewer media={currentMedia} priority />
          </div>

          {media.length > 1 ? (
            <div className="grid grid-cols-3 gap-3 p-4 md:grid-cols-4">
              {media.map((item, index) => (
                <button
                  key={`${item.src}-${index}`}
                  type="button"
                  onClick={() => setMediaIndex(index)}
                  className={`h-20 overflow-hidden rounded-md border bg-[#090B11] text-xs font-black transition ${
                    mediaIndex === index
                      ? "border-[#58E0A3] text-[#58E0A3]"
                      : "border-white/10 text-gray-300 hover:border-[#7AA2FF]"
                  }`}
                  aria-label={`${project.title} ${item.label ?? `미디어 ${index + 1}`} 보기`}
                >
                  <ProjectMediaThumbnail media={item} />
                </button>
              ))}
            </div>
          ) : null}

          <div className="grid gap-3 p-4 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setIsLinksOpen(true)}
              className="rounded-md border border-[#58E0A3]/70 px-5 py-3 text-center text-sm font-black text-[#58E0A3] transition hover:bg-[#58E0A3] hover:text-[#090B11]"
              aria-haspopup="dialog"
            >
              링크 보기
            </button>
            <button
              type="button"
              onClick={() => setIsDetailOpen(true)}
              className="rounded-md border border-[#7AA2FF]/70 px-5 py-3 text-center text-sm font-black text-[#7AA2FF] transition hover:bg-[#7AA2FF] hover:text-[#090B11]"
            >
              상세보기
            </button>
          </div>
        </div>

        <div className="rounded-lg border border-white/10 bg-[#131722] p-8">
          <p className="text-sm font-black tracking-widest text-[#58E0A3]">
            {project.type} / {project.period}
          </p>

          <h3 className="mt-5 text-4xl font-black">{project.title}</h3>
          <p className="mt-5 leading-8 text-gray-300">{project.summary}</p>

          <div className="mt-8 space-y-5 text-gray-300">
            <p>
              <span className="font-bold text-[#58E0A3]">ROLE</span> ·{" "}
              {project.role}
            </p>
            <p>
              <span className="font-bold text-[#58E0A3]">TECH</span> ·{" "}
              {project.tech.join(", ")}
            </p>
            <p>
              <span className="font-bold text-[#7AA2FF]">PROBLEM</span> ·{" "}
              {project.problem}
            </p>
            <p>
              <span className="font-bold text-[#7AA2FF]">SOLUTION</span> ·{" "}
              {project.solution}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {projects.map((item, index) => (
          <button
            key={item.title}
            onClick={() => {
              setSelected(index);
              setMediaIndex(0);
              setIsDetailOpen(false);
              setIsLinksOpen(false);
            }}
            className={`rounded-lg border p-4 text-left transition ${
              selected === index
                ? "border-[#58E0A3] bg-[#58E0A3]/10"
                : "border-white/10 bg-[#131722] hover:border-[#7AA2FF]"
            }`}
          >
            <p className="text-sm text-gray-400">{item.type}</p>
            <p className="mt-2 font-black">{item.title}</p>
          </button>
        ))}
      </div>

      {isDetailOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 py-8 backdrop-blur-sm"
          onClick={() => setIsDetailOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-detail-title"
            className="flex h-[590px] max-h-[86vh] w-full max-w-2xl flex-col rounded-lg border border-white/15 bg-[#131722] shadow-2xl shadow-black/50"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 px-6 pt-6 md:px-8 md:pt-8">
              <div>
                <p className="text-sm font-black tracking-widest text-[#58E0A3]">
                  {project.type} / {project.period}
                </p>
                <h3
                  id="project-detail-title"
                  className="mt-3 text-3xl font-black md:text-4xl"
                >
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsDetailOpen(false)}
                className="h-10 w-10 shrink-0 rounded-full border border-white/20 text-xl font-black text-gray-300 transition hover:border-[#58E0A3] hover:text-[#58E0A3]"
                aria-label="상세보기 닫기"
              >
                ×
              </button>
            </div>

            <div className="mt-6 min-h-0 flex-1 overflow-y-auto px-6 pb-6 md:px-8">
              <p className="leading-8 text-gray-300">{project.detailIntro}</p>

              <div className="mt-8 space-y-8">
                {project.detailSections.map((section) => (
                  <div key={section.title}>
                    <h4 className="text-xl font-black text-[#7AA2FF]">
                      {section.title}
                    </h4>
                    <ul className="mt-4 space-y-3 text-gray-200">
                      {section.items.map((item) => (
                        <li key={item} className="flex gap-3">
                          <span className="text-[#58E0A3]">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 border-t border-white/10 px-6 py-5 md:px-8">
              <button
                type="button"
                onClick={() => setIsLinksOpen(true)}
                className="rounded-md border border-[#58E0A3]/70 px-5 py-3 text-sm font-black text-[#58E0A3] transition hover:bg-[#58E0A3] hover:text-[#090B11]"
                aria-haspopup="dialog"
              >
                링크 보기
              </button>
              <button
                type="button"
                onClick={() => setIsDetailOpen(false)}
                className="rounded-md border border-white/20 px-5 py-3 text-sm font-black text-gray-300 transition hover:border-[#7AA2FF] hover:text-[#7AA2FF]"
              >
                닫기
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {isLinksOpen ? (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 px-4 py-8 backdrop-blur-sm"
          onClick={() => setIsLinksOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-links-title"
            aria-describedby="project-links-description"
            className="w-full max-w-xl overflow-hidden rounded-xl border border-white/15 bg-[#131722] shadow-2xl shadow-black/60"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="border-b border-white/10 px-6 py-6 md:px-8">
              <div className="flex items-start justify-between gap-5">
                <div>
                  <p className="text-xs font-black tracking-[0.22em] text-[#58E0A3]">
                    PROJECT LINKS
                  </p>
                  <h3
                    id="project-links-title"
                    className="mt-3 text-2xl font-black text-white md:text-3xl"
                  >
                    {project.title}
                  </h3>
                  <p
                    id="project-links-description"
                    className="mt-2 text-sm leading-6 text-gray-400"
                  >
                    확인할 항목을 선택하면 새 창에서 바로 열립니다.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsLinksOpen(false)}
                  className="h-10 w-10 shrink-0 rounded-full border border-white/20 text-xl font-black text-gray-300 transition hover:border-[#58E0A3] hover:text-[#58E0A3]"
                  aria-label="프로젝트 링크 팝업 닫기"
                  autoFocus
                >
                  ×
                </button>
              </div>
            </div>

            <div className="grid gap-4 p-6 sm:grid-cols-2 md:p-8">
              <ProjectLinkOption
                href={project.githubUrl}
                badge="GH"
                title="GitHub"
                description="소스 코드와 저장소 보기"
                accent="green"
              />
              <ProjectLinkOption
                href={project.buildUrl}
                badge="BUILD"
                title="빌드 파일"
                description="실행 파일 또는 배포본 받기"
                accent="blue"
              />
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-white/10 bg-[#0F121B] px-6 py-4 text-xs text-gray-500 md:px-8">
              <span>링크는 프로젝트별로 연결됩니다.</span>
              <button
                type="button"
                onClick={() => setIsLinksOpen(false)}
                className="font-bold text-gray-300 transition hover:text-white"
              >
                닫기
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}

function ProjectLinkOption({
  href,
  badge,
  title,
  description,
  accent,
}: {
  href: string;
  badge: string;
  title: string;
  description: string;
  accent: "green" | "blue";
}) {
  const colorClass =
    accent === "green"
      ? "border-[#58E0A3]/50 hover:border-[#58E0A3] hover:bg-[#58E0A3]/10"
      : "border-[#7AA2FF]/50 hover:border-[#7AA2FF] hover:bg-[#7AA2FF]/10";
  const badgeClass =
    accent === "green"
      ? "border-[#58E0A3]/40 bg-[#58E0A3]/10 text-[#58E0A3]"
      : "border-[#7AA2FF]/40 bg-[#7AA2FF]/10 text-[#7AA2FF]";

  if (!href) {
    return (
      <div
        className="rounded-lg border border-white/10 bg-[#0D1018] p-5 opacity-55"
        aria-disabled="true"
      >
        <div className="flex items-start justify-between gap-3">
          <span
            className={`flex h-11 min-w-11 items-center justify-center rounded-md border px-2 text-[10px] font-black tracking-wider ${badgeClass}`}
          >
            {badge}
          </span>
          <span className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] font-bold text-gray-500">
            준비 중
          </span>
        </div>
        <p className="mt-5 font-black text-gray-300">{title}</p>
        <p className="mt-1 text-xs leading-5 text-gray-500">{description}</p>
      </div>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`group rounded-lg border bg-[#0D1018] p-5 transition ${colorClass}`}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className={`flex h-11 min-w-11 items-center justify-center rounded-md border px-2 text-[10px] font-black tracking-wider ${badgeClass}`}
        >
          {badge}
        </span>
        <span className="text-lg text-gray-500 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white">
          ↗
        </span>
      </div>
      <p className="mt-5 font-black text-white">{title}</p>
      <p className="mt-1 text-xs leading-5 text-gray-400">{description}</p>
    </a>
  );
}

function getProjectMedia(project: (typeof projects)[number]): ProjectMedia[] {
  const media = "media" in project ? project.media : undefined;
  const image = typeof project.image === "string" ? project.image : "";

  if (Array.isArray(media) && media.length > 0) {
    return media as ProjectMedia[];
  }

  return [
    {
      type: "image",
      src: image,
      alt: project.title,
      label: "대표 이미지",
    },
  ];
}

function ProjectMediaViewer({
  media,
  priority = false,
}: {
  media: ProjectMedia;
  priority?: boolean;
}) {
  if (media.type === "video") {
    return (
      <video
        className="h-[320px] w-full bg-[#090B11] object-contain md:h-[420px]"
        controls
        playsInline
        preload="metadata"
        poster={media.poster}
      >
        <source src={media.src} />
      </video>
    );
  }

  if (media.type === "youtube") {
    return (
      <iframe
        className="h-[320px] w-full md:h-[420px]"
        src={toYouTubeEmbedUrl(media.src)}
        title={media.label ?? media.alt ?? "YouTube video"}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    );
  }

  return (
    <Image
      src={media.src}
      alt={media.alt ?? media.label ?? "Project media"}
      width={960}
      height={540}
      className="h-[320px] w-full bg-[#090B11] object-contain md:h-[420px]"
      priority={priority}
      unoptimized={media.type === "gif" || media.src.endsWith(".gif")}
    />
  );
}

function ProjectMediaThumbnail({ media }: { media: ProjectMedia }) {
  if (media.type === "youtube") {
    const thumbnail = media.thumbnail ?? toYouTubeThumbnailUrl(media.src);

    return (
      <span className="relative block h-full w-full bg-[#131722]">
        {thumbnail ? (
          <Image
            src={thumbnail}
            alt={media.alt ?? media.label ?? "YouTube video thumbnail"}
            width={240}
            height={135}
            className="h-full w-full object-contain"
          />
        ) : null}
        <span className="absolute inset-0 flex items-center justify-center bg-black/20">
          <span className="rounded-full bg-black/70 px-3 py-1 text-[10px] font-black text-white">
            YOUTUBE
          </span>
        </span>
      </span>
    );
  }

  if (media.type === "video") {
    if (media.thumbnail ?? media.poster) {
      return (
        <span className="relative block h-full w-full bg-[#131722]">
          <Image
            src={media.thumbnail ?? media.poster ?? ""}
            alt={media.alt ?? media.label ?? "Video thumbnail"}
            width={240}
            height={135}
            className="h-full w-full object-contain"
          />
          <span className="absolute inset-0 flex items-center justify-center bg-black/20">
            <span className="rounded-full bg-black/70 px-3 py-1 text-[10px] font-black text-white">
              VIDEO
            </span>
          </span>
        </span>
      );
    }

    return (
      <span className="flex h-full w-full items-center justify-center bg-[#131722]">
        VIDEO
      </span>
    );
  }

  return (
    <Image
      src={media.src}
      alt={media.alt ?? media.label ?? "Project media thumbnail"}
      width={240}
      height={135}
      className="h-full w-full object-contain"
      unoptimized={media.type === "gif" || media.src.endsWith(".gif")}
    />
  );
}

function toYouTubeThumbnailUrl(src: string) {
  const videoId = getYouTubeVideoId(src);
  return videoId ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg` : "";
}

function toYouTubeEmbedUrl(src: string) {
  if (src.includes("youtube.com/embed/")) {
    return src;
  }

  const videoId = getYouTubeVideoId(src);
  return videoId ? `https://www.youtube.com/embed/${videoId}` : src;
}

function getYouTubeVideoId(src: string) {
  try {
    const url = new URL(src);

    if (url.hostname.includes("youtu.be")) {
      return url.pathname.replace("/", "");
    }

    if (url.pathname.startsWith("/shorts/")) {
      return url.pathname.split("/")[2] ?? "";
    }

    if (url.pathname.startsWith("/embed/")) {
      return url.pathname.split("/")[2] ?? "";
    }

    return url.searchParams.get("v") ?? "";
  } catch {
    return "";
  }
}
