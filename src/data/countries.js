// Country profiles for the "Around the World" page.
// `culture` explains what was distinctive about football in that society.

export const countries = [
  {
    id: "england",
    image: "preston-1888",
    name: "England",
    region: "Europe",
    keyYear: "1863",
    keyYearNote: "FA founded",
    headline: "Codifying the game",
    arrival:
      "Folk football was widespread; public schools and clubs turned it into a written code.",
    summary:
      "The FA's 1863 laws turned a local pastime into a national sport. Although middle-class men wrote the rules, the game became dominated by working-class players and crowds in industrial towns.",
    culture:
      "England's distinct path was early organisation and early professionalism. The FA legalised paid players in 1885, with conditions, and the Football League began in 1888 with twelve clubs from the Midlands and the North. England was also the main exporter of the game: British workers, teachers, traders and sailors carried football abroad, and many early clubs elsewhere began as clubs for British residents.",
    highlights: [
      "Paid players legalised in 1885, with conditions",
      "Football League founded in 1888 by twelve Midlands and Northern clubs",
      "Britons spread the game abroad as workers, teachers and traders",
    ],
    sourceIds: ["fahistory", "mason1980", "russell1997"],
  },
  {
    id: "brazil",
    image: "charles-miller",
    name: "Brazil",
    region: "South America",
    keyYear: "1894",
    keyYearNote: "Charles Miller brings the game to São Paulo",
    headline: "From elite pastime to national symbol",
    arrival:
      "Charles Miller, a Brazilian-born man educated in England, brought equipment and rules to São Paulo in 1894.",
    summary:
      "Football began in British-linked clubs for the elite, then spread through the cities. Brazil have played in every men's World Cup and won five titles.",
    culture:
      "Brazil shows how a game can cross class and colour lines. In the 1920s clubs were still elite spaces, and Vasco da Gama's socially mixed team, which won the Rio title in 1923, is often cited as a turning point. Professionalism was introduced in 1933, and by then most big clubs had Black players. Football came to stand for the nation itself, and the 1958 title was the first of five.",
    highlights: [
      "Professional football introduced in 1933",
      "First World Cup title in 1958",
      "Only nation at every men's World Cup",
      "Early clubs excluded most Black and poor players; this changed over time",
    ],
    sourceIds: ["goldblatt2014"],
  },
  {
    id: "argentina",
    image: "watson-hutton-1898",
    name: "Argentina",
    region: "South America",
    keyYear: "1893",
    keyYearNote: "Early league season",
    headline: "British schools, local style",
    arrival:
      "British railway workers, sailors and schools introduced the game in Buenos Aires in the 19th century.",
    summary:
      "Scottish teacher Alexander Watson Hutton was central to organising an early league in the 1890s. His school's former pupils played as Alumni, the dominant early club. Argentina met neighbouring Uruguay in the first World Cup final in 1930.",
    culture:
      "Argentina is a case of adoption and reinvention. The game arrived with British communities, but Argentines came to see their own way of playing as distinct. The anthropologist Eduardo Archetti (1999) argues that this style, linked to improvised street football, became tied to ideas of national identity and masculinity.",
    highlights: [
      "Early league organised in the 1890s",
      "Alumni, formed from a British-run school, dominated the early league",
      "World Cup winners in 1978, 1986 and 2022",
    ],
    sourceIds: ["archetti1999", "goldblatt2006"],
  },
  {
    id: "italy",
    image: "italy-1934",
    name: "Italy",
    region: "Europe",
    keyYear: "1893",
    keyYearNote: "Genoa founded",
    headline: "Football and the state",
    arrival:
      "Genoa was founded in 1893 as a cricket and athletic club. It is Italy's oldest surviving football club.",
    summary:
      "Italy had older ball traditions such as calcio fiorentino, but the modern game arrived through British residents. Mussolini's regime used the successful national team as propaganda in the 1930s.",
    culture:
      "Under Fascism, football became a matter for the state. Italy hosted and won the 1934 World Cup and won again in 1938 under coach Vittorio Pozzo, a former journalist who remains the only man to have won two World Cups as coach. Italy's later titles, in 1982 and 2006, made four in total.",
    highlights: [
      "Genoa founded in 1893",
      "Hosts and winners in 1934, winners again in 1938",
      "Four World Cup titles in total",
    ],
    sourceIds: ["martin2004", "goldblatt2006", "fifa2020pozzo"],
  },
  {
    id: "germany",
    image: "germany-1954-trophy",
    name: "Germany",
    region: "Europe",
    keyYear: "1900",
    keyYearNote: "German FA (DFB) founded",
    headline: "Rebuilding through football",
    arrival:
      "The German Football Association (DFB) was founded in 1900 after early clubs formed in the 1880s and 1890s.",
    summary:
      "West Germany's 1954 World Cup win over Hungary, the \"Miracle of Bern\", is often interpreted as a moment of recovered national confidence after the Second World War. The Bundesliga began in 1963.",
    culture:
      "Hungary were the favourites in 1954, which made the 3–2 win a surprise. A German history source records that contemporaries felt it made them \"somebody again\" and showed that the country belonged to the international community once more, and for many it became the \"true birth\" of the Federal Republic. Some historians question how much weight one match can bear, so the Miracle of Bern is best read as a story Germans told about themselves.",
    highlights: [
      "DFB founded in 1900",
      "1954 final win against the favourites, Hungary",
      "Bundesliga launched in 1963",
    ],
    sourceIds: ["hesse2003", "hovemeyer1954"],
  },
  {
    id: "turkiye",
    image: "galatasaray-1909",
    name: "Türkiye",
    region: "Europe / Asia",
    keyYear: "1905",
    keyYearNote: "Galatasaray founded",
    headline: "An Ottoman city league",
    arrival:
      "Football was introduced in the Ottoman Empire by foreign residents, especially the English, and then taken up by local students and clubs.",
    summary:
      "An Istanbul league began in 1904. Galatasaray (1905) and Fenerbahçe (1907) grew into major rival clubs, and Beşiktaş, founded in 1903 as a gymnastics club, later added football. Türkiye finished third at the 2002 World Cup.",
    culture:
      "In Ottoman Istanbul football began as a foreigners' game. Local and foreign non-Muslims made it popular, while Muslim youths mostly watched, and conservative society saw it as foreign. Authorities were wary: Beşiktaş was allowed to operate in 1903 only on the condition that it did not play football. Clubs founded by Turks, such as Galatasaray and Fenerbahçe, made the game local, a league for Turkish teams followed in 1912, and demand grew after the constitutional monarchy of 1908.",
    highlights: [
      "Istanbul league started in 1904",
      "Galatasaray founded in 1905, Fenerbahçe in 1907",
      "Third place at the 2002 World Cup",
    ],
    sourceIds: ["dailysabah2018", "ekinci2016"],
  },
  {
    id: "nigeria",
    image: "nigeria-argentina-2018",
    name: "Nigeria",
    region: "Africa",
    keyYear: "1996",
    keyYearNote: "Olympic gold medal",
    headline: "Colonial game, African success",
    arrival:
      "The game spread through British colonial schools, the military and the civil service.",
    summary:
      "Colonial authorities introduced football, but Africans made it their own through clubs, schools and national teams. Nigeria won the men's Olympic football title in 1996, the first African team to do so.",
    culture:
      "Football in Nigeria was tied up with the politics of the late colonial period. Alegi (2010) identifies Nnamdi Azikiwe, a leading nationalist who founded Zik's Athletic Club in Lagos, as a key figure connecting sport and politics. After independence in 1960, football continued to link local clubs, regional pride and the new nation.",
    highlights: [
      "Independence in 1960",
      "Olympic gold in 1996",
      "Africa Cup of Nations winners in 1980, 1994 and 2013",
    ],
    sourceIds: ["alegi2010", "armstrong2004"],
  },
  {
    id: "japan",
    image: "emperors-cup-2018",
    name: "Japan",
    region: "Asia",
    keyYear: "1873",
    keyYearNote: "Football taught at a Tokyo naval academy",
    headline: "From naval school to J.League",
    arrival:
      "The Japan Football Association credits Royal Navy officer Archibald Douglas with teaching the game at a naval academy in Tokyo in 1873.",
    summary:
      "Football grew through schools and companies, and the national association was founded in 1921. Japan co-hosted the 2002 men's World Cup with South Korea.",
    culture:
      "Japan built football through institutions. The JFA was founded in September 1921, and the first national tournament, now the Emperor's Cup, followed that November. The Japan Soccer League of 1965 was the country's first national league, and Japan won bronze at the 1968 Olympics. The professional J.League kicked off on 15 May 1993. The women's game followed its own path: a national league began in 1989, and Nadeshiko Japan won the 2011 Women's World Cup, the country's first world title.",
    highlights: [
      "Japan FA founded in 1921",
      "Bronze medal at the 1968 Olympics",
      "Professional J.League launched in 1993",
      "Women's World Cup winners in 2011",
    ],
    sourceIds: ["manzenreiter2004", "jfa"],
  },
]
