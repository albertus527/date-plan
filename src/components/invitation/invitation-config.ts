import { Coffee, Fish, Film, Landmark, Pizza, Sandwich } from "lucide-react";

export const invitationConfig = {
  question: "Maukah sayangku date denganku?",
  subtitle: "Kaka sudah siapin sesuatu yang spesial buat kita berdua 💕",
  citiesTitle: "Kita date di kota mana?",
  citiesSubtitle: "Pilih satu kota dulu ya sayangku 💕",
  cities: [
    { id: "jakarta", label: "Jakarta", description: "Semua opsi date ke-unlock ✨" },
    { id: "bandung", label: "Bandung", description: "Sejuk & cozy buat jalan berdua" },
  ],
  // Activities that are locked (unavailable) when a given city is selected.
  cityLockedActivities: {
    jakarta: [] as string[],
    bandung: ["aquarium"],
  } as Record<string, string[]>,
  sameDateMessage: "Kalau dipilih semua di tanggal yang sama, nanti kaka cape 🥺 dua aja yaa sayangku",
  activities: [
    { id: "museum", label: "Museum Date", description: "Keliling museum sambil gandengan", icon: Landmark },
    { id: "aquarium", label: "Aquarium Date", description: "Lihat ikan-ikan lucu bareng", icon: Fish },
    { id: "picnic", label: "Picnic Date", description: "Piknik santai di taman", icon: Sandwich },
    { id: "cinema", label: "Cinema Date", description: "Nonton film pilihan kita", icon: Film },
    { id: "food", label: "Food Date", description: "Jajan dan makan enak", icon: Pizza },
    { id: "cafe", label: "Cafe Date", description: "Ngopi cantik sambil ngobrol", icon: Coffee },
  ],
} as const;

export type CityId = (typeof invitationConfig.cities)[number]["id"];

export type DateActivity = {
  id: string;
  label: string;
  description: string;
  icon?: typeof Landmark;
};

export type PlannedDate = DateActivity & { date: string };
