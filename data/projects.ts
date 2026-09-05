export type ProjectMedia = {
  type: "image" | "gif" | "video" | "youtube";
  src: string;
  alt?: string;
  label?: string;
  poster?: string;
  thumbnail?: string;
};

export type Project = {
  slug: string;
  title: string;
  type: string;
  period: string;
  media: ProjectMedia[];
  githubUrl: string;
  buildUrl: string;
  summary: string;
  role: string;
  tech: string[];
  problem: string;
  solution: string;
  detailIntro: string;
  detailSections: Array<{
    title: string;
    items: string[];
  }>;
};

export const projects: Project[] = [
  {
    slug: "memtown",
    title: "MemTown",
    type: "Team Project( 5인 )",
    period: "26.06 ~ 26.08",
    // 멤타운 파일은 public/projects/media/memtown 폴더에 넣고
    // 아래 배열에 image, gif, video, youtube 형식으로 계속 추가하면 됩니다.
    media: [
      {
        type: "image",
        src: "/projects/media/memtown/Title.png",
        alt: "멤타운 대표 이미지",
        label: "대표 이미지",
      },
      {
        type: "video",
        src: "/projects/media/memtown/Title.mp4",
        alt: "멤타운 타이틀 장면",
        label: "Title",
        poster: "/projects/media/memtown/Title.png",
      },
      {
        type: "video",
        src: "/projects/media/memtown/GamePlay.mp4",
        alt: "멤타운 게임 플레이 장면",
        label: "GamePlay",
        poster: "/projects/media/memtown/Title.png",
      },
      {
        type: "video",
        src: "/projects/media/memtown/WayPoint.mp4",
        alt: "웨이포인트 이동",
        label: "WayPoint",
        poster: "/projects/media/memtown/Title.png",
      },
      {
        type: "video",
        src: "/projects/media/memtown/Tree.mp4",
        alt: "나무 캐기",
        label: "Tree",
        poster: "/projects/media/memtown/Title.png",
      },
      {
        type: "video",
        src: "/projects/media/memtown/Producting.mp4",
        alt: "영지 배치",
        label: "Producting",
        poster: "/projects/media/memtown/Title.png",
      },
      {
        type: "video",
        src: "/projects/media/memtown/Crafting.mp4",
        alt: "제작",
        label: "Crafting",
        poster: "/projects/media/memtown/Title.png",
      },
      {
        type: "video",
        src: "/projects/media/memtown/Battle.mp4",
        alt: "멤 타격",
        label: "Attack",
        poster: "/projects/media/memtown/Title.png",
      },
      {
        type: "youtube",
        src: "https://youtu.be/aloZsA15hAE",
        label: "YouTube Demo",
      },
      {
        type: "youtube",
        src: "https://youtu.be/CNlju94J9qw",
        label: "YouTube Demo",
      },
    ],
    githubUrl: "https://github.com/doyeon-SM/Mememememem",
    buildUrl: "https://drive.google.com/file/d/1piDPkQBab7RpZ13Q-NRUw0ELt-UoQBYd/view?usp=sharing",
    summary: "귀여운 몬스터를 수집하고 성장을 이끄는 3D 방치형 게임",
    role: "게임 플레이 시스템, 레벨 디자인, 게임 밸런스, 메인 월드",
    tech: ["Unity", "C#", "GitHub"],
    problem: "월드 제작 과정에서 디자인 영역으로 Terrain의 오브젝트를 다량으로 배치하니 렌더 거리를 높인 상태로 플레이 할 경우 에디터 Status에서 fps 드랍이 심한 현상이 있었습니다.",
    solution: "일부 오브젝트가 LOD 없이 인게임에서 로드되고 있어 특정 구간에서만 렉을 발생하는 것을 확인하였습니다. 그 부분에 거리에 따라 LOD 값을 설정하며 문제를 해결하였고 다수로 배치된 오브젝트에는 Impostor 기법을 적용하여 최적화를 시도하여 성능을 일부 개선하였습니다.",
    detailIntro: "5인으로 구성된 팀으로 개발한 프로젝트이며 GitHub를 메인으로 협업 환경을 구성하였습니다.",
    detailSections: [
      {
        title: "Gameplay Systems",
        items: [
          "낮밤 시스템",
          "라이팅",
          "월드 오브젝트",
          "NavMesh",
          "Tool Drop System",
          "Loading",
          "웨이포인트(텔레포트 지역)",
          "월드 청크 시스템",
          "최적화",
        ],
      },
      {
        title: "UI / UX",
        items: ["환경설정 UI", "지도 UI", "UI Manager", "Title"],
      },
      {
        title: "Level & Flow Design",
        items: ["맵 디자인", "구역별 콘텐츠 배치"],
      },
    ],
  },
  {
    slug: "hidden-forest-door",
    title: "숲은 문을 숨긴다",
    type: "Team Project( 2인 )",
    period: "26.05 ~ 26.06",
media: [
  {
    type: "gif",
    src: "/projects/media/농사.gif",
    alt: "맵 디자인 이미지",
    label: "Map",
  },
  {
    type: "gif",
    src: "/projects/media/요리.gif",
    alt: "맵 디자인 이미지",
    label: "Map",
  },
  {
    type: "gif",
    src: "/projects/media/전투.gif",
    alt: "맵 디자인 이미지",
    label: "Map",
  },
  {
    type: "gif",
    src: "/projects/media/탐험.gif",
    alt: "맵 디자인 이미지",
    label: "Map",
  },
  {
    type: "gif",
    src: "/projects/media/레시피해금.gif",
    alt: "맵 디자인 이미지",
    label: "Map",
  },
  {
    type: "gif",
    src: "/projects/media/오브젝트풀링.gif",
    alt: "맵 디자인 이미지",
    label: "Map",
  },
{
  type: "youtube",
  src: "https://youtu.be/p2RO-E5CQq4",
  label: "YouTube Demo",
}
],
    githubUrl: "https://github.com/kgh0925/forest-hides-the-door",
    buildUrl: "https://drive.google.com/file/d/13rPE9M5Tt4Wc9gSoiKO9-flkJdyC3wsV/view?usp=drive_link",
    summary: "탐사, 요리, 전투, 생존 시스템을 중심으로 구성한 3D 어드벤처 게임",
    role: "게임 플레이 시스템, 레벨 디자인, UI, 최적화",
    tech: ["Unity", "C#", "GitHub", "Unity Version Control"],
    problem:
      "탐사, 제작, 전투 시스템이 각각 독립적으로 동작해 플레이어가 무엇을 먼저 해야 하는지 명확하지 않았습니다.",
    solution:
      "퀘스트를 중심으로 각 시스템을 연결하여 플레이어가 자연스럽게 탐사, 제작, 전투 순서로 플레이하도록 설계했습니다.",
    detailIntro:
      "숲은 문을 숨긴다는 Unity Version Control을 사용하여 처음으로 진행한 팀 프로젝트입니다.",
    detailSections: [
      {
        title: "Gameplay Systems",
        items: [
          "퀘스트 시스템",
          "제작 시스템",
          "요리 시스템",
          "농사 시스템",
          "플레이어 상호작용",
          "플레이어 Ray",
          "플레이어 스탯",
        ],
      },
      {
        title: "UI / UX",
        items: [
          "제작 UI",
          "퀘스트 UI",
          "요리 UI",
          "상호작용 안내",
          "플레이어 상태 표시",
          "설정 / 타이틀",
        ],
      },
{
  title: "Level & Flow Design",
  items: [
    "맵 디자인",
    "게임 흐름 설계",
    "플레이어 동선 설계",
    "구역별 콘텐츠 배치",
    "탐사 순서 유도",
    "확장성 고려하여 설계",
  ],
},
    ],
  },
  {
    slug: "smile-clone",
    title: "스마일모(모작)",
    type: "1인 Project",
    period: "26.04 ~ 26.04",
media: [
  {
    type: "image",
    src: "/projects/media/Title.png",
    alt: "맵 디자인 이미지",
    label: "Map",
  },
  {
    type: "image",
    src: "/projects/media/Title2.png",
    alt: "맵 디자인 이미지",
    label: "Map",
  },
  {
    type: "image",
    src: "/projects/media/Intro.png",
    alt: "맵 디자인 이미지",
    label: "Map",
  },
  {
    type: "image",
    src: "/projects/media/Ingame.png",
    alt: "맵 디자인 이미지",
    label: "Map",
  },
  {
    type: "image",
    src: "/projects/media/Shop.png",
    alt: "맵 디자인 이미지",
    label: "Map",
  },
{
  type: "youtube",
  src: "https://www.youtube.com/watch?v=6D7U_NBKSZs&t=4s",
  label: "YouTube Demo",
}
],
    githubUrl: "https://github.com/kgh0925/miniproject",
    buildUrl: "https://drive.google.com/drive/u/0/folders/1iRRbO-1b_odNhIxDoIc6pBehIzJPyzsV",
    summary: "바이러스를 피해 목표 지점까지 도달하는 하드코어 플랫포머 게임",
    role: "기획, 게임 플레이 시스템, 레벨 디자인, UI, ",
    tech: ["Unity", "C#", "GitHub"],
    problem:
      "발사체가 플레이어를 공격한 뒤 사라지면서 실행되어야 하는 루틴 일부가 실행되지 않았습니다.",
    solution:
      "스크립트가 비활성화되는 시점에 문제가 발생하지 않도록 추가 안전 처리를 설정했습니다.",
    detailIntro:
      "스마일모(모작)은 짧은 구간 안에서 정확한 조작과 반복 도전을 유도하는 1인 프로젝트입니다.",
    detailSections: [
      {
        title: "Gameplay Systems",
        items: ["플레이어 이동", "장애물 패턴", "피격 판정", "재시도 흐름","상점","인벤토리","스킨 시스템", "훈련장", "업적"],
      },
      {
        title: "UI / UX",
        items: ["최고기록", "코인 수집량", "타이머", "설정 / 타이틀"],
      },
      {
        title: "Key Improvements",
        items: ["플레이 도중 얻은 코인으로 스킨 구매", "훈련장 시스템", "최고기록 시스템"],
      },
      {
        title: "Future Improvements",
        items: ["오브젝트 풀링 구조 사용", "리더보드( 다른 플레이어와 순위 비교 )", "업적( 하나의 공간이 아닌 스팀 업적처럼 리스트 형태 )"],
      },
    ],
  },
];
