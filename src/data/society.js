// Themes for the "Football and Society" page. The women's football story has its own
// milestones so the page can give it a dedicated section.

export const societyThemes = [
  {
    id: "identity",
    image: "uruguay-goal-1930",
    title: "National identity",
    summary:
      "Success on the pitch can become a story a country tells about itself.",
    points: [
      "Uruguay hosted and won the first World Cup in 1930, a national triumph in the year the country marked the centenary of its first constitution.",
      "West Germany's 1954 win is often read as a sign of recovery after the Second World War.",
      "Under Franco's dictatorship, FC Barcelona became a symbol of Catalan identity for many supporters.",
    ],
    sourceIds: ["goldblatt2006", "hesse2003", "kuper1994"],
  },
  {
    id: "politics",
    image: "italy-1934",
    title: "Politics and power",
    summary:
      "Governments have seen football's mass appeal as a tool for prestige and propaganda.",
    points: [
      "Mussolini's regime backed Italy's hosting of the 1934 World Cup and promoted the winning team as proof of fascist success.",
      "Hobsbawm argues that mass spectator sports helped create shared identities in the late 19th century.",
    ],
    sourceIds: ["martin2004", "hobsbawm1983"],
  },
  {
    id: "class",
    image: "preston-1888",
    title: "Social class",
    summary:
      "Football moved from the public schools to the industrial working class within a generation.",
    points: [
      "The game was codified by middle-class men from schools, universities and London clubs.",
      "Northern and Midland industrial towns produced the crowds and, increasingly, the players.",
      "The FA legalised professionalism in 1885 after a long dispute with amateur ideals, but with limits: players had to be registered, and clubs could pay only those born or living near the ground.",
    ],
    sourceIds: ["mason1980", "russell1997"],
  },
  {
    id: "globalization",
    image: "fanfest-frankfurt-2006",
    title: "Globalization",
    summary:
      "Players, money and fans now move across borders more freely than ever.",
    points: [
      "Footballers have migrated between countries since the early days of the professional game.",
      "The Bosman ruling of 1995 and the creation of the Premier League in 1992 accelerated the international transfer market.",
      "Global television audiences made clubs into international brands.",
    ],
    sourceIds: ["lanfranchi2001", "giulianotti2009", "bosman1995"],
  },
]

export const womensFootball = {
  title: "Women's football and the 1921 ban",
  // Short line for the home page; the full story is on the Society page.
  teaser:
    "Women's football drew huge crowds after the First World War. In 1921 the English FA told its clubs to turn women's matches away.",
  intro:
    "The 1921 ban was the result of a wartime boom, a postwar climate that pushed women back toward home life, arguments about money, and a long campaign to undo the decision.",
  background: [
    "Women's teams grew quickly in the First World War, when women took over work in munitions factories and heavy industry and football was encouraged at work. The men's league was suspended from 1915, and women's matches drew large crowds, with gate money often going to charity. By 1921 there were around 150 women's clubs.",
    "Dick, Kerr Ladies, from a Preston factory, became the best-known team. After the war women were mainly expected to return to home life, and historians link the ban to that postwar climate. The FA, however, gave its own reasons.",
  ],
  quote: {
    text: "[T]he game of football is quite unsuitable for females and ought not to be encouraged.",
    attribution: "FA Council statement, 5 December 1921 (extract)",
    sourceIds: ["williams2003", "faheritage"],
  },
  reasons: [
    "Gender: the FA Council stated that football was unsuitable for women and should not be encouraged.",
    "Money: it also said some matches had been badly arranged and that too much of the takings went on expenses, not charity.",
    "Other arguments: according to a University of Manchester account, some people claimed football could harm women's health, and there was anger that money raised had gone to support striking miners' families.",
  ],
  impact:
    "The ban did not end women's football, but it cut teams off from the main grounds and FA-registered referees. About thirty teams formed the English Ladies' Football Association in Liverpool on 10 December 1921. Matches moved to public parks, rugby grounds and other venues, and teams toured abroad, but crowds and attention fell.",
  person: {
    image: "dick-kerr-team",
    title: "Lily Parr",
    text: "Lily Parr was the best-known player of the Dick, Kerr team and is believed to have scored around 900 goals in a 30-year career. Dick, Kerr Ladies played about 800 games between 1917 and 1965. Parr went largely unrecognised in her lifetime. In 2002 she became the first woman inducted into the National Football Museum's Hall of Fame.",
    sourceIds: ["faheritage", "manchester2021"],
  },
  ending: {
    title: "How the ban ended",
    paragraphs: [
      "Women organised for themselves. Representatives of 44 clubs held the first meeting of the Women's Football Association (WFA) in London on 1 November 1969. The FA Council voted in January 1970 to rescind its 1921 resolution, and at its annual meeting on 24 June 1971 the FA changed its rules so that women's matches could be played on affiliated grounds with registered referees.",
      "UEFA recommended in 1971 that its member associations take charge of women's football, and the FA recognised the WFA in 1972. England's first official women's international, against Scotland in November 1972, was won 3\u20132. In 1993 the WFA handed its work to the FA, saying it no longer had the money to develop the game.",
    ],
    sourceIds: ["faheritage", "ridgley2016"],
  },
  milestones: [
    {
      year: "1917",
      text: "Dick, Kerr Ladies begin playing in Preston, formed by women working at a munitions factory.",
    },
    {
      year: "1921",
      text: "The English Ladies' Football Association is founded in Liverpool days after the FA's decision.",
    },
    {
      year: "1969",
      text: "The Women's Football Association holds its first meeting, with 44 clubs.",
    },
    {
      year: "1971",
      text: "The FA changes its rules to allow women's matches on affiliated grounds.",
    },
    {
      year: "1972",
      text: "The FA recognises the WFA, and England play their first official women's international.",
    },
    {
      year: "1993",
      text: "The WFA hands responsibility for women's football to the FA.",
    },
    {
      year: "2002",
      text: "Lily Parr becomes the first woman inducted into the National Football Museum's Hall of Fame.",
    },
  ],
  sourceIds: ["williams2003", "newsham1997", "williams2007", "manchester2021", "faheritage", "ridgley2016"],
}
