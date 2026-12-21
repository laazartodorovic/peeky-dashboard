/**
 * The picture of every stored ad, by brand, with the ad's own id in the US Ad Library. `starts` is how the stored
 * words begin. The pictures in public/ad-pictures are neutral stand-ins: the ads belong to their brands.
 */

type AdPicture = { name: string; starts: string; id: string | null; imageUrl: string };

const AD_PICTURES: readonly AdPicture[] = [
  {
    name: "QuillBot",
    starts: "My boss asked how my writing",
    id: "1150417897364281",
    imageUrl: "/ad-pictures/quillbot.jpg",
  },
  {
    name: "ProWritingAid",
    starts: "Something feels off",
    id: "29795799030012709",
    imageUrl: "/ad-pictures/prowritingaid.jpg",
  },
  {
    name: "Microsoft Copilot",
    starts: "Tricky client email",
    id: "2344322203011349",
    imageUrl: "/ad-pictures/microsoft-copilot.jpg",
  },
  {
    name: "Notion",
    starts: "The AI workspace enterprise",
    id: "1138935592168775",
    imageUrl: "/ad-pictures/notion.jpg",
  },
  {
    name: "Jenni AI",
    starts: "Jenni AI is your trustworthy",
    id: null,
    imageUrl: "/ad-pictures/jenni-ai.jpg",
  },
  {
    name: "Paperpal",
    starts: "Build your dream research team",
    id: "1058851687243470",
    imageUrl: "/ad-pictures/paperpal.jpg",
  },
  {
    name: "Undetectable AI",
    starts: "Avoid AI flags",
    id: "1870458057254865",
    imageUrl: "/ad-pictures/undetectable-ai.jpg",
  },
  {
    name: "GPTZero",
    starts: "GPTZero helps teachers",
    id: "1005869869268215",
    imageUrl: "/ad-pictures/gptzero.jpg",
  },
  {
    name: "Factor",
    starts: "No more stressing about protein",
    id: "3850073091811522",
    imageUrl: "/ad-pictures/factor.jpg",
  },
  {
    name: "Ka'Chava",
    starts: "You deserve more than protein",
    id: "1652124949905524",
    imageUrl: "/ad-pictures/kachava.jpg",
  },
  {
    name: "Orgain",
    starts: "Made to blend in",
    id: "2293092548194866",
    imageUrl: "/ad-pictures/orgain.jpg",
  },
  {
    name: "Premier Protein",
    starts: "Crack, fizz",
    id: "4689504981375709",
    imageUrl: "/ad-pictures/premier-protein.jpg",
  },
  {
    name: "OWYN",
    starts: "Naughty or nice",
    id: "1475260488067101",
    imageUrl: "/ad-pictures/owyn.jpg",
  },
  {
    name: "Ensure",
    starts: "Get $14.98 in Walmart Cash",
    id: "1689814932764183",
    imageUrl: "/ad-pictures/ensure.jpg",
  },
  {
    name: "AG1",
    starts: "How many supplements",
    id: "1554686546486201",
    imageUrl: "/ad-pictures/ag1.jpg",
  },
  {
    name: "Kate Farms",
    starts: "Not just protein",
    id: "3472086882963790",
    imageUrl: "/ad-pictures/kate-farms.jpg",
  },
  {
    name: "Liquid I.V.",
    starts: "Always make sure to read",
    id: "1680312400553955",
    imageUrl: "/ad-pictures/liquid-i-v.jpg",
  },
  {
    name: "Daily Harvest",
    starts: "Our GLP-1 Support smoothies",
    id: "1815394929768671",
    imageUrl: "/ad-pictures/daily-harvest.jpg",
  },
  {
    name: "Talkpal",
    starts: "😰 Nervous to speak",
    id: "2565781700516874",
    imageUrl: "/ad-pictures/talkpal.jpg",
  },
  {
    name: "Rosetta Stone",
    starts: "⭐ Want to level up",
    id: "896634556837204",
    imageUrl: "/ad-pictures/rosetta-stone.jpg",
  },
  {
    name: "Migaku",
    starts: "Stop forgetting the same word",
    id: "1843926550295756",
    imageUrl: "/ad-pictures/migaku.jpg",
  },
  {
    name: "Pimsleur",
    starts: "Use your commute",
    id: "2079212462718643",
    imageUrl: "/ad-pictures/pimsleur.jpg",
  },
  {
    name: "Preply",
    starts: "99% of English learners",
    id: "1429691005306970",
    imageUrl: "/ad-pictures/preply.jpg",
  },
  {
    name: "Lingopie",
    starts: "Stuck in a learning rut",
    id: "2240075130273687",
    imageUrl: "/ad-pictures/lingopie.jpg",
  },
  {
    name: "Berlitz",
    starts: "Your next big deal",
    id: "1645345923767707",
    imageUrl: "/ad-pictures/berlitz.jpg",
  },
  {
    name: "LanguaTalk",
    starts: "You know hundreds of Spanish",
    id: "1272893838135780",
    imageUrl: "/ad-pictures/languatalk.jpg",
  },
  {
    name: "Mango Languages",
    starts: "A long streak",
    id: "1680755303720915",
    imageUrl: "/ad-pictures/mango-languages.jpg",
  },
  {
    name: "Praktika",
    starts: "💬 Learn English",
    id: "2373625349783377",
    imageUrl: "/ad-pictures/praktika.jpg",
  },
  {
    name: "Pimsleur",
    starts: "Pimsleur helps you speak",
    id: "1439808470974707",
    imageUrl: "/ad-pictures/pimsleur-2.jpg",
  },
  {
    name: "Claude",
    starts: "Claude helps draft",
    id: "1028782256194748",
    imageUrl: "/ad-pictures/claude.jpg",
  },
  {
    name: "ChatGPT",
    starts: "Snap a photo of a label",
    id: "2392235314882442",
    imageUrl: "/ad-pictures/chatgpt.jpg",
  },
];

/** The stored ad's picture and library id, or null when the library no longer shows it. */
export function adPictureFor(name: string, text: string): AdPicture | null {
  return AD_PICTURES.find((picture) => picture.name === name && text.startsWith(picture.starts)) ?? null;
}
