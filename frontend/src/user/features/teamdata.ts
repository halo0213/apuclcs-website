export type Team = {
  slug: string;
  zh: string;
  en: string;
  summary: string;
};

export const teams: Team[] = [
  { slug: "orchestra", zh: "华乐组", en: "Orchestra Team", summary: "以传统乐器、合奏与舞台演出，奏出属于我们的声音。" },
  { slug: "dance", zh: "舞蹈组", en: "Dance Team", summary: "从练习室到舞台，用舞步讲述中华文化与青春故事。" },
  { slug: "diabolo", zh: "扯铃组", en: "Diabolo Team", summary: "在旋转与抛接之间，感受传统技艺的节奏和默契。" },
  { slug: "debate", zh: "辩论组", en: "Debate Team", summary: "一起练习表达与思辨，让每一个观点都有被听见的机会。" },
  { slug: "media", zh: "媒体组", en: "Media Team", summary: "以摄影、影像和设计，记录学会值得珍藏的瞬间。" },
  { slug: "calligraphy", zh: "书法组", en: "Calligraphy Team", summary: "从一笔一画开始，在书写中探索文字之美。" },
  { slug: "drums", zh: "二十四节令鼓队", en: "APU CLCS 24 Festive Drum", summary: "以鼓点连结节令、文化与队形，打出热烈的团队精神。" },
];
