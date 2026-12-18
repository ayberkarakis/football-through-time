// Themes for the "Football and Society" page. The women's football story has its own
// milestones so the page can give it a dedicated section.

export const societyThemes = [
  {
    id: "identity",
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
  intro:
    "Women's football drew huge crowds after the First World War. In 1921 the English FA effectively shut it out of mainstream football.",
  reasons: [
    "Gender: the FA Council stated that football was unsuitable for women and should not be encouraged.",
    "Money: it also said some matches had been badly arranged and that too much of the takings went on expenses, not charity. Many women's matches had been played to raise money for good causes.",
  ],
  impact:
    "Women's teams were cut off from the main pitches, crowds and referees. Clubs kept playing elsewhere, and women organised their own association in 1969.",
  quote: {
    text: "[T]he game of football is quite unsuitable for females and ought not to be encouraged.",
    attribution: "FA Council statement, 5 December 1921 (extract)",
    sourceIds: ["williams2003"],
  },
  milestones: [
    {
      year: "1917",
      text: "Dick, Kerr Ladies begin playing in Preston, formed by women working at a munitions factory during the First World War.",
    },
    {
      year: "1920",
      text: "About 53,000 people watch a women's charity match at Goodison Park on Boxing Day.",
    },
    {
      year: "1921",
      text: "The FA bars women's matches from the grounds of its member clubs.",
    },
    {
      year: "1969",
      text: "Women's clubs form the Women's FA to organise their own game.",
    },
    {
      year: "1971",
      text: "The FA lifts its restrictions, about 50 years after introducing them.",
    },
    {
      year: "1991",
      text: "The first FIFA women's world championship is held in China.",
    },
  ],
  sourceIds: ["williams2003", "newsham1997", "williams2007"],
}
