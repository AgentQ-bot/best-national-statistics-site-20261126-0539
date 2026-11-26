// Japan's indicators. Every value here was checked against the World Bank's
// World Development Indicators (WDI) or the CIA World Factbook; the `source`
// and `year` fields travel with each figure so the site can print them beside it.

export const WDI = "World Bank, World Development Indicators";
export const FACTBOOK = "CIA World Factbook";

export const indicators = [
  { id: "pop", section: "Population", name: "Population, total", value: 123975371, display: "124.0 million", unit: "people", year: 2024, source: WDI, note: "Midyear estimate. Japan's population has fallen every year since its 2010 peak." },
  { id: "pop-growth", section: "Population", name: "Population growth", value: -0.44, display: "-0.44%", unit: "per year", year: 2024, source: WDI, note: "The population shrinks by roughly 550,000 people a year." },
  { id: "urban", section: "Population", name: "Urban population share", value: 92.19, display: "92.2%", unit: "of total", year: 2024, source: WDI, note: "More than nine in ten people live in cities and towns." },
  { id: "age65", section: "Population", name: "Aged 65 and over", value: 29.78, display: "29.8%", unit: "of total", year: 2024, source: WDI, note: "Close to three in ten residents are 65 or older — among the highest shares in the world." },
  { id: "age014", section: "Population", name: "Aged 0 to 14", value: 11.4, display: "11.4%", unit: "of total", year: 2024, source: WDI, note: "Children make up barely one in nine residents." },
  { id: "fertility", section: "Population", name: "Fertility rate", value: 1.2, display: "1.2", unit: "births per woman", year: 2023, source: WDI, note: "Well below the replacement level of about 2.1." },
  { id: "density", section: "Population", name: "Population density", value: 340, display: "340", unit: "people per km²", year: 2024, source: WDI, note: "People per square kilometre of land area; most land is mountainous, so settled areas are far denser." },
  { id: "gdp", section: "Economy", name: "GDP (current US$)", value: 4190008188359, display: "$4.19 trillion", unit: "current US$", year: 2024, source: WDI, note: "The world's fourth-largest economy in nominal terms. The dollar figure moves with the yen's exchange rate." },
  { id: "gdppc", section: "Economy", name: "GDP per capita", value: 33797, display: "$33,797", unit: "current US$", year: 2024, source: WDI, note: "Output per person at market exchange rates." },
  { id: "gdpppp", section: "Economy", name: "GDP per capita (PPP)", value: 52039, display: "$52,039", unit: "international $", year: 2024, source: WDI, note: "Adjusted for price differences, output per person is about half again higher than at market rates." },
  { id: "growth", section: "Economy", name: "Real GDP growth", value: 0.1, display: "0.1%", unit: "per year", year: 2024, source: WDI, note: "Real output was nearly flat in 2024." },
  { id: "inflation", section: "Economy", name: "Inflation (consumer prices)", value: 2.74, display: "2.74%", unit: "per year", year: 2024, source: WDI, note: "After decades near zero, prices rose above 2% in 2022 and stayed there." },
  { id: "unemployment", section: "Economy", name: "Unemployment rate", value: 2.5, display: "2.5%", unit: "of labour force", year: 2024, source: WDI, note: "Modelled ILO estimate. Japan's jobless rate is among the lowest of any large economy." },
  { id: "trade", section: "Economy", name: "Trade share of GDP", value: 46.4, display: "46.4%", unit: "exports + imports", year: 2024, source: WDI, note: "Exports and imports together equal just under half of GDP." },
  { id: "land", section: "Land & Climate", name: "Land area", value: 364485, display: "364,485 km²", unit: "land", year: 2024, source: FACTBOOK, note: "Slightly smaller than the US state of California." },
  { id: "total-area", section: "Land & Climate", name: "Total area", value: 377915, display: "377,915 km²", unit: "land + water", year: 2024, source: FACTBOOK, note: "Land plus inland water, across the four main islands and thousands of smaller ones." },
  { id: "forest", section: "Land & Climate", name: "Forest share of land", value: 68.4, display: "68.4%", unit: "of land area", year: 2023, source: WDI, note: "Two-thirds of the country is forested, much of it steep mountain terrain." },
  { id: "life", section: "Society", name: "Life expectancy at birth", value: 84.0, display: "84.0 years", unit: "years", year: 2024, source: WDI, note: "Women average 87.1 years and men 81.1 — among the longest lives anywhere." },
  { id: "infant", section: "Society", name: "Infant mortality", value: 1.8, display: "1.8", unit: "per 1,000 live births", year: 2024, source: WDI, note: "Fewer than two babies in a thousand die before their first birthday." },
  { id: "health-spend", section: "Society", name: "Health spending", value: 10.7, display: "10.7%", unit: "of GDP", year: 2023, source: WDI, note: "Current health expenditure, public and private combined." },
  { id: "tertiary", section: "Society", name: "Tertiary enrolment", value: 64.5, display: "64.5%", unit: "gross enrolment", year: 2023, source: WDI, note: "Gross enrolment in post-secondary education, all ages." },
  { id: "rnd", section: "Society", name: "R&D spending", value: 3.4, display: "3.4%", unit: "of GDP", year: 2023, source: WDI, note: "Research and development spending, among the highest shares in the OECD." },
  { id: "internet", section: "Society", name: "Internet users", value: 85.5, display: "85.5%", unit: "of population", year: 2024, source: WDI, note: "Share of people who used the internet in the past three months." },
  { id: "gini", section: "Society", name: "Gini index", value: 32.3, display: "32.3", unit: "0–100 scale", year: 2020, source: WDI, note: "Income inequality: 0 would be perfect equality, 100 perfect inequality." },
];

