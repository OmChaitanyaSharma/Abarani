import { slugify, normalizeSearchToken } from "@/utils/slugify";

export interface UniformItem {
  id: string;
  name: string;
  category: "Shirts" | "Bottoms" | "Outerwear" | "Accessories" | "Daily/Ethnic";
  description: string;
  inStock: boolean;
  tags?: string[];
}

export interface School {
  id: string;
  name: string;
  slug: string;
  catchment: string;
  aliases: string[];
  initials: string[];
  featured: boolean;
  board?: string;
  gender: "Co-ed" | "Boys" | "Girls";
  level: "Primary" | "Secondary" | "Higher Secondary" | "K-12";
  uniforms: UniformItem[];
}

export const CATCHMENTS = [
  "All",
  "Alipurduar Town",
  "Baneshwar",
  "Samuktala",
  "Kamakhyaguri",
  "Sonapur",
  "Falakata",
  "Tapsikhata",
  "Additional Dooars",
] as const;

export type CatchmentType = (typeof CATCHMENTS)[number];

const defaultUniformItems = (schoolName: string): UniformItem[] => [
  {
    id: "shirt-half",
    name: `${schoolName} Boys & Girls Half Sleeve Shirt`,
    category: "Shirts",
    description: "Standard fit cotton-blend breathable uniform shirt with school monogram crest.",
    inStock: true,
    tags: ["shirt", "half sleeve", "summer uniform", "cotton"],
  },
  {
    id: "shirt-full",
    name: `${schoolName} Full Sleeve Regular Shirt`,
    category: "Shirts",
    description: "Full sleeve tailored uniform shirt for formal institutional assembly.",
    inStock: true,
    tags: ["shirt", "full sleeve", "formal", "assembly"],
  },
  {
    id: "pant-trouser",
    name: `${schoolName} Regular Fit Trousers / Pants`,
    category: "Bottoms",
    description: "Durable wrinkle-resistant institutional fabric trousers with reinforced waistband.",
    inStock: true,
    tags: ["trousers", "pants", "full pant", "boys pant"],
  },
  {
    id: "skirt-tunic",
    name: `${schoolName} Pleated Skirt / School Tunic`,
    category: "Bottoms",
    description: "High-grade box pleated skirt or tunic with secure side zip and comfort waist.",
    inStock: true,
    tags: ["skirt", "tunic", "pinafore", "girls uniform", "pleated"],
  },
  {
    id: "winter-sweater",
    name: `${schoolName} V-Neck Winter Knit Sweater`,
    category: "Outerwear",
    description: "Soft wool-blend warm knit sweater with authentic dual-color collar trim.",
    inStock: true,
    tags: ["sweater", "winter", "pullover", "v-neck"],
  },
  {
    id: "school-blazer",
    name: `${schoolName} Official Institutional Blazer`,
    category: "Outerwear",
    description: "Bespoke tailored woollen blazer with official embroidered school crest.",
    inStock: true,
    tags: ["blazer", "coat", "winter formal", "crest"],
  },
  {
    id: "school-tie",
    name: `${schoolName} Woven Crest Tie`,
    category: "Accessories",
    description: "School colors woven striped necktie with anti-fray reinforced tips.",
    inStock: true,
    tags: ["tie", "necktie", "accessories"],
  },
  {
    id: "school-belt",
    name: `${schoolName} Embossed Metal Buckle Belt`,
    category: "Accessories",
    description: "Adjustable heavy-duty webbed belt with official engraved school buckle.",
    inStock: true,
    tags: ["belt", "buckle", "accessories"],
  },
  {
    id: "school-socks",
    name: `${schoolName} Cotton Ribbed Socks (Pack of 3)`,
    category: "Accessories",
    description: "Sweat-absorbent combed cotton socks with contrast school stripe bands.",
    inStock: true,
    tags: ["socks", "cotton socks", "accessories"],
  },
  {
    id: "school-badge",
    name: `${schoolName} Metal Chest Badge & Patch`,
    category: "Accessories",
    description: "Official brass pin-back chest crest badge and iron-on embroidered pocket monogram.",
    inStock: true,
    tags: ["badge", "monogram", "crest", "pin"],
  },
];

interface RawSchoolData {
  name: string;
  catchment: string;
  aliases: string[];
  featured?: boolean;
  featuredOrder?: number;
  gender?: "Co-ed" | "Boys" | "Girls";
  level?: "Primary" | "Secondary" | "Higher Secondary" | "K-12";
}

