// Photography and footage used across the site.
// Photos: Unsplash (free commercial licence, https://unsplash.com/license), served through the
// Next.js image optimiser. Footage: Pexels (free licence, https://www.pexels.com/license/),
// copied into /public/media at build time by scripts/fetch-media.mjs.
// All imagery is illustrative of the industry. It does not depict Vrosk-owned assets.

export type Photo = { src: string; alt: string };

const u = (id: string) => `https://images.unsplash.com/photo-${id}`;

export const photos = {
  tankerAerial: { src: u("1518527989017-5baca7a58d3c"), alt: "Aerial view of a crude oil tanker at sea" },
  shipSunset: { src: u("1437385545573-fcf5b4b7fb57"), alt: "Tanker silhouetted against a dramatic sunset" },
  tankerDeckSunset: { src: u("1763699934108-a57e41e91a01"), alt: "Deck of a tanker approaching harbour at sunset" },
  tankerHorizon: { src: u("1763667974765-f0547fc8d96e"), alt: "Tanker sailing under a cloudy sky" },
  portStorage: { src: u("1755267657872-9c456513cd22"), alt: "Industrial port with petroleum storage tanks" },
  refineryNight: { src: u("1794097546231-2011af367c5c"), alt: "Refinery complex illuminated at night" },
  refineryDusk: { src: u("1777915627530-fc3decb749cf"), alt: "Refinery towers at dusk on the waterfront" },
  refineryTower: { src: u("1768128834332-7d3479c8d634"), alt: "Processing tower lit against the night sky" },
  refineryDay: { src: u("1786532852011-443cba5dc9fe"), alt: "Refinery with storage tanks in warm light" },
  offshoreHaze: { src: u("1786374228080-72d31024e7b5"), alt: "Offshore platform in golden haze" },
  offshoreDusk: { src: u("1633829131104-e2134f75c6e5"), alt: "Offshore oil platform at dusk" },
  containersAerial: { src: u("1494412519320-aa613dfb7738"), alt: "Aerial view of a shipping container terminal" },
  portAerial: { src: u("1562892302-97faedd66f1c"), alt: "Container port and harbour from above" },
  engineerPortrait: { src: u("1621905252507-b35492cc74b4"), alt: "Engineer in a hard hat" },
  engineerAtWork: { src: u("1621905251918-48416bd8575a"), alt: "Engineer carrying out an inspection" },
  boardroom: { src: u("1573164574572-cb89e39749b4"), alt: "Professionals meeting around a boardroom table" },
  meeting: { src: u("1573164574511-73c773193279"), alt: "Team working together in a meeting room" },
  lagosSkyline: { src: u("1618828665011-0abd973f7bb8"), alt: "Lagos skyline and waterfront" },
  lagosCity: { src: u("1594538756542-8c88bda491c5"), alt: "Aerial view of Lagos" },
  lagosBridge: { src: u("1648023200201-8fcede127835"), alt: "Cable-stayed bridge over the lagoon in Lagos at night" },
  forestAerial: { src: u("1684853693031-ab9e3f8c9d5e"), alt: "Aerial view of a settlement surrounded by forest" },
  mangroves: { src: u("1589556183130-530470785fab"), alt: "Mangrove roots in still water" },
  mangroveShore: { src: u("1623719647321-188ae37d7133"), alt: "Mangrove trees along a shoreline" },
  safetyNight: { src: u("1614213951697-a45781262acf"), alt: "Worker in a safety helmet" },
  safetyTeam: { src: u("1622612063021-116cc3407145"), alt: "Workers in safety helmets on site" },
  safetyHelmet: { src: u("1567954970774-58d6aa6c50dc"), alt: "Safety helmet on an industrial site" },
  fuelTruck: { src: u("1656988826404-bbb5ccb779bc"), alt: "Fuel tanker truck" },
  gasCarriers: { src: u("1790359465808-270c8152c199"), alt: "Gas carriers berthed at a jetty, from above" },
  terminalAerial: { src: u("1790359466309-5f4399a56c84"), alt: "Tanker berthed beside a storage terminal, from above" },
  barrels: { src: u("1558617867-659c667b6809"), alt: "Rows of oil drums" },
  tradingScreen: { src: u("1560221328-12fe60f83ab8"), alt: "Market data on a trading screen" },
  pipeline: { src: u("1559510981-10719ce4266a"), alt: "Pipeline running across open ground" },
  pumpjack: { src: u("1516199423456-1f1e91b06f25"), alt: "Pump jack silhouetted against a red sky" },
  // Local photography carried over from the existing website
  engineerBlueprint: { src: "/assets/engineer-blueprint.webp", alt: "Engineer reviewing plans on site" },
  refineryRust: { src: "/assets/refinery-chad.webp", alt: "Industrial processing plant under a stormy sky" },
  rigWater: { src: "/assets/oil-rig-hero.webp", alt: "Offshore platform on calm water" },
} satisfies Record<string, Photo>;

export type Footage = {
  /** File name inside /public/media once fetched at build time */
  file: string;
  /** Original source, used directly if the build-time copy is unavailable */
  remote: string;
  mobileFile: string;
  mobileRemote: string;
  poster: Photo;
};

const pexels = (path: string) => `https://videos.pexels.com/video-files/${path}`;

export const footage = {
  hero: {
    file: "hero-tanker-1080.mp4",
    remote: pexels("9654558/9654558-hd_1920_1080_24fps.mp4"),
    mobileFile: "hero-tanker-540.mp4",
    mobileRemote: pexels("9654558/9654558-sd_960_540_24fps.mp4"),
    poster: photos.tankerDeckSunset,
  },
  closing: {
    file: "closing-refinery-720.mp4",
    remote: pexels("10386895/10386895-hd_1280_720_30fps.mp4"),
    mobileFile: "closing-refinery-360.mp4",
    mobileRemote: pexels("10386895/10386895-sd_640_360_30fps.mp4"),
    poster: photos.refineryNight,
  },
} satisfies Record<string, Footage>;
