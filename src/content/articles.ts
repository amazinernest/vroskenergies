import { photos, type Photo } from "./media";

// Local copy of the five articles published in the WordPress CMS (wp-json/wp/v2/posts) on
// 16 May 2023. The live site reads articles from WordPress (src/lib/wordpress.ts); this copy is
// used when WordPress cannot be reached, so News & Insights never breaks.
export type Article = {
  slug: string;
  title: string;
  date: string; // ISO
  category: { slug: string; name: string };
  excerpt: string;
  /** Sanitised HTML */
  html: string;
  image: Photo;
  readingMinutes: number;
};

type Draft = Omit<Article, "html" | "excerpt" | "readingMinutes"> & { paragraphs: string[] };

const categories = {
  energy: { slug: "energy-industry", name: "Energy Industry" },
  oil: { slug: "oil-trends", name: "Oil Trends" },
  sustainable: { slug: "sustainable-industry", name: "Sustainable Industry" },
};

const drafts: Draft[] = [
  {
    slug: "the-latest-oil-news-in-nigeria-trends-and-developments",
    title: "The Latest Oil News in Nigeria: Trends and Developments",
    date: "2023-05-16T11:37:33",
    category: categories.oil,
    image: photos.lagosSkyline,
    paragraphs: [
      "Nigeria is one of the largest oil-producing countries in the world, and the industry is a critical part of the country’s economy. In this blog post, we will explore the latest trends and developments in the Nigerian oil industry, including production levels, government policies, and the impact of global events.",
      "One of the biggest trends in the Nigerian oil industry is the government’s push to increase production levels. The government has set a target of producing 4 million barrels of oil per day by 2025, up from the current level of around 2 million barrels per day. To achieve this goal, the government is working to attract more foreign investment and improve the regulatory environment for the industry.",
      "Another major development in the Nigerian oil industry is the impact of global events, such as the COVID-19 pandemic and the recent OPEC+ production cuts. The pandemic led to a sharp drop in demand for oil, which had a major impact on the Nigerian economy. The OPEC+ production cuts, which were implemented to stabilize oil prices, also had an impact on Nigeria’s production levels.",
      "In addition to these trends, there are also a number of challenges facing the Nigerian oil industry. One of the biggest challenges is the need to address environmental concerns, such as oil spills and gas flaring.",
    ],
  },
  {
    slug: "the-future-of-sustainable-energy-trends-and-innovations",
    title: "The Future of Sustainable Energy: Trends and Innovations",
    date: "2023-05-16T11:32:02",
    category: categories.sustainable,
    image: photos.mangroveShore,
    paragraphs: [
      "Sustainable energy is becoming increasingly important as the world seeks to reduce its carbon footprint and transition to a more sustainable future. In this blog post, we will explore some of the latest trends and innovations in sustainable energy, including advancements in solar and wind power, the rise of electric vehicles, and the potential of hydrogen fuel cells.",
      "One of the most exciting developments in sustainable energy is the continued growth of solar and wind power. These technologies have become increasingly cost-competitive with traditional fossil fuels, and are now being deployed on a large scale around the world. In addition, new innovations in solar and wind technology, such as floating solar panels and offshore wind turbines, are making it possible to generate even more clean energy.",
      "Another major trend in sustainable energy is the rise of electric vehicles. As battery technology continues to improve, electric vehicles are becoming more practical and affordable for consumers. This is driving demand for renewable energy sources to power these vehicles, and is leading to the development of new charging infrastructure and energy storage solutions.",
      "Hydrogen fuel cells are another promising technology in the sustainable energy space. Fuel cells generate electricity by combining hydrogen and oxygen, and produce only water as a byproduct. While the technology is still in its early stages, it has the potential to be a game-changer in the transportation and energy sectors.",
      "Despite the many benefits of sustainable energy, there are also some challenges to be addressed. One of the biggest challenges is the need for energy storage solutions. Renewable energy sources like solar and wind are intermittent, meaning that they only generate power when the sun is shining or the wind is blowing. Energy storage solutions, such as batteries and pumped hydro storage, are needed to store excess energy for use when it is needed.",
      "In conclusion, sustainable energy is the future of the energy industry, and there are many exciting trends and innovations to watch in the years to come. From advancements in solar and wind power to the rise of electric vehicles and hydrogen fuel cells, the potential for sustainable energy is enormous. As we continue to transition to a more sustainable future, it will be important for companies and governments to invest in these technologies and embrace the opportunities they present.",
    ],
  },
  {
    slug: "the-role-of-ai-in-the-oil-and-gas-industry",
    title: "The Role of AI in the Oil and Gas Industry",
    date: "2023-05-16T11:30:46",
    category: categories.energy,
    image: photos.refineryTower,
    paragraphs: [
      "Artificial intelligence (AI) is transforming industries around the world, and the oil and gas industry is no exception. In this blog post, we will explore the ways in which AI is being used in the industry, including in exploration, production, and safety.",
      "One of the most promising applications of AI in the oil and gas industry is in exploration. AI algorithms can analyze seismic data and other geological information to identify potential oil and gas reserves. This can help companies to more accurately target their exploration efforts and reduce the risk of costly dry wells.",
      "AI is also being used to optimize production in the oil and gas industry. By analyzing data from sensors and other sources, AI algorithms can identify patterns and trends that can help companies to optimize their production processes. This can lead to increased efficiency, reduced downtime, and lower costs.",
      "Another area where AI is making a big impact in the oil and gas industry is in safety. AI-powered sensors can monitor equipment and detect potential safety hazards before they become serious problems. This can help to prevent accidents and injuries, and improve overall safety in the industry.",
      "Despite the many benefits of AI in the oil and gas industry, there are also some challenges to be addressed. One of the biggest challenges is the need for high-quality data. AI algorithms rely on large amounts of data to make accurate predictions and recommendations, so it is important for companies to ensure that their data is accurate and up-to-date.",
      "Another challenge is the need for skilled workers who can develop and implement AI solutions. As AI becomes more prevalent in the industry, there will be a growing need for workers with expertise in data science, machine learning, and other related fields.",
      "In conclusion, AI is transforming the oil and gas industry in many ways, from exploration to production to safety. While there are some challenges to be addressed, the potential benefits of AI are significant, and companies that embrace this technology are likely to be more competitive and successful in the years to come.",
    ],
  },
  {
    slug: "the-latest-developments-in-the-oil-and-gas-industry",
    title: "The Latest Developments in the Oil and Gas Industry",
    date: "2023-05-16T11:29:15",
    category: categories.energy,
    image: photos.offshoreDusk,
    paragraphs: [
      "The oil and gas industry is constantly evolving, with new technologies and innovations emerging all the time. In this blog post, we will explore some of the latest developments in the industry, including advancements in drilling technology, the rise of renewable energy, and the impact of COVID-19.",
      "One of the most exciting developments in the oil and gas industry is the advancement of drilling technology. New drilling techniques, such as hydraulic fracturing and horizontal drilling, have made it possible to extract oil and gas from previously inaccessible reserves. These techniques have led to a surge in production in the United States, making it one of the world’s leading oil and gas producers.",
      "Another major trend in the industry is the rise of renewable energy. As concerns about climate change continue to grow, many companies are investing in wind, solar, and other forms of renewable energy. This shift is being driven by both environmental concerns and economic factors, as renewable energy becomes increasingly cost-competitive with traditional fossil fuels.",
      "The COVID-19 pandemic has also had a significant impact on the oil and gas industry. The pandemic led to a sharp drop in demand for oil and gas, as travel and economic activity ground to a halt. This led to a glut of supply and a sharp drop in prices, which has had a major impact on the industry. Many companies have been forced to cut production and lay off workers, while others have been forced to declare bankruptcy.",
      "Despite these challenges, the oil and gas industry remains a critical part of the global economy. It provides jobs for millions of people around the world and is a major source of revenue for many countries. As the industry continues to evolve, it will be important for companies to adapt to changing market conditions and embrace new technologies and innovations.",
      "In conclusion, the oil and gas industry is constantly evolving, with new technologies and innovations emerging all the time. From advancements in drilling technology to the rise of renewable energy, the industry is facing a number of challenges and opportunities. As we move forward, it will be important for companies to stay abreast of the latest developments and adapt to changing market conditions.",
    ],
  },
  {
    slug: "oil-and-gas-history-importance-and-challenges",
    title: "Oil and Gas: History, Importance, and Challenges",
    date: "2023-05-16T11:27:19",
    category: categories.energy,
    image: photos.pumpjack,
    paragraphs: [
      "Oil and gas are two of the most important resources in the world. They are used to power our homes, businesses, and transportation systems. Without them, our modern way of life would be impossible. In this blog post, we will explore the history of oil and gas, their importance to the global economy, and the challenges facing the industry today.",
      "The history of oil and gas dates back to ancient times. The Chinese were the first to use natural gas for heating and cooking over 2,000 years ago. The first oil well was drilled in Pennsylvania in 1859, and the industry has been growing ever since. Today, oil and gas are produced in over 100 countries around the world.",
      "Oil and gas are critical to the global economy. They are used to produce electricity, heat homes and businesses, and power transportation systems. The oil and gas industry is also a major employer, providing jobs for millions of people around the world. In addition, oil and gas revenues are a major source of income for many countries, particularly those in the Middle East.",
      "Despite their importance, the oil and gas industry faces a number of challenges. One of the biggest challenges is climate change. Burning fossil fuels like oil and gas releases greenhouse gases into the atmosphere, which contribute to global warming. As a result, there is growing pressure on the industry to reduce its carbon footprint and transition to cleaner forms of energy.",
      "Another challenge facing the industry is the depletion of reserves. Oil and gas are finite resources, and as we continue to consume them, reserves are being depleted. This means that the industry must constantly search for new reserves to replace those that are being used up.",
      "Finally, the oil and gas industry is facing increasing competition from renewable energy sources like wind and solar power. As these technologies become more efficient and cost-effective, they are becoming more attractive to consumers and investors alike.",
      "In conclusion, oil and gas are two of the most important resources in the world. They are critical to the global economy and provide jobs for millions of people around the world. However, the industry faces a number of challenges, including climate change, depletion of reserves, and increasing competition from renewable energy sources. As we move forward, it will be important for the industry to address these challenges and transition to a more sustainable future.",
    ],
  },
];

const words = (s: string) => s.split(/\s+/).length;

export const localArticles: Article[] = drafts.map(({ paragraphs, ...a }) => ({
  ...a,
  excerpt: paragraphs[0].length > 190 ? paragraphs[0].slice(0, 187).replace(/\s+\S*$/, "") + "…" : paragraphs[0],
  html: paragraphs.map((p) => `<p>${p}</p>`).join("\n"),
  readingMinutes: Math.max(1, Math.round(paragraphs.reduce((n, p) => n + words(p), 0) / 220)),
}));

export const articleCategories = Object.values(categories);
export const fallbackImages: Photo[] = [photos.refineryDusk, photos.tankerHorizon, photos.portAerial];