const RAW_SCHOOLS: RawSchoolData[] = [
  // 1. Alipurduar Town
  {
    name: "Kendriya Vidyalaya (APD Jn)",
    catchment: "Alipurduar Town",
    aliases: ["KV", "K.V.", "KV APD", "KVS", "Kendriya Vidyalaya", "Kendriya Vidyalaya APD Jn", "Kendriya Vidayala", "Central School", "KV Alipurduar"],
    level: "K-12",
  },
  {
    name: "Balika Shikkha Mandir",
    catchment: "Alipurduar Town",
    aliases: ["BSM", "Balika Siksha Mandir", "Balika Vidyalaya", "Girls School APD"],
    gender: "Girls",
    level: "Higher Secondary",
  },
  {
    name: "Bright Star Model School",
    catchment: "Alipurduar Town",
    aliases: ["BSMS", "Bright Star", "Bright Star School"],
    level: "Secondary",
  },
  {
    name: "C.S.C Bal Vidyalaya (Pranamananda)",
    catchment: "Alipurduar Town",
    aliases: ["CSC", "C.S.C", "CSC Bal Vidyalaya", "Bal Vidyalaya", "Pranamananda", "CSC School"],
    level: "Secondary",
  },
  {
    name: "Gems Kinder Land School",
    catchment: "Alipurduar Town",
    aliases: ["Gems", "Gems Kinderland", "GKLS", "Kinder Land"],
    level: "Primary",
  },
  {
    name: "Manimala Primary School",
    catchment: "Alipurduar Town",
    aliases: ["Manimala", "MPS", "Manimala Primary", "Manimala School"],
    level: "Primary",
  },
  {
    name: "Okland Public School",
    catchment: "Alipurduar Town",
    aliases: ["OPS", "Okland Public", "Oakland", "Oakland Public School"],
    level: "Secondary",
  },
  {
    name: "Railway High School",
    catchment: "Alipurduar Town",
    aliases: ["RHS", "Railway School", "Railway High", "Alipurduar Railway High School", "Railway School APD"],
    level: "Higher Secondary",
  },
  {
    name: "Sacred Heart Public School",
    catchment: "Alipurduar Town",
    aliases: ["SHPS", "Sacred Heart", "Sacred Heart School"],
    level: "Higher Secondary",
  },
  {
    name: "Shemford Little Star School (APD Junction)",
    catchment: "Alipurduar Town",
    aliases: ["Shemford", "Shem Ford", "Shem Ford Little Star School", "Little Star", "Shem Ford School"],
    level: "Primary",
  },
  {
    name: "Shemford Little Star School (Checha Khata)",
    catchment: "Alipurduar Town",
    aliases: ["Shemford Checha Khata", "Shem Ford Little Star School Checha Khata", "Checha Khata"],
    level: "Primary",
  },
  {
    name: "Tiny Tots English Medium School",
    catchment: "Alipurduar Town",
    aliases: ["Tiny Tots", "TTEMS", "Tiny Tots School", "Tiny Tots APD"],
    level: "Primary",
  },

  // 2. Baneshwar (5)
  {
    name: "Aarati Devi Memorial School",
    catchment: "Baneshwar",
    aliases: ["ADMS", "Aarati Devi", "Arati Devi", "Aarati Memorial"],
    level: "Secondary",
  },
  {
    name: "Anandamarg (Baneshwar)",
    catchment: "Baneshwar",
    aliases: ["Ananda Marg Baneshwar", "AM Baneshwar", "Ananda Marga", "Anandamarg Baneshwar"],
    level: "Primary",
  },
  {
    name: "Don Queen Nursery School",
    catchment: "Baneshwar",
    aliases: ["DQNS", "Don Queen", "Don Queen School", "Don Queen Nursery"],
    level: "Primary",
  },
  {
    name: "Dooars International Public School",
    catchment: "Baneshwar",
    aliases: ["DIPS", "Dooars International", "DIPS Baneshwar"],
    level: "Secondary",
  },
  {
    name: "Himayat Guru of Education",
    catchment: "Baneshwar",
    aliases: ["HGE", "Himayat Guru", "Himayat School", "Guru of Education", "Himayat Guru of Education (Baneshwar)"],
    level: "Secondary",
  },

  // 3. Samuktala (8)
  {
    name: "Convent Mission School",
    catchment: "Samuktala",
    aliases: ["CMS", "Convent Mission", "Convent Samuktala"],
    level: "Secondary",
  },
  {
    name: "Foot Hill Public School",
    catchment: "Samuktala",
    aliases: ["FHPS", "Foot Hill", "Foothill Public", "Foot Hills"],
    level: "Secondary",
  },
  {
    name: "Gyanmarg Path Bhaban",
    catchment: "Samuktala",
    aliases: ["GMPB", "Gyanmarg", "Path Bhaban", "Gyanmarg Path Bhavan"],
    level: "Secondary",
  },
  {
    name: "Hessed English School",
    catchment: "Samuktala",
    aliases: ["HES", "Hessed", "Hessed English"],
    level: "Secondary",
  },
  {
    name: "Samuktala Sharada Sishutirtha (Dharsi)",
    catchment: "Samuktala",
    aliases: ["SSSS", "Sharada Sishutirtha Dharsi", "Samuktala Sishutirtha", "Dharsi Sishutirtha"],
    level: "Primary",
  },
  {
    name: "Vivekananda Sishuniketan",
    catchment: "Samuktala",
    aliases: ["VSN", "VKV", "Vivekananda Sishuniketan", "Vivekananda School", "Vivekananda Samuktala"],
    level: "Secondary",
  },
  {
    name: "Grace Academy (Mahakal Guri)",
    catchment: "Samuktala",
    aliases: ["Grace Academy", "Mahakal Guri", "Grace Mahakalguri"],
    level: "Secondary",
  },
  {
    name: "Stepping Stone Model School",
    catchment: "Samuktala",
    aliases: ["SSMS", "Stepping Stone", "Stepping Stone Model", "Stepping Stone Model School (Mahakal Dham)", "Mahakal Dham"],
    featured: true,
    featuredOrder: 1,
    level: "Secondary",
  },

  // 4. Kamakhyaguri (6)
  {
    name: "Anandamarg (Kamakhyaguri)",
    catchment: "Kamakhyaguri",
    aliases: ["Ananda Marg Kamakhyaguri", "AM Kamakhyaguri", "Anandamarg Kamakhyaguri"],
    level: "Primary",
  },
  {
    name: "Eternal Light School",
    catchment: "Kamakhyaguri",
    aliases: ["ELS", "Eternal Light", "Eternal Light Kamakhyaguri"],
    level: "Secondary",
  },
  {
    name: "G.S Model School (Barabisha)",
    catchment: "Kamakhyaguri",
    aliases: ["GSMS", "GS Model", "Barabisha", "GS Model Barabisha"],
    level: "Secondary",
  },
  {
    name: "Jahar Nabadaya Vidyalay (Barobisha)",
    catchment: "Kamakhyaguri",
    aliases: ["JNV", "J.N.V", "Jawahar Navodaya", "Jahar Nabadaya", "Barobisha JNV", "Navodaya Barobisha", "JNV Barobisha"],
    level: "K-12",
  },
  {
    name: "Sister Nivedita Convent School",
    catchment: "Kamakhyaguri",
    aliases: ["SNCS", "Sister Nivedita Convent", "Nivedita Convent"],
    level: "Secondary",
  },
  {
    name: "Vedanta Academy (Kumar Gram)",
    catchment: "Kamakhyaguri",
    aliases: ["Vedanta", "Vedanta Academy", "Kumar Gram", "Kumargram Vedanta"],
    level: "Secondary",
  },

  // 5. Sonapur (8)
  {
    name: "Gurudayal Jay Sundari Sharada Sishutirtha (Khoyer Bari, Sonapur)",
    catchment: "Sonapur",
    aliases: ["GJSSSS", "Gurudayal Sishutirtha", "Jay Sundari", "Gurudayal School", "Khoyer Bari"],
    level: "Primary",
  },
  {
    name: "Netaji Sishuniketan (Silbari Hat)",
    catchment: "Sonapur",
    aliases: ["NSN", "Netaji Sishuniketan Silbari Hat", "Silbari Hat", "Netaji Silbari"],
    level: "Primary",
  },
  {
    name: "Netaji Sishusadan (Salbari)",
    catchment: "Sonapur",
    aliases: ["NSS", "Netaji Sishusadan Salbari", "Salbari", "Netaji Salbari"],
    level: "Primary",
  },
  {
    name: "Path Inclusive Model School",
    catchment: "Sonapur",
    aliases: ["PIMS", "Path Inclusive", "Path Model School"],
    level: "Secondary",
  },
  {
    name: "Peter Bell School (Sonapur Chowpathy)",
    catchment: "Sonapur",
    aliases: ["PBS", "Peter Bell", "Sonapur Chowpathy", "Peter Bell School"],
    level: "Secondary",
  },
  {
    name: "Sonapur B.K High School",
    catchment: "Sonapur",
    aliases: ["SBKHS", "BK High School", "Sonapur High", "Sonapur BK"],
    level: "Higher Secondary",
  },
  {
    name: "Sonapur Next Children Model School",
    catchment: "Sonapur",
    aliases: ["Next Children Model", "Sonapur Model", "Next Children"],
    level: "Primary",
  },
  {
    name: "Sonapur Sishutirtha (Naya Sonapur Chowpathy)",
    catchment: "Sonapur",
    aliases: ["Sonapur Sishutirtha", "Naya Sonapur", "Naya Sonapur Chowpathy"],
    level: "Primary",
  },

  // 6. Falakata & Dooars West (7)
  {
    name: "Falakata High School",
    catchment: "Falakata",
    aliases: ["FHS", "Falakata High", "Falakata School"],
    level: "Higher Secondary",
  },
  {
    name: "Gyanankur (Birpara)",
    catchment: "Falakata",
    aliases: ["Gyanankur Birpara", "Birpara Gyanankur", "Gyanankur School"],
    level: "Secondary",
  },
  {
    name: "Sishu Sadan (Birpara)",
    catchment: "Falakata",
    aliases: ["Sishu Sadan Birpara", "Birpara Sishu Sadan"],
    level: "Primary",
  },
  {
    name: "Sri Sri Gyanmandir School (Birpara)",
    catchment: "Falakata",
    aliases: ["Gyanmandir Birpara", "SSGS", "Sri Sri Gyanmandir"],
    level: "Secondary",
  },
  {
    name: "Galaxy English Medium School (Kalchini)",
    catchment: "Falakata",
    aliases: ["GEMS Kalchini", "Galaxy School", "Kalchini Galaxy", "Galaxy English Medium"],
    level: "Secondary",
  },
  {
    name: "Holy Cross English School (Hashimara)",
    catchment: "Falakata",
    aliases: ["Holy Cross", "Holly Cross", "Holly Cross English School", "Hashimara Holy Cross", "Holy Cross Hashimara", "HCES"],
    level: "Higher Secondary",
  },
  {
    name: "Jaigaon Sukanto Vidyapeeth",
    catchment: "Falakata",
    aliases: ["JSV", "Jaigaon Sukanto", "Sukanto Vidyapeeth", "Sukanta Vidyapith"],
    level: "Secondary",
  },

  // 7. Tapsikhata (8)
  {
    name: "Little Flowers English School",
    catchment: "Tapsikhata",
    aliases: ["Little Flowers", "Little Flowers School", "LFS", "Little Flowers Tapsikhata"],
    featured: true,
    featuredOrder: 2,
    level: "Primary",
  },
  {
    name: "Pakritola Vibekananda Sishuniketan",
    catchment: "Tapsikhata",
    aliases: ["Pakritola Sishuniketan", "PVSN", "Pakritola Vivekananda"],
    level: "Primary",
  },
  {
    name: "Techno India Tapsikhata",
    catchment: "Tapsikhata",
    aliases: ["TIT", "Techno", "Techno India", "Techno Tapsikhata", "Techno India Group"],
    level: "Secondary",
  },
  {
    name: "Anandamarg (Salsalabari)",
    catchment: "Tapsikhata",
    aliases: ["Ananda Marg Salsalabari", "AM Salsalabari", "Salsalabari", "Anandamarg Salsalabari"],
    level: "Primary",
  },
  {
    name: "Tapaban Sishuniketan (Salsalabari)",
    catchment: "Tapsikhata",
    aliases: ["Tapaban", "TSN", "Tapaban School", "Tapaban Sishuniketan"],
    level: "Primary",
  },
  {
    name: "Frances Academy (Banchuka Mari)",
    catchment: "Tapsikhata",
    aliases: ["Frances", "Francis Academy", "Frances School", "Banchuka Mari"],
    level: "Secondary",
  },
  {
    name: "Little Star Nursery School (Bonchuka Mari)",
    catchment: "Tapsikhata",
    aliases: ["Little Star Bonchuka Mari", "Bonchuka Mari"],
    level: "Primary",
  },
  {
    name: "Children Growup Academy (Uttar Patkapara)",
    catchment: "Tapsikhata",
    aliases: ["CGA", "Children Growup", "Uttar Patkapara"],
    level: "Primary",
  },

  // 8. Additional Dooars Catchments (71)
  {
    name: "G.D Goenka (Park Road)",
    catchment: "Additional Dooars",
    aliases: ["GD Goenka", "G.D. Goenka", "Goenka", "GD Goenka Alipurduar", "GDGPS"],
    level: "K-12",
  },
  {
    name: "Kidzee (Sutli Patty)",
    catchment: "Additional Dooars",
    aliases: ["Kidzee", "Kidzee APD", "Kidzee School", "Kidzee Alipurduar", "Sutli Patty"],
    level: "Primary",
  },
  {
    name: "Euro Kids (Park Road)",
    catchment: "Additional Dooars",
    aliases: ["Euro Kids", "EuroKids", "Euro Kids APD", "Euro Kids School", "Park Road"],
    level: "Primary",
  },
  {
    name: "A.G Mission School (Dhalkar)",
    catchment: "Additional Dooars",
    aliases: ["AG Mission", "Dhalkar AG Mission", "AGMS"],
    level: "Secondary",
  },
  {
    name: "Alokdoot (Chaporer Par)",
    catchment: "Additional Dooars",
    aliases: ["Alokdoot", "Chaporer Par"],
    level: "Primary",
  },
  {
    name: "Alokdoot Sishu Vidyalaya (Jam Tala)",
    catchment: "Additional Dooars",
    aliases: ["Alokdoot", "Alokdoot Sishu Vidyalaya", "Jam Tala"],
    level: "Primary",
  },
  {
    name: "Anandamarg (Jora Dukan)",
    catchment: "Additional Dooars",
    aliases: ["Ananda Marg Jora Dukan", "AM Jora Dukan"],
    level: "Primary",
  },
  {
    name: "Anandamarg (New Sobhaganj)",
    catchment: "Additional Dooars",
    aliases: ["Ananda Marg New Sobhaganj", "AM New Sobhaganj", "New Sobhaganj"],
    level: "Primary",
  },
  {
    name: "Assembly of Angel (Babupara)",
    catchment: "Additional Dooars",
    aliases: ["Assembly of God", "Assembly of Angel", "Babupara School", "AOAB"],
    level: "Secondary",
  },
  {
    name: "B.S Memorial English School (Tur Turi)",
    catchment: "Additional Dooars",
    aliases: ["BS Memorial", "Tur Turi", "BSMES"],
    level: "Secondary",
  },
  {
    name: "Bidhan Chandra Ray Vidyapeeth (Natabari)",
    catchment: "Additional Dooars",
    aliases: ["BCR Vidyapeeth", "Natabari School", "Bidhan Chandra Roy"],
    level: "Higher Secondary",
  },
  {
    name: "Binapani Sishuniketan (Newtown)",
    catchment: "Additional Dooars",
    aliases: ["Binapani", "Binapani Sishuniketan", "BPSN", "Binapani School", "Newtown"],
    level: "Primary",
  },
  {
    name: "Chhat Singmari Sharada Sishutirtha (Patlakhawa)",
    catchment: "Additional Dooars",
    aliases: ["Chhat Singmari", "Patlakhawa", "Sharada Sishutirtha Patlakhawa", "CSS"],
    level: "Primary",
  },
  {
    name: "Children Paradise (Court More)",
    catchment: "Additional Dooars",
    aliases: ["Children Paradise", "Children Paradise School", "CPS", "Court More"],
    level: "Primary",
  },
  {
    name: "Creative English School (Kokrajhar)",
    catchment: "Additional Dooars",
    aliases: ["CES", "Creative English", "Kokrajhar School"],
    level: "Secondary",
  },
  {
    name: "Dangi Mission English School",
    catchment: "Additional Dooars",
    aliases: ["Dangi Mission", "DMES", "Dangi School"],
    level: "Secondary",
  },
  {
    name: "Dream Light Academy (Pagli Bhutan)",
    catchment: "Additional Dooars",
    aliases: ["Dream Light", "Pagli Bhutan", "DLA"],
    level: "Secondary",
  },
  {
    name: "Gyandeep Sishu Niketan (Bokali Math)",
    catchment: "Additional Dooars",
    aliases: ["Gyandeep", "Bokali Math", "GSN"],
    level: "Primary",
  },
  {
    name: "Holly Orchid Public School (Babupara)",
    catchment: "Additional Dooars",
    aliases: ["Holy Orchid", "Holly Orchid", "Holly Orchid Public School", "HOPS", "Babupara"],
    level: "Secondary",
  },
  {
    name: "Janadip Sishuniketan (Bokali Math)",
    catchment: "Additional Dooars",
    aliases: ["Janadip", "Janadip Sishuniketan", "JSN", "Janadip School", "Bokali Math"],
    level: "Primary",
  },
  {
    name: "K.M Academy (New Sobhaganj)",
    catchment: "Additional Dooars",
    aliases: ["KM Academy", "K.M Academy", "KMA", "New Sobhaganj"],
    level: "Secondary",
  },
  {
    name: "Kiddy Cloud Nursery School (Chaporer Par)",
    catchment: "Additional Dooars",
    aliases: ["Kiddy Cloud", "Kiddy Cloud Nursery School", "KCNS", "Chaporer Par"],
    level: "Primary",
  },
  {
    name: "Kolkakuli Adarsha Vidyalaya (Newtown)",
    catchment: "Additional Dooars",
    aliases: ["Kolkakuli", "Kolkakuli Adarsha Vidyalaya", "KAV", "Newtown"],
    level: "Primary",
  },
  {
    name: "Little Angel School (Hamiltonganj)",
    catchment: "Additional Dooars",
    aliases: ["Little Angel", "Hamiltonganj", "Hamiltol Gunj", "LAS"],
    level: "Primary",
  },
  {
    name: "Little Genius (Near Dominos)",
    catchment: "Additional Dooars",
    aliases: ["Little Genius", "Little Genius School", "LGS"],
    level: "Primary",
  },
  {
    name: "Little Star Public School (Marich Bari)",
    catchment: "Additional Dooars",
    aliases: ["Little Star Marich Bari", "LSPS"],
    level: "Primary",
  },
  {
    name: "Maa Sarada Sishu Tirtha (Lichu Tala Jn)",
    catchment: "Additional Dooars",
    aliases: ["Maa Sarada", "Maa Sarada Sishu Tirtha", "MSST", "Sarada Sishutirtha", "Lichu Tala"],
    level: "Primary",
  },
  {
    name: "Maa Sharada Vidyapeeth (Ghargharia)",
    catchment: "Additional Dooars",
    aliases: ["Maa Sharada Vidyapeeth", "Ghargharia", "MSVG"],
    level: "Primary",
  },
  {
    name: "Morning Star English School (Roydak T.E)",
    catchment: "Additional Dooars",
    aliases: ["Morning Star", "Roydak", "Rydak", "MSES"],
    level: "Secondary",
  },
  {
    name: "Mount Olive Nursery (Kohar Danga)",
    catchment: "Additional Dooars",
    aliases: ["Mount Olive", "Kohar Danga", "MON"],
    level: "Primary",
  },
  {
    name: "Mount Zion English School (Mathura)",
    catchment: "Additional Dooars",
    aliases: ["Mount Zion", "Mathura", "MZES"],
    level: "Secondary",
  },
  {
    name: "Mountain Dooars Nursery School (Chapani Halt)",
    catchment: "Additional Dooars",
    aliases: ["Mountain Dooars", "Chapani Halt", "MDNS"],
    level: "Primary",
  },
  {
    name: "Nabadaya Sishuniketan (Babupara)",
    catchment: "Additional Dooars",
    aliases: ["Nabadaya Sishuniketan", "Nabadaya Sishu Niketan", "NSN", "Babupara"],
    level: "Primary",
  },
  {
    name: "Oasis School (Chaporerpar)",
    catchment: "Additional Dooars",
    aliases: ["Oasis", "Oasis School", "Oasis Public School", "Chaporer Par"],
    level: "Secondary",
  },
  {
    name: "Orchas Model Public School (Char Mile)",
    catchment: "Additional Dooars",
    aliases: ["Orchas Model", "Orchas Model Public School", "OMPS", "Char Mile"],
    level: "Secondary",
  },
  {
    name: "Pranabananda Vidyamandir (Polash Bari)",
    catchment: "Additional Dooars",
    aliases: ["Pranabananda Polash Bari", "PVM"],
    level: "Secondary",
  },
  {
    name: "Pratibha Adarsha Vidyalaya (Loharpul)",
    catchment: "Additional Dooars",
    aliases: ["Pratibha Adarsha", "Loharpul", "PAV"],
    level: "Primary",
  },
  {
    name: "Rabindra Sishu Niketan (Chandlirpar)",
    catchment: "Additional Dooars",
    aliases: ["Rabindra Sishu Niketan", "Chandlirpar", "RSN"],
    level: "Primary",
  },
  {
    name: "Rabindra Sishu Tirtha (Tot Para)",
    catchment: "Additional Dooars",
    aliases: ["Rabindra Sishu Tirtha", "Tot Para", "RST"],
    level: "Primary",
  },
  {
    name: "Rabindranath Sharada Sishu Tirtha (Ghargharia)",
    catchment: "Additional Dooars",
    aliases: ["Rabindranath Sharada", "Rabindranath Sharada Sishu Tirtha", "Ghargharia", "RSST"],
    level: "Primary",
  },
  {
    name: "Rainbow Kindergarten (Bokali Math)",
    catchment: "Additional Dooars",
    aliases: ["Rainbow Kindergarten", "Rainbow Kindergarden", "Bokali Math", "RK"],
    level: "Primary",
  },
  {
    name: "Ramkrishna Sharadaya Gyanpeeth (Chachakhata Jn)",
    catchment: "Additional Dooars",
    aliases: ["Ramkrishna Sharadaya", "Chachakhata", "RSG"],
    level: "Secondary",
  },
  {
    name: "Ramkrishna Sishu Shikkha Mandir (Marich Bari)",
    catchment: "Additional Dooars",
    aliases: ["RK", "Ramkrishna", "RKM", "Ramkrishna Sishu", "Ramkrishna Sishu Shikkha Mandir", "Marich Bari", "RSSM"],
    level: "Primary",
  },
  {
    name: "Ratan Biswas Memorial School (Jaldapara)",
    catchment: "Additional Dooars",
    aliases: ["Ratan Biswas", "Jaldapara", "RBMS"],
    level: "Secondary",
  },
  {
    name: "Rathindranath Sharada Sishutirtha (Atialguri)",
    catchment: "Additional Dooars",
    aliases: ["Rathindranath Sharada", "Atialguri", "RSS"],
    level: "Primary",
  },
  {
    name: "Rising Sun Nursery School (Ghagra)",
    catchment: "Additional Dooars",
    aliases: ["Rising Sun", "Ghagra", "RSNS"],
    level: "Primary",
  },
  {
    name: "Rose Valley Model School (Joso Danga)",
    catchment: "Additional Dooars",
    aliases: ["Rose Valley", "Joso Danga", "RVMS"],
    level: "Primary",
  },
  {
    name: "St. Lawrence Advance School (Tukumari)",
    catchment: "Additional Dooars",
    aliases: ["S.T Lawrence Advance School", "ST Lawrence", "St Lawrence", "Tukumari", "SLAS"],
    level: "Secondary",
  },
  {
    name: "St. Mother Teresa English School (Khoar Danga)",
    catchment: "Additional Dooars",
    aliases: ["S.T Mother Teresa English School", "Mother Teresa", "St Mother Teresa", "Khoar Danga", "MTES"],
    level: "Secondary",
  },
  {
    name: "St. Xavier's (Panialguri)",
    catchment: "Additional Dooars",
    aliases: ["S.T. Xaviers", "St Xaviers", "ST Xaviers", "St. Xavier", "Panialguri", "SX"],
    level: "Secondary",
  },
  {
    name: "Sarada Sishutirtha (Ananda Nagar)",
    catchment: "Additional Dooars",
    aliases: ["Sarada Sishutirtha Ananda Nagar", "Ananda Nagar", "SST"],
    level: "Primary",
  },
  {
    name: "Sarada Sishutirtha (Bhangapul)",
    catchment: "Additional Dooars",
    aliases: ["Sarada Sishutirtha Bhangapul", "Bhangapul", "SST"],
    level: "Primary",
  },
  {
    name: "Sharada Sishutirtha (Mathura Road)",
    catchment: "Additional Dooars",
    aliases: ["Sharada Sishutirtha Mathura", "Mathura Road", "SST"],
    level: "Primary",
  },
  {
    name: "Sharda Sishu Tirtha (Officer Colony Jn)",
    catchment: "Additional Dooars",
    aliases: ["Sharada Sishutirtha Officer Colony", "Officer Colony Jn", "SST"],
    level: "Primary",
  },
  {
    name: "Sharda Sishu Tirtha (Porerpar)",
    catchment: "Additional Dooars",
    aliases: ["Sharada Sishutirtha Porerpar", "Porerpar", "SST"],
    level: "Primary",
  },
  {
    name: "Shyam Sundar Sishuniketan (Vatla Guri)",
    catchment: "Additional Dooars",
    aliases: ["Shyam Sundar", "Vatla Guri", "SSSN"],
    level: "Primary",
  },
  {
    name: "Sishumahal (Surya Nagar)",
    catchment: "Additional Dooars",
    aliases: ["Sishumahal", "Sishu Mahal", "Surya Nagar", "SM"],
    level: "Primary",
  },
  {
    name: "Sishu Vikas Model School (Bhatibari)",
    catchment: "Additional Dooars",
    aliases: ["Sishu Vikas", "Bhatibari", "SVMS"],
    level: "Secondary",
  },
  {
    name: "Sister Nivedita (Joso Danga)",
    catchment: "Additional Dooars",
    aliases: ["Sister Nivedita Joso Danga", "Joso Danga"],
    level: "Primary",
  },
  {
    name: "Sister Nivedita Sishuniketan (Joso Danga)",
    catchment: "Additional Dooars",
    aliases: ["Sister Nivedita Sishuniketan", "Nivedita Sishuniketan", "Joso Danga"],
    level: "Primary",
  },
  {
    name: "Sister Nivedita Sishuvidyalaya (Chaporer Par)",
    catchment: "Additional Dooars",
    aliases: ["Sister Nivedita Chaporer Par", "Nivedita Sishuvidyalaya"],
    level: "Primary",
  },
  {
    name: "Spring Valley E.M Public School (Kokrajhar)",
    catchment: "Additional Dooars",
    aliases: ["Spring Valley", "Kokrajhar Spring Valley", "SVEMPS"],
    level: "Secondary",
  },
  {
    name: "Sri Sri Gyanmandir School (Saheb Pota)",
    catchment: "Additional Dooars",
    aliases: ["Gyanmandir Saheb Pota", "Saheb Pota"],
    level: "Primary",
  },
  {
    name: "Star Kid Learner Academy (Bokali Math Bus Stand)",
    catchment: "Additional Dooars",
    aliases: ["Star Kid", "Star Kid Learner", "Star Kid Learner Academy", "Bokali Math", "SKLA"],
    level: "Primary",
  },
  {
    name: "Sunshine Mission (Poro Basti)",
    catchment: "Additional Dooars",
    aliases: ["Sunshine Mission", "Poro Basti", "SM"],
    level: "Secondary",
  },
  {
    name: "Sunshine Model School (Khoska Danga)",
    catchment: "Additional Dooars",
    aliases: ["Sunshine Model", "Khoska Danga", "SMS"],
    level: "Primary",
  },
  {
    name: "Bear Ideal Academy (Bhatibari)",
    catchment: "Additional Dooars",
    aliases: ["Bear Ideal", "Bhatibari Bear Ideal", "BIA"],
    level: "Secondary",
  },
  {
    name: "Tirtha Nath Sen Smriti Model School (Uttar Panialguri)",
    catchment: "Additional Dooars",
    aliases: ["Tirtha Nath Sen", "Uttar Panialguri", "TNSSMS"],
    level: "Secondary",
  },
  {
    name: "Vivekananda Sishu Tirtha (Surya Nagar)",
    catchment: "Additional Dooars",
    aliases: ["Vivekananda Sishutirtha", "Vivekananda Sishutirtha APD", "Surya Nagar", "VST", "VKV Sishutirtha"],
    level: "Primary",
  },
  {
    name: "Vivekananda Sishusadan (Betlaguri)",
    catchment: "Additional Dooars",
    aliases: ["Vivekananda Betlaguri", "VSS Betlaguri"],
    level: "Primary",
  },
  {
    name: "Vivekananda Vidyapeeth (Rampur)",
    catchment: "Additional Dooars",
    aliases: ["Vivekananda Vidyapeeth", "Rampur", "VVR"],
    level: "Secondary",
  },
  {
    name: "Vivekananda Vidyapeeth (Saheb Pota)",
    catchment: "Additional Dooars",
    aliases: ["Vivekananda Vidyapeeth", "Saheb Pota", "VVP"],
    level: "Secondary",
  },

  // 9. Standard Institutional Partners (Colleges, Healthcare & Hospitality)
  {
    name: "Mahila College",
    catchment: "Alipurduar Town",
    aliases: ["Alipurduar Mahila College", "Mahila Mahavidyalaya", "Mahila", "Women's College"],
    featured: true,
    featuredOrder: 3,
    gender: "Girls",
    level: "Higher Secondary",
  },
  {
    name: "Polytechnic College",
    catchment: "Alipurduar Town",
    aliases: ["Alipurduar Polytechnic", "Government Polytechnic", "Polytechnic"],
    featured: true,
    featuredOrder: 4,
    level: "Higher Secondary",
  },
  {
    name: "JD Health Care",
    catchment: "Alipurduar Town",
    aliases: ["JDHC", "JD Healthcare", "Jd health care", "JD Hospital", "Health Care"],
    featured: true,
    featuredOrder: 5,
    level: "K-12",
  },
  {
    name: "New Shree Krishna",
    catchment: "Alipurduar Town",
    aliases: ["Shree Krishna", "New Sri Krishna", "NSK"],
    featured: true,
    featuredOrder: 6,
    level: "K-12",
  },
  {
    name: "Hotel Banga Bhumi",
    catchment: "Alipurduar Town",
    aliases: ["Banga Bhumi", "Bangabhumi Hotel", "Hotel Bangabhumi"],
    featured: true,
    featuredOrder: 7,
    level: "K-12",
  },
  {
    name: "Hotel Ratneshwar",
    catchment: "Alipurduar Town",
    aliases: ["Ratneshwar", "Ratneshwar Hotel"],
    featured: true,
    featuredOrder: 8,
    level: "K-12",
  },
];

