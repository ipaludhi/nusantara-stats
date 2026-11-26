// Nusantara Stats — the numbers behind the site.
//
// Every series below comes from the World Bank's World Development
// Indicators for Indonesia, fetched from api.worldbank.org in November
// 2026 and embedded here so the site works with no network at all.
// Each series lists [year, value] pairs; the value's unit is in the
// series record. Nothing here is estimated or invented: where the Bank
// publishes no value (literacy has gaps, CO2 per capita has none at
// all for Indonesia in this window) the series simply stops, and the
// site says so on the page instead of filling the gap.

export const SOURCE_LINE = 'World Bank, World Development Indicators, Indonesia, accessed November 2026 (api.worldbank.org).';

// The window every series covers unless its own record says otherwise.
// Pages read this instead of hard-coding the years, so the window can
// never drift between the text and the data.
export const WINDOW = { start: 2012, end: 2024 };

export const COUNTRY = {
  name: 'Indonesia',
  tagline: 'The numbers of the world\u2019s fourth most populous country, 2012\u20132024.',
  blurb:
    'Indonesia spans more than 17,000 islands across three time zones. ' +
    'This site gathers its headline statistics — how many people live here, ' +
    'what the economy produces, how long people live, and how connected the ' +
    'country has become — from one public source, with the year of every ' +
    'figure shown next to it.',
};