export const series = {
  population: {
    title: "Population, 2021–2025",
    unit: "millions of people",
    source: WDI,
    points: [
      { year: 2021, value: 125.68 },
      { year: 2022, value: 125.12 },
      { year: 2023, value: 124.52 },
      { year: 2024, value: 123.98 },
      { year: 2025, value: 123.37 },
    ],
  },
  gdp: {
    title: "GDP in current US dollars, 2021–2025",
    unit: "trillion US$",
    source: WDI,
    points: [
      { year: 2021, value: 5.23 },
      { year: 2022, value: 4.45 },
      { year: 2023, value: 4.38 },
      { year: 2024, value: 4.19 },
      { year: 2025, value: 4.44 },
    ],
  },
  gdpPerCapita: {
    title: "GDP per capita, 2021–2025",
    unit: "current US$ per person",
    source: WDI,
    points: [
      { year: 2021, value: 41581 },
      { year: 2022, value: 35548 },
      { year: 2023, value: 35215 },
      { year: 2024, value: 33797 },
      { year: 2025, value: 35951 },
    ],
  },
  inflation: {
    title: "Consumer price inflation, 2021–2025",
    unit: "percent per year",
    source: WDI,
    points: [
      { year: 2021, value: -0.23 },
      { year: 2022, value: 2.5 },
      { year: 2023, value: 3.27 },
      { year: 2024, value: 2.74 },
      { year: 2025, value: 3.17 },
    ],
  },
  unemployment: {
    title: "Unemployment rate, 2021–2025",
    unit: "percent of labour force",
    source: WDI,
    points: [
      { year: 2021, value: 2.81 },
      { year: 2022, value: 2.61 },
      { year: 2023, value: 2.6 },
      { year: 2024, value: 2.5 },
      { year: 2025, value: 2.45 },
    ],
  },
};

export const ageShares = [
  { label: "Aged 0–14", value: 11.4, color: "#14666b" },
  { label: "Aged 15–64", value: 58.8, color: "#b07d2b" },
  { label: "Aged 65+", value: 29.8, color: "#c0392b" },
];

export function byId(id) {
  return indicators.find((row) => row.id === id);
}

export function bySection(section) {
  return indicators.filter((row) => row.section === section);
}
