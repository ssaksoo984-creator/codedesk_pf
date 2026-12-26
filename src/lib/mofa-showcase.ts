import type { ImageShowcase, ShowcaseImagePair } from "./work-content";

const F = "/media/home_work/Foreign%20Affairs/";
// The system has one theme, so light and dark point at the same screen.
const one = (file: string): ShowcaseImagePair => ({ light: F + file, dark: F + file });

export const MOFA_IMAGE_SHOWCASE: ImageShowcase = {
  main: {
    title: { ko: "메인 화면", en: "Main Screen" },
    desktop: one("00_main_02_변형.png"),
  },
  groups: [
    {
      label: { ko: "검색", en: "Search" },
      caption: {
        ko: "필터·통계·목록·조문 목차를 한 화면에 — 결과에서 조문까지 바로 내려갑니다",
        en: "Filters, stats, the list and article contents on one screen — straight from a result to the article.",
      },
      cards: [
        { title: { ko: "검색 결과", en: "Search Results" }, desktop: one("02_검색결과_01_결과화면.png") },
        { title: { ko: "상세검색", en: "Advanced Search" }, desktop: one("01_검색결과_02_상세검색팝업.png") },
      ],
    },
    {
      label: { ko: "조약 보기", en: "Treaty Viewer" },
      caption: {
        ko: "한 창에서 다국어·비교·연결 조약·원문까지",
        en: "Languages, comparison, linked treaties and the original document in one viewer.",
      },
      cards: [
        { title: { ko: "다국어 보기", en: "Multilingual" }, desktop: one("01_검색결과_03_조약보기_다국어.png") },
        { title: { ko: "조약 비교", en: "Compare" }, desktop: one("01_검색결과_04_조약보기_조약비교.png") },
        { title: { ko: "링크 보기", en: "Linked Treaties" }, desktop: one("01_검색결과_05_조약보기_링크보기.png") },
        { title: { ko: "조약 원문 보기", en: "Original Document" }, desktop: one("01_검색결과_06_조약보기_조약원문보기.png") },
      ],
    },
  ],
};
