/**
 * Mexican herbs. The short description of each herb comes from the Yerba Buena herb map;
 * Epazote's benefits, family uses, and cautions are written by the site's author. The other
 * herbs' benefits, uses, and cautions were drafted from the herb map and approved by the author.
 */

import type { Lang } from "../../i18n/messages";

export const MEXICAN_HERB_IDS = ["epazote", "papalo", "hoja-santa", "mexican-oregano"] as const;

export type MexicanHerbId = (typeof MEXICAN_HERB_IDS)[number];

export interface MexicanHerbText {
  name: string;
  /** What the herb is, in one or two sentences. Also shown on the herb's card. */
  whatItIs: string;
  /** A sentence that leads into the list of benefits. */
  benefitsIntro?: string;
  benefits: string[];
  /** How the author's family and others use the herb. */
  familyUses?: string[];
  /** General ways to use the herb, for herbs without family uses. */
  howToUse?: string[];
  cautions: string[];
}

export interface MexicanHerb extends MexicanHerbText {
  id: MexicanHerbId;
  scientificName: string;
}

export const MEXICAN_HERB_BASE: Record<MexicanHerbId, Pick<MexicanHerb, "scientificName">> = {
  epazote: { scientificName: "Dysphania ambrosioides" },
  papalo: { scientificName: "Porophyllum ruderale" },
  "hoja-santa": { scientificName: "Piper auritum" },
  "mexican-oregano": { scientificName: "Lippia graveolens" },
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
    papalo: {
      name: "Pápalo",
      whatItIs: "Round leaves with a bold flavor somewhere between cilantro, arugula, and lime.",
      benefits: [
        "It adds fresh, bright flavor to food without extra salt or fat.",
        "It's eaten raw, so you get the fresh leaf with nothing cooked out of it.",
        "It's a good swap for people who want something stronger than cilantro.",
      ],
      howToUse: ["Eat it raw on tacos and cemitas.", "Tear the leaves into salsas."],
      cautions: ["Pápalo is safe to eat in food amounts."],
    },
    "hoja-santa": {
      name: "Hoja Santa",
      whatItIs: "Huge heart-shaped leaves from Mexico that smell like root beer and anise.",
      benefits: [
        "Wrapping food in the leaf keeps it moist and gives it flavor while it cooks.",
        "It gives mole verde its traditional green color and aniseed taste.",
        "It's traditionally used in Mexican home remedies to help digestion.",
      ],
      howToUse: ["Wrap fish, cheese, or tamales in the leaf before cooking.", "Blend it into mole verde."],
      cautions: ["It contains safrole, so use it to flavor food rather than eating large amounts."],
    },
    "mexican-oregano": {
      name: "Mexican Oregano",
      whatItIs: "A citrusy shrub in the verbena family. It isn't related to European oregano.",
      benefits: [
        "It's stronger and more citrusy than Mediterranean oregano, so a little goes a long way.",
        "It's traditionally brewed as a tea for coughs and colds.",
        "It dries well, so it keeps its flavor in the pantry.",
      ],
      howToUse: ["Season pozole and chili with it.", "Crumble it into salsas and bean dishes."],
      cautions: ["Mexican oregano is safe to eat in food amounts."],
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
    papalo: {
      name: "Pápalo",
      whatItIs: "Hojas redondas con un sabor intenso, entre cilantro, arúgula y limón.",
      benefits: [
        "Le da a la comida un sabor fresco y vivo sin agregar sal ni grasa.",
        "Se come crudo, así que aprovechas la hoja fresca sin que la cocción le quite nada.",
        "Es un buen cambio para quien busca algo más fuerte que el cilantro.",
      ],
      howToUse: ["Cómelo crudo en tacos y cemitas.", "Corta las hojas con la mano y agrégalas a las salsas."],
      cautions: ["El pápalo es seguro en las cantidades que se usan para cocinar."],
    },
    "hoja-santa": {
      name: "Hoja santa",
      whatItIs: "Hojas enormes en forma de corazón, originarias de México, con aroma a root beer y anís.",
      benefits: [
        "Envolver la comida en la hoja la mantiene jugosa y le da sabor mientras se cocina.",
        "Le da al mole verde su color verde tradicional y su sabor a anís.",
        "Se usa tradicionalmente en los remedios caseros mexicanos para ayudar a la digestión.",
      ],
      howToUse: ["Envuelve pescado, queso o tamales en la hoja antes de cocinarlos.", "Licúala para hacer mole verde."],
      cautions: ["Contiene safrol, así que úsala para dar sabor y no la comas en grandes cantidades."],
    },
    "mexican-oregano": {
      name: "Orégano mexicano",
      whatItIs: "Un arbusto de sabor cítrico de la familia de la verbena. No es pariente del orégano europeo.",
      benefits: [
        "Es más fuerte y más cítrico que el orégano mediterráneo, así que un poco rinde mucho.",
        "Tradicionalmente se prepara como té para la tos y los resfriados.",
        "Se seca bien, así que conserva su sabor en la alacena.",
      ],
      howToUse: ["Sazona el pozole y el chili con él.", "Desmorónalo sobre salsas y platillos de frijoles."],
      cautions: ["El orégano mexicano es seguro en las cantidades que se usan para cocinar."],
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
    papalo: {
      name: "パパロ",
      whatItIs: "丸い葉のハーブで、パクチー、ルッコラ、ライムの中間のような力強い風味があります。",
      benefits: [
        "塩や油を足さずに、料理にさわやかで生き生きとした風味を加えます。",
        "生で食べるので、加熱で失われるものがなく、新鮮な葉をそのまま味わえます。",
        "パクチーより強い風味がほしい人にぴったりの代わりになります。",
      ],
      howToUse: ["タコスやセミータ（メキシコのサンドイッチ）に生のままのせて食べます。", "葉を手でちぎってサルサに加えます。"],
      cautions: ["パパロは料理に使う量なら安全に食べられます。"],
    },
    "hoja-santa": {
      name: "オハ・サンタ",
      whatItIs: "メキシコ原産の、ハート形の大きな葉です。ルートビアとアニスのような香りがします。",
      benefits: [
        "食材を葉で包むと、しっとりと仕上がり、加熱しながら香りが移ります。",
        "モーレ・ベルデに伝統的な緑色とアニスのような風味を与えます。",
        "メキシコの家庭の民間療法で、昔から消化を助けるために使われてきました。",
      ],
      howToUse: ["魚、チーズ、タマルを葉で包んでから加熱します。", "ミキサーにかけてモーレ・ベルデに使います。"],
      cautions: ["サフロールを含むため、香りづけに使い、大量に食べないでください。"],
    },
    "mexican-oregano": {
      name: "メキシカンオレガノ",
      whatItIs: "クマツヅラ科の柑橘のような香りの低木です。ヨーロッパのオレガノとは別の植物です。",
      benefits: [
        "地中海のオレガノより香りが強く柑橘系なので、少量で十分です。",
        "昔から、せきや風邪のときにお茶として飲まれてきました。",
        "乾燥させても香りが残るので、保存がききます。",
      ],
      howToUse: ["ポソレやチリの味つけに使います。", "指でもみほぐして、サルサや豆料理に加えます。"],
      cautions: ["メキシカンオレガノは料理に使う量なら安全に食べられます。"],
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
    papalo: {
      name: "帕帕洛",
      whatItIs: "圆形的叶子，风味浓烈，介于香菜、芝麻菜和青柠之间。",
      benefits: [
        "不用额外加盐或油，就能为食物增添清新明亮的风味。",
        "直接生吃，所以能吃到新鲜叶子的原味，不会因烹煮而流失。",
        "想要比香菜味道更浓的人，可以用它来代替。",
      ],
      howToUse: ["生吃，放在塔可和 cemita（墨西哥三明治）上。", "把叶子撕碎加进莎莎酱里。"],
      cautions: ["帕帕洛按烹饪用量食用是安全的。"],
    },
    "hoja-santa": {
      name: "圣叶",
      whatItIs: "原产墨西哥的巨大心形叶子，闻起来像根汁汽水和茴香。",
      benefits: [
        "用叶子包裹食物，能让食物保持湿润，并在烹饪时增添香味。",
        "让绿色莫雷酱（mole verde）有传统的绿色和茴香般的味道。",
        "在墨西哥家庭偏方中，传统上用来帮助消化。",
      ],
      howToUse: ["烹饪前用叶子包裹鱼、奶酪或玉米粽（tamal）。", "把它打碎做成绿色莫雷酱。"],
      cautions: ["它含有黄樟素，所以只用来调味，不要大量食用。"],
    },
    "mexican-oregano": {
      name: "墨西哥牛至",
      whatItIs: "一种带柑橘香气的马鞭草科灌木，和欧洲牛至并没有亲缘关系。",
      benefits: [
        "它比地中海牛至味道更浓、更有柑橘味，所以用一点就够了。",
        "传统上会把它煮成茶，用来缓解咳嗽和感冒。",
        "它晒干后风味依旧，放在储物柜里也能保持香气。",
      ],
      howToUse: ["用它给墨西哥玉米汤（pozole）和辣肉酱调味。", "把它揉碎撒进莎莎酱和豆子料理中。"],
      cautions: ["墨西哥牛至按烹饪用量食用是安全的。"],
    },
  },
};