const STOP_WORDS = new Set(["of", "and", "&", "for", "the", "in"]);

function buildInitialsFromText(text: string, stripStopWords: boolean, preserveUpperAcronyms: boolean): string {
  const rawTokens = text
    .replace(/['’]/g, "")
    .split(/[^A-Za-z0-9]+/)
    .filter(Boolean)
    .filter((t) => !(stripStopWords && STOP_WORDS.has(t.toLowerCase())));

  return rawTokens
    .map((t) => {
      if (preserveUpperAcronyms && /^[A-Z]{2,5}$/.test(t)) {
        return t.toLowerCase();
      }
      return t[0].toLowerCase();
    })
    .join("");
}

/**
 * Generates initials variations from an institution name (before/with locality,
 * with/without stop words, and preserving uppercase acronyms like JD or APD).
 */
export function getSchoolInitials(name: string): string[] {
  const mainTitle = name.split("(")[0].trim();
  const variants = new Set<string>([
    buildInitialsFromText(mainTitle, false, false),
    buildInitialsFromText(mainTitle, true, false),
    buildInitialsFromText(mainTitle, true, true),
    buildInitialsFromText(name, false, false),
    buildInitialsFromText(name, true, false),
    buildInitialsFromText(name, true, true),
  ]);
  return Array.from(variants).filter(Boolean);
}

// Transform raw list into fully structured School records with unique IDs, slugs, and precomputed initials
export const ALL_SCHOOLS: School[] = RAW_SCHOOLS.map((raw, idx) => {
  const slug = slugify(raw.name);
  return {
    id: `school-${idx + 1}-${slug}`,
    name: raw.name,
    slug,
    catchment: raw.catchment,
    aliases: raw.aliases,
    initials: getSchoolInitials(raw.name),
    featured: Boolean(raw.featured),
    gender: raw.gender || "Co-ed",
    level: raw.level || "Secondary",
    uniforms: defaultUniformItems(raw.name),
  };
});

const FEATURED_ORDER_MAP = new Map<string, number>(
  RAW_SCHOOLS.filter((r) => r.featured).map((r) => [r.name, r.featuredOrder ?? 99])
);

/**
 * Helper to fetch the standard featured institutions shown by default
 */
export function getFeaturedSchools(): School[] {
  return ALL_SCHOOLS.filter((school) => school.featured).sort(
    (a, b) => (FEATURED_ORDER_MAP.get(a.name) ?? 99) - (FEATURED_ORDER_MAP.get(b.name) ?? 99)
  );
}

/**
 * Helper to fetch all schools
 */
export function getAllSchools(): School[] {
  return ALL_SCHOOLS;
}

/**
 * Helper to lookup a school by its URL slug
 */
export function getSchoolBySlug(slug: string): School | undefined {
  return ALL_SCHOOLS.find((school) => school.slug === slug);
}

/**
 * Helper to filter schools by catchment
 */
export function getSchoolsByCatchment(catchment: CatchmentType): School[] {
  if (catchment === "All") return ALL_SCHOOLS;
  return ALL_SCHOOLS.filter((school) => school.catchment === catchment);
}

/**
 * High-precision acronym, initials, alias, and fuzzy-tolerant search function.
 * Returns only the standard featured institutions when query is empty;
 * searches across the full institutional record once a search query is entered.
 */
export function searchSchools(query: string, catchment?: CatchmentType): School[] {
  const cleanQuery = query.trim();
  const normalizedQuery = normalizeSearchToken(query);

  if (!cleanQuery) {
    return getFeaturedSchools();
  }

  let pool = ALL_SCHOOLS;
  if (catchment && catchment !== "All") {
    pool = pool.filter((s) => s.catchment === catchment);
  }

  return pool.filter((school) => {
    const lowerQuery = cleanQuery.toLowerCase();

    // 1. Direct school name substring match (preserving spaces)
    if (school.name.toLowerCase().includes(lowerQuery)) {
      return true;
    }

    // 2. Normalized punctuation-stripped name match for multi-word queries (length >= 4)
    const normName = normalizeSearchToken(school.name);
    if (normalizedQuery.length >= 4 && normName.includes(normalizedQuery)) {
      return true;
    }

    // 3. Catchment match (for queries >= 3 chars so 2-letter initials don't collide)
    if (cleanQuery.length >= 3 && school.catchment.toLowerCase().includes(lowerQuery)) {
      return true;
    }

    // 4. Precomputed initials match (e.g. "ADMS", "SSMS", "LFES", "HBB", "JDHC", "CSC", "KV", "HR")
    if (normalizedQuery.length > 0) {
      const matchesInitials = school.initials.some((init) => init.startsWith(normalizedQuery));
      if (matchesInitials) {
        return true;
      }
    }

    // 5. Aliases / Acronym match
    const matchesAlias = school.aliases.some((alias) => {
      const normAlias = normalizeSearchToken(alias);
      return (
        normAlias === normalizedQuery ||
        normAlias.startsWith(normalizedQuery) ||
        (normalizedQuery.length >= 4 && normAlias.includes(normalizedQuery)) ||
        alias.toLowerCase().includes(lowerQuery)
      );
    });

    return matchesAlias;
  });
}