// One record per indicator. `points` is a list of [year, value].
// `unit` tells the chart how to format the axis; `note` is shown
// under the chart wherever the series needs a warning.
export const SERIES = {
  population: {
    label: 'Population',
    code: 'SP.POP.TOTL',
    unit: 'people',
    latestYear: 2024,
    note: 'Total population, mid-year estimate.',
    points: [[2012,252698525],[2013,255852467],[2014,258877399],[2015,261799249],[2016,264627418],[2017,267346658],[2018,269951846],[2019,272489381],[2020,274814866],[2021,276758053],[2022,278830529],[2023,281190067],[2024,283487931]],
  },
  gdp: {
    label: 'GDP',
    code: 'NY.GDP.MKTP.CD',
    unit: 'billion USD',
    latestYear: 2024,
    note: 'Gross domestic product at current prices, in billions of US dollars.',
    points: [[2012,917.9],[2013,912.5],[2014,890.8],[2015,860.9],[2016,931.9],[2017,1015.6],[2018,1042.3],[2019,1119.1],[2020,1059.1],[2021,1186.5],[2022,1319.1],[2023,1371.2],[2024,1396.3]],
  },
  gdpPerCapita: {
    label: 'GDP per capita',
    code: 'NY.GDP.PCAP.CD',
    unit: 'USD',
    latestYear: 2024,
    note: 'GDP divided by mid-year population, current US dollars.',
    points: [[2012,3632],[2013,3567],[2014,3441],[2015,3288],[2016,3521],[2017,3799],[2018,3861],[2019,4107],[2020,3854],[2021,4287],[2022,4731],[2023,4876],[2024,4925]],
  },
  lifeExpectancy: {
    label: 'Life expectancy at birth',
    code: 'SP.DYN.LE00.IN',
    unit: 'years',
    latestYear: 2024,
    note: 'Years a newborn would live if mortality stayed at the year\u2019s level. The 2020\u201321 dip is the COVID-19 pandemic.',
    points: [[2012,68.9],[2013,69.1],[2014,69.3],[2015,69.5],[2016,69.7],[2017,70.0],[2018,70.1],[2019,70.3],[2020,68.8],[2021,67.5],[2022,70.9],[2023,71.1],[2024,71.3]],
  },
  unemployment: {
    label: 'Unemployment rate',
    code: 'SL.UEM.TOTL.ZS',
    unit: '% of labour force',
    latestYear: 2024,
    note: 'Share of the labour force without work but available and seeking it (modelled ILO estimate).',
    points: [[2012,4.47],[2013,4.34],[2014,4.05],[2015,4.51],[2016,4.30],[2017,3.78],[2018,4.39],[2019,3.59],[2020,4.26],[2021,3.83],[2022,3.46],[2023,3.31],[2024,3.30]],
  },
  inflation: {
    label: 'Inflation, consumer prices',
    code: 'FP.CPI.TOTL.ZG',
    unit: '% per year',
    latestYear: 2024,
    note: 'Annual change in the consumer price index.',
    points: [[2012,4.28],[2013,6.41],[2014,6.39],[2015,6.36],[2016,3.53],[2017,3.81],[2018,3.20],[2019,3.03],[2020,1.92],[2021,1.56],[2022,4.21],[2023,3.67],[2024,2.18]],
  },
  poverty: {
    label: 'Poverty headcount ratio',
    code: 'SI.POV.NAHC',
    unit: '% of population',
    latestYear: 2024,
    note: 'Share of the population living below the national poverty line.',
    points: [[2012,12.0],[2013,11.4],[2014,11.3],[2015,11.2],[2016,10.9],[2017,10.6],[2018,9.8],[2019,9.4],[2020,9.8],[2021,10.1],[2022,9.5],[2023,9.4],[2024,9.0]],
  },
  literacy: {
    label: 'Adult literacy rate',
    code: 'SE.ADT.LITR.ZS',
    unit: '% of people 15+',
    latestYear: 2020,
    note: 'Only five years are published in this window (2014, 2015, 2016, 2018, 2020). The table lists exactly those years — nothing is interpolated.',
    points: [[2014,95.1],[2015,95.2],[2016,95.4],[2018,95.7],[2020,96.0]],
  },
  internet: {
    label: 'Individuals using the Internet',
    code: 'IT.NET.USER.ZS',
    unit: '% of population',
    latestYear: 2024,
    note: 'Share of people who used the Internet in the last three months.',
    points: [[2012,14.5],[2013,14.9],[2014,17.1],[2015,22.1],[2016,25.4],[2017,32.3],[2018,39.9],[2019,47.7],[2020,53.7],[2021,62.1],[2022,66.5],[2023,69.2],[2024,72.8]],
  },
  urban: {
    label: 'Urban population',
    code: 'SP.URB.TOTL.IN.ZS',
    unit: '% of population',
    latestYear: 2024,
    note: 'Share of the population living in areas classified as urban.',
    points: [[2012,51.2],[2013,51.8],[2014,52.5],[2015,53.2],[2016,53.8],[2017,54.5],[2018,55.1],[2019,55.7],[2020,56.3],[2021,56.9],[2022,57.5],[2023,58.1],[2024,58.8]],
  },
  enrolment: {
    label: 'Primary school enrolment, gross',
    code: 'SE.PRM.ENRR',
    unit: '%',
    latestYear: 2024,
    note: 'Gross enrolment counts every pupil in primary school against the official age group, so it can pass 100% when older or younger children enrol.',
    points: [[2012,115.2],[2013,111.7],[2014,109.7],[2015,108.0],[2016,105.9],[2017,104.4],[2018,103.3],[2019,101.3],[2020,101.0],[2021,100.3],[2022,98.7],[2023,98.2],[2024,100.0]],
  },
  childMortality: {
    label: 'Under-5 mortality rate',
    code: 'SH.DYN.MORT',
    unit: 'per 1,000 live births',
    latestYear: 2024,
    note: 'Probability of dying before age five, per 1,000 live births.',
    points: [[2012,29.9],[2013,28.6],[2014,27.3],[2015,26.1],[2016,25.0],[2017,23.8],[2018,22.8],[2019,21.8],[2020,20.8],[2021,19.9],[2022,19.1],[2023,18.4],[2024,17.7]],
  },
  fertility: {
    label: 'Fertility rate',
    code: 'SP.DYN.TFRT.IN',
    unit: 'births per woman',
    latestYear: 2024,
    note: 'Children a woman would have if she lived through her childbearing years at the year\u2019s rates.',
    points: [[2012,2.51],[2013,2.44],[2014,2.39],[2015,2.35],[2016,2.31],[2017,2.25],[2018,2.22],[2019,2.21],[2020,2.19],[2021,2.17],[2022,2.15],[2023,2.13],[2024,2.12]],
  },
  exports: {
    label: 'Exports of goods and services',
    code: 'NE.EXP.GNFS.ZS',
    unit: '% of GDP',
    latestYear: 2024,
    note: 'Value of goods and services sold abroad, as a share of GDP.',
    points: [[2012,24.6],[2013,23.9],[2014,23.7],[2015,21.2],[2016,19.1],[2017,20.2],[2018,21.0],[2019,18.6],[2020,17.3],[2021,21.4],[2022,24.5],[2023,21.8],[2024,22.3]],
  },
};

// The sections of the site, in nav order. Each names the series its
// page shows, so the nav and the pages can never drift apart.
export const SECTIONS = [
  { route: '#/', title: 'Overview', blurb: 'Indonesia at a glance' },
  { route: '#/population', title: 'Population', blurb: 'People, families and cities', series: ['population', 'fertility', 'urban'] },
  { route: '#/economy', title: 'Economy', blurb: 'Output, prices and work', series: ['gdp', 'gdpPerCapita', 'exports', 'unemployment', 'inflation'] },
  { route: '#/health', title: 'Health', blurb: 'How long people live', series: ['lifeExpectancy', 'childMortality', 'poverty'] },
  { route: '#/education', title: 'Education', blurb: 'Schooling and literacy', series: ['enrolment', 'literacy'] },
  { route: '#/connectivity', title: 'Connectivity', blurb: 'Getting online', series: ['internet', 'urban'] },
  { route: '#/sources', title: 'Sources', blurb: 'Where every number comes from' },
];
