// Management profiles from the current Management Team page, edited for clarity.
// No portraits are published: the site has none, and stock photos must not stand in for real people.
// To add a portrait, place it in /public/team/ and set `photo` (see docs/CONTENT-EDITING.md).
export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  photo?: string;
  bio: string[];
};

export const team: TeamMember[] = [
  {
    slug: "kehinde-adams",
    name: "Kehinde Adams",
    role: "Managing Director / Director, Trading",
    bio: [
      "Kehinde is an expert oil trader with more than a decade of experience across the entire downstream supply value chain. His experience covers the procurement of physical cargoes from refineries and international traders, deal structuring, trade finance, derivatives and futures trading, sales and marketing, and vessel chartering and operations.",
      "Although he has worked primarily in the downstream sector, his experience gives him a robust understanding of the West African energy sector across downstream, midstream and upstream. Kehinde graduated magna cum laude from the University of Detroit Mercy and holds several academic honours and awards.",
    ],
  },
  {
    slug: "shola-adeniyi",
    name: "Shola Adeniyi",
    role: "Managing Partner",
    bio: [
      "Shola is the Managing Director of Krosk Partners Limited, an inter-dealer brokerage firm specialising in fixed income trading. He is also Chairman of Zrosk Investment Management, an alternative investment management company, and Managing Partner and co-founder of Vrosk Energies, a pan-African energy company established primarily to develop the oil and gas sector in West Africa.",
      "Over the years he has built a portfolio of companies trading and providing services in the financial markets, while partnering with and investing in African and international start-ups, many of which have grown into successful businesses that have raised Series B funding.",
      "Shola began his career at Barclays Capital, then worked at BGC Partners in London as an inter-dealer broker for sub-Saharan Africa before moving to Nigeria to establish Krosk Partners. He is a first-class graduate in Mechanical Engineering from University College London.",
    ],
  },
  {
    slug: "samson-esemuede",
    name: "Samson Esemuede, CFA",
    role: "Director, Investment & Strategy",
    bio: [
      "Samson is Managing Director and Chief Investment Officer at Zrosk Investment Management, where he leads a team of investment professionals providing local and foreign alternative investment solutions to corporate, institutional and high-net-worth clients.",
      "He brings extensive experience in investment management, equities research, capital markets and investment banking. He previously served as Vice President at Citibank and Deutsche Bank in London, covering equities markets in Central Europe, the Middle East and Africa, and sits on the advisory boards of several start-ups.",
      "With more than 16 years’ experience, Samson graduated with a first-class degree in Biochemistry from University College London, winning the Dean’s Award for academic excellence and the Federation of European Biochemical Societies (FEBS) award for outstanding undergraduate research. He is a CFA charterholder.",
    ],
  },
  {
    slug: "dami-adeniyi",
    name: "Dami Adeniyi, FCCA, ICAN",
    role: "Director, Finance & Business Operations",
    bio: [
      "Damilola is a finance and business professional with more than 13 years’ operational and management finance experience. She has substantial experience overseeing budget and fiscal functions, policies and procedures, and managing teams and systems, and has worked closely with senior leadership on strategic decision-making.",
      "She began her career in London as an accountant in practice before working as a management accountant at Kennedys Law and Mane Contract Services. In Nigeria she has been responsible for the financial and operational health of Krosk Partners and its group of companies. Damilola holds a BSc in Business and Management (Accounting) from Brunel University, is a Fellow of the ACCA and a registered member of ICAN.",
    ],
  },
  {
    slug: "adeleke-alex-adedipe",
    name: "Adeleke Alex-Adedipe",
    role: "General Counsel / Legal (Duale, Ovia & Alex-Adedipe)",
    bio: [
      "Adeleke is Managing Partner at Duale, Ovia & Alex-Adedipe, where he leads the Banking and Finance and the Telecommunications, Media and Technology (TMT) practices. His expertise spans TMT, banking and finance, capital markets, real estate, business advisory and other corporate commercial areas.",
      "He has advised on several landmark and award-winning transactions locally and internationally. He is a member of the Nigerian Bar Association and the International Bar Association, an associate member of the African Philanthropy Forum, a member of the Lagos State Science Research and Innovation Council, and a member of the NBA Section on Business Law Council.",
    ],
  },
  {
    slug: "anthony-ogbebor",
    name: "Anthony Ogbebor",
    role: "Compliance Lead",
    bio: [
      "Ehiosun Anthony Ogbebor is a highly skilled HR professional with more than ten years’ experience in generalist and specialist HR roles. He is an Associate Member of the Chartered Institute of Personnel Management (CIPM), a Full Member of the Chartered Institute of Human Capital Development (CIHCD) and an Associate Member of the Nigerian Institute of Training and Development (NITAD).",
      "He has exceptional HR administration skills and is proficient in HR policies and procedures, recruitment and staffing, and training and development.",
    ],
  },
];
// Name spellings: the current site spells two names inconsistently ("Adekele"/"Adeleke" and
// "Ogbedor"/"Ogbebor"). The spellings used in each person's biography are used here; please confirm.
