/**
 * Mexican herbs. The short description of each herb comes from the Yerba Buena herb map;
 * the benefits, family uses, and cautions are written by the site's author.
 */

import type { Lang } from "../../i18n/messages";

export const MEXICAN_HERB_IDS = ["epazote"] as const;

export type MexicanHerbId = (typeof MEXICAN_HERB_IDS)[number];

export interface MexicanHerbText {
  name: string;
  /** What the herb is, in one or two sentences. Also shown on the herb's card. */
  whatItIs: string;
  /** A sentence that leads into the list of benefits. */
  benefitsIntro: string;
  benefits: string[];
  /** How the author's family and others use the herb. */
  familyUses: string[];
  cautions: string[];
}

export interface MexicanHerb extends MexicanHerbText {
  id: MexicanHerbId;
  scientificName: string;
}

export const MEXICAN_HERB_BASE: Record<MexicanHerbId, Pick<MexicanHerb, "scientificName">> = {
  epazote: { scientificName: "Dysphania ambrosioides" },
};

export const MEXICAN_HERB_TEXT: Record<Lang, Record<MexicanHerbId, MexicanHerbText>> = {
  en: {
    epazote: {
      name: "Epazote",
      whatItIs: "A strong-smelling leafy herb that's a staple in central and southern Mexican cooking.",
      benefitsIntro:
        "Epazote might be a small leaf but it contains amazing benefits for one's well-being. These are some benefits this leaf provides.",
      benefits: [
        "It helps calm down gas and bloating. You can add the leaves to a heartwarming meal like beans or a soup.",
        "The leaves improve digestive health when one is dealing with unhealthy bowel movements. It's best to consume the leaves raw or with a meal to receive the best results.",
        "The leaves support stomach pain. You can boil the leaves and drink it as a tea in order to relax the pain in one's stomach.",
      ],
      familyUses: [
        "In my household we use the leaves of the epazote to add to our soups and beans.",
        "We also enjoy pairing it with a meal that offers salsa, beans, and meat or fish.",
        "My mother enjoys adding the leaves to a dish called albóndigas, which adds a strong, warm flavor to the meat and soup.",
      ],
      cautions: [
        "Use it in small amounts in order to give food the right amount of flavor.",
        "The oil from the seeds is toxic to one's health. It can cause health problems that can worsen over time, so it's best to stay away from the essential oil.",
        "If you are currently pregnant, you should avoid consuming epazote.",
      ],
    },
  },
  es: {
    epazote: {
      name: "Epazote",
      whatItIs: "Una hierba de hojas con un olor fuerte, básica en la cocina del centro y del sur de México.",
      benefitsIntro:
        "El epazote puede ser una hoja pequeña, pero tiene beneficios increíbles para el bienestar. Estos son algunos de los beneficios que ofrece esta hoja.",
      benefits: [
        "Ayuda a calmar los gases y la inflamación. Puedes agregar las hojas a una comida reconfortante, como frijoles o una sopa.",
        "Las hojas mejoran la salud digestiva cuando se tienen problemas para ir al baño. Lo mejor es comer las hojas crudas o con una comida para obtener mejores resultados.",
        "Las hojas ayudan con el dolor de estómago. Puedes hervir las hojas y tomarlas como té para calmar el dolor de estómago.",
      ],
      familyUses: [
        "En mi casa usamos las hojas de epazote en nuestras sopas y frijoles.",
        "También nos gusta acompañarlo con una comida que tenga salsa, frijoles y carne o pescado.",
        "A mi mamá le gusta agregar las hojas a un platillo llamado albóndigas, que le da un sabor fuerte y cálido a la carne y al caldo.",
      ],
      cautions: [
        "Úsalo en cantidades pequeñas para darle a la comida el sabor justo.",
        "El aceite de las semillas es tóxico para la salud. Puede causar problemas de salud que empeoran con el tiempo, así que es mejor mantenerse lejos del aceite esencial.",
        "Si estás embarazada, debes evitar consumir epazote.",
      ],
    },
  },
  ja: {
    epazote: {
      name: "エパソテ",
      whatItIs: "強い香りのある葉のハーブで、メキシコ中部・南部の料理に欠かせません。",
      benefitsIntro: "エパソテは小さな葉ですが、心と体の健康にうれしい効果がたくさんあります。この葉の主な効果を紹介します。",
      benefits: [
        "おなかのガスや張りをやわらげます。豆料理やスープなど、心温まる料理に葉を加えてみてください。",
        "お通じの調子が悪いときに、消化を助けます。生のまま、または食事と一緒に葉を食べるのがいちばん効果的です。",
        "胃の痛みをやわらげます。葉を煮出してお茶として飲むと、胃の痛みが落ち着きます。",
      ],
      familyUses: [
        "わが家では、エパソテの葉をスープや豆料理に入れます。",
        "サルサ、豆、肉や魚がそろった食事と合わせるのも好きです。",
        "母はアルボンディガス（メキシコの肉団子スープ）に葉を加えるのが好きで、肉とスープに力強く温かい風味が加わります。",
      ],
      cautions: [
        "料理にちょうどよい風味をつけるため、少量だけ使ってください。",
        "種から取れる油は体に有害です。時間とともに悪化する健康被害を起こすことがあるので、精油は避けてください。",
        "妊娠中の方はエパソテを食べないでください。",
      ],
    },
  },
  zh: {
    epazote: {
      name: "土荆芥",
      whatItIs: "一种气味浓烈的叶类草本，是墨西哥中部和南部料理的必备食材。",
      benefitsIntro: "土荆芥虽然叶子小，却对身心健康有很棒的好处。下面是这种叶子的一些功效。",
      benefits: [
        "有助于缓解胀气和腹胀。可以把叶子加入豆子或汤等暖心的菜肴中。",
        "排便不顺时，叶子能改善消化健康。生吃叶子或随餐食用效果最好。",
        "叶子有助于缓解胃痛。可以把叶子煮水当茶喝，舒缓胃部疼痛。",
      ],
      familyUses: [
        "在我家，我们会把土荆芥的叶子加进汤和豆子里。",
        "我们也喜欢把它搭配有莎莎酱、豆子以及肉或鱼的一餐。",
        "我妈妈喜欢把叶子加进一道叫 albóndigas（墨西哥肉丸汤）的菜里，让肉和汤带上浓郁温暖的风味。",
      ],
      cautions: [
        "建议少量使用，让食物的味道恰到好处。",
        "种子的油对健康有毒，可能引起会随时间加重的健康问题，所以最好远离它的精油。",
        "如果你正在怀孕，应避免食用土荆芥。",
      ],
    },
  },
};
