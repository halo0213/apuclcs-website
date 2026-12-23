import poster1 from "../../../assets/img/poster/1.png";
import poster2 from "../../../assets/img/poster/2.png";
import poster3 from "../../../assets/img/poster/3.png";
import poster4 from "../../../assets/img/poster/5.png";
import poster5 from "../../../assets/img/poster/6.png";
import poster6 from "../../../assets/img/poster/7.png";


/* =========================
   EVENT TYPE
========================= */

export type Event = {
  eventId: number;

  eventName: string;
  eventNameEn: string;
  eventDescription: string;

  eventCategory: string;

  eventDate: string;

  eventPreStart: string;
  eventPreEnd: string;

  logoId: string;
  sloganId: string;
  posterId: string;
  backgroundId: string;
  nameListId: string;

  posterURL: string;

  /** Event logo shown with the 3D spin animation; falls back to the club logo until events have their own. */
  logoURL?: string;

  mainPhotoURL: Record<string, string>;
  photoURL: Record<string, string>;

  /** Committee / participant names shown on the event details page. Placeholder until nameListId resolves to real backend data. */
  nameList?: string[];

  status: string;
};


/* =========================
   PLACEHOLDER NAME LIST
========================= */

const PLACEHOLDER_NAME_LIST = [
  "丘佩仪", "黄芯萱", "王甜甜", "张伟民",
  "林嘉欣", "黄圣恩", "赵祥丽", "杨子豪",
  "孙浩然", "陈可欣", "周子轩", "郑雅婷",
];


/* =========================
   EVENT DATA
========================= */

export const allEvents: Event[] = [
  {
    eventId: 1,

    eventName: "设计比赛",
    eventNameEn: "Design Competition",

    eventDescription:
      "这是一个让学生展示创意设计作品的比赛活动。",

    eventCategory: "设计",

    eventDate: "2026-09-20",

    eventPreStart: "2026-08-20",
    eventPreEnd: "2026-09-15",

    logoId: "logo001",
    sloganId: "slogan001",
    posterId: "poster001",
    backgroundId: "background001",
    nameListId: "namelist001",

    posterURL: poster1,

    mainPhotoURL: {},

    photoURL: {},

    nameList: PLACEHOLDER_NAME_LIST,

    status: "进行中",
  },

  {
    eventId: 2,

    eventName: "创意比赛",
    eventNameEn: "Creative Competition",

    eventDescription:
      "鼓励学生利用创新思维完成不同类型的创意项目。",

    eventCategory: "比赛",

    eventDate: "2026-10-05",

    eventPreStart: "2026-09-01",
    eventPreEnd: "2026-09-30",

    logoId: "logo002",
    sloganId: "slogan002",
    posterId: "poster002",
    backgroundId: "background002",
    nameListId: "namelist002",

    posterURL: poster2,

    mainPhotoURL: {},

    photoURL: {},

    nameList: PLACEHOLDER_NAME_LIST,

    status: "进行中",
  },

  {
    eventId: 3,

    eventName: "开放日",
    eventNameEn: "Open Day",

    eventDescription:
      "开放日活动，为参与者介绍相关课程、设施和活动内容。",

    eventCategory: "开放日",

    eventDate: "2026-09-12",

    eventPreStart: "2026-08-01",
    eventPreEnd: "2026-09-10",

    logoId: "logo003",
    sloganId: "slogan003",
    posterId: "poster003",
    backgroundId: "background003",
    nameListId: "namelist003",

    posterURL: poster3,

    mainPhotoURL: {},

    photoURL: {},

    nameList: PLACEHOLDER_NAME_LIST,

    status: "进行中",
  },

  {
    eventId: 4,

    eventName: "活动01",
    eventNameEn: "Event 01",

    eventDescription:
      "过去举办的活动01。",

    eventCategory: "比赛",

    eventDate: "2026-07-15",

    eventPreStart: "2026-06-01",
    eventPreEnd: "2026-07-10",

    logoId: "logo004",
    sloganId: "slogan004",
    posterId: "poster004",
    backgroundId: "background004",
    nameListId: "namelist004",

    /*
      注意：
      你的 folder 没有 4.png，
      所以这里使用 5.png
    */
    posterURL: poster4,

    mainPhotoURL: {},

    photoURL: {},

    nameList: PLACEHOLDER_NAME_LIST,

    status: "已结束",
  },

  {
    eventId: 5,

    eventName: "活动02",
    eventNameEn: "Event 02",

    eventDescription:
      "过去举办的活动02。",

    eventCategory: "设计",

    eventDate: "2026-06-20",

    eventPreStart: "2026-05-01",
    eventPreEnd: "2026-06-15",

    logoId: "logo005",
    sloganId: "slogan005",
    posterId: "poster005",
    backgroundId: "background005",
    nameListId: "namelist005",

    posterURL: poster5,

    mainPhotoURL: {},

    photoURL: {},

    nameList: PLACEHOLDER_NAME_LIST,

    status: "已结束",
  },

  {
    eventId: 6,

    eventName: "校园开放日 2026",
    eventNameEn: "Campus Open Day 2026",

    eventDescription:
      "过去举办的校园开放日活动。",

    eventCategory: "开放日",

    eventDate: "2026-05-10",

    eventPreStart: "2026-04-01",
    eventPreEnd: "2026-05-05",

    logoId: "logo006",
    sloganId: "slogan006",
    posterId: "poster006",
    backgroundId: "background006",
    nameListId: "namelist006",

    posterURL: poster6,

    mainPhotoURL: {},

    photoURL: {},

    nameList: PLACEHOLDER_NAME_LIST,

    status: "已结束",
  },
];