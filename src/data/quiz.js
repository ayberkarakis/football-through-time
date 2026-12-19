// Quiz questions. `answer` is the index of the correct option.
// `section` says which page covers the topic, so the result screen can link back to it.

// Each attempt draws this many questions at random from the full set below.
export const QUIZ_LENGTH = 5

export const quizQuestions = [
  {
    id: "fa-year",
    section: "timeline",
    question: "In which year was the Football Association founded?",
    options: ["1848", "1863", "1888", "1904"],
    answer: 1,
    explanation:
      "The FA was founded in London on 26 October 1863 and produced the first Laws of the Game that autumn.",
    sourceIds: ["fahistory"],
  },
  {
    id: "cuju",
    section: "timeline",
    question: "Which ancient Chinese ball game has FIFA cited as an early form of football?",
    options: ["Cuju", "Calcio", "Pok-ta-pok", "Kemari"],
    answer: 0,
    explanation:
      "Cuju was a ball-kicking game described in early Chinese texts. Historians dispute how closely it resembles modern football.",
    sourceIds: ["scmp", "goldblatt2006"],
  },
  {
    id: "first-international",
    section: "timeline",
    question: "What was the result of the first international match, played in 1872?",
    options: ["England 2–1 Scotland", "Scotland 4–2 England", "Scotland 0–0 England", "England 1–0 Wales"],
    answer: 2,
    explanation:
      "Scotland and England drew 0–0 at Hamilton Crescent, Glasgow, on 30 November 1872.",
    sourceIds: ["fa2014"],
  },
  {
    id: "professionalism",
    section: "timeline",
    question: "In which year did the FA legalise professional players?",
    options: ["1863", "1872", "1885", "1921"],
    answer: 2,
    explanation:
      "Paid players were legalised in 1885, and the Football League followed in 1888.",
    sourceIds: ["mason1980", "russell1997"],
  },
  {
    id: "first-world-cup",
    section: "timeline",
    question: "Which country hosted and won the first men's World Cup in 1930?",
    options: ["Brazil", "Argentina", "Italy", "Uruguay"],
    answer: 3,
    explanation:
      "Uruguay hosted the 1930 tournament in Montevideo and beat Argentina 4–2 in the final.",
    sourceIds: ["fifa1930"],
  },
  {
    id: "dick-kerr",
    section: "society",
    question: "About how many people watched Dick, Kerr Ladies at Goodison Park on Boxing Day 1920?",
    options: ["5,000", "15,000", "53,000", "150,000"],
    answer: 2,
    explanation:
      "Around 53,000 people attended the women's charity match, showing how popular women's football had become.",
    sourceIds: ["newsham1997", "williams2003"],
  },
  {
    id: "fa-ban",
    section: "society",
    question: "What did the FA decide about women's football in December 1921?",
    options: [
      "It created a national women's league",
      "It barred women's matches from the grounds of its member clubs",
      "It allowed women to referee men's matches",
      "It limited women's matches to one a month",
    ],
    answer: 1,
    explanation:
      "The FA told its clubs to refuse their grounds to women's matches. Women's football continued in parks and other venues, and the rules changed in 1971.",
    sourceIds: ["williams2003", "faheritage"],
  },
  {
    id: "ban-lifted",
    section: "society",
    question: "In which year did the FA lift its restrictions on women's football?",
    options: ["1945", "1957", "1971", "1991"],
    answer: 2,
    explanation:
      "The FA changed its rules at its annual meeting in June 1971, about 50 years after the ban began.",
    sourceIds: ["williams2003", "faheritage"],
  },
  {
    id: "womens-world-cup",
    section: "timeline",
    question: "Which country hosted the first FIFA women's world championship in 1991?",
    options: ["United States", "China", "Sweden", "Germany"],
    answer: 1,
    explanation:
      "China hosted the 1991 tournament, and the United States beat Norway 2–1 in the final.",
    sourceIds: ["olympics"],
  },
  {
    id: "miller",
    section: "world",
    question: "Who is credited with bringing organised football to São Paulo, Brazil, in 1894?",
    options: ["Charles Miller", "Alexander Watson Hutton", "Archibald Douglas", "Jules Rimet"],
    answer: 0,
    explanation:
      "Charles Miller returned from his education in England with footballs and a rule book.",
    sourceIds: ["goldblatt2014"],
  },
  {
    id: "genoa",
    section: "world",
    question: "Genoa, Italy's oldest surviving football club, was founded in 1893 as what kind of club?",
    options: ["A rowing club", "A cricket and athletic club", "A gymnastics club", "A military club"],
    answer: 1,
    explanation:
      "Genoa began as the Genoa Cricket and Athletic Club, run largely by British residents.",
    sourceIds: ["goldblatt2006", "martin2004"],
  },
  {
    id: "nigeria",
    section: "world",
    question: "In 1996 Nigeria became the first African team to win which title?",
    options: [
      "The men's World Cup",
      "The men's Olympic football title",
      "The Confederations Cup",
      "The Women's World Cup",
    ],
    answer: 1,
    explanation:
      "Nigeria won the men's Olympic football tournament at the 1996 Games.",
    sourceIds: ["alegi2010"],
  },
  {
    id: "j-league",
    section: "world",
    question: "In which year did Japan's professional J.League launch?",
    options: ["1921", "1964", "1993", "2002"],
    answer: 2,
    explanation:
      "The J.League began in 1993, and Japan co-hosted the men's World Cup with South Korea in 2002.",
    sourceIds: ["manzenreiter2004"],
  },
  {
    id: "bosman",
    section: "society",
    question: "What did the 1995 Bosman ruling allow?",
    options: [
      "Goals to be checked by video",
      "Out-of-contract players to move clubs without a transfer fee",
      "Clubs to field unlimited substitutes",
      "Women to play on FA grounds",
    ],
    answer: 1,
    explanation:
      "The court also ruled that nationality quotas on EU players broke free-movement law, which opened the transfer market.",
    sourceIds: ["bosman1995"],
  },
  {
    id: "motd",
    section: "technology",
    question: "Which broadcaster launched Match of the Day in 1964?",
    options: ["ITV", "Sky Sports", "BBC", "Channel 4"],
    answer: 2,
    explanation:
      "The BBC's first edition on 22 August 1964 showed Liverpool against Arsenal.",
    sourceIds: ["guinness"],
  },
  {
    id: "var",
    section: "technology",
    question: "In which year did IFAB approve VAR, which was then used at that summer's World Cup?",
    options: ["2010", "2014", "2018", "2022"],
    answer: 2,
    explanation:
      "IFAB approved VAR on 3 March 2018, and it was used at the men's World Cup in Russia.",
    sourceIds: ["espn2018"],
  },
  {
    id: "wfa",
    section: "society",
    question: "Which organisation held its first meeting in 1969 to run women's football in England?",
    options: [
      "The Women's Football Association",
      "The Football League",
      "The English Schools' Football Association",
      "The Premier League",
    ],
    answer: 0,
    explanation:
      "Representatives of 44 clubs met in London on 1 November 1969. The FA recognised the WFA in 1972 and took over its work in 1993.",
    sourceIds: ["faheritage", "ridgley2016"],
  },
  {
    id: "lily-parr",
    section: "society",
    question: "Lily Parr, the first woman inducted into the National Football Museum's Hall of Fame, played for which team?",
    options: ["Dick, Kerr Ladies", "Sheffield FC", "Genoa", "Preston North End"],
    answer: 0,
    explanation:
      "Parr played for Dick, Kerr Ladies and is believed to have scored around 900 goals in a 30-year career.",
    sourceIds: ["faheritage", "manchester2021"],
  },
  {
    id: "fa-second-reason",
    section: "society",
    question: "Besides saying football was unsuitable for women, what reason did the FA give in 1921?",
    options: [
      "Some matches were badly arranged and too little money went to charity",
      "There were not enough referees",
      "Women's matches damaged the pitches",
      "Scotland had already banned the women's game",
    ],
    answer: 0,
    explanation:
      "The FA Council also criticised how some matches were run and how the takings were used.",
    sourceIds: ["williams2003", "manchester2021"],
  },
  {
    id: "sky-1992",
    section: "technology",
    question: "Which broadcaster won the live television rights to the new Premier League in 1992?",
    options: ["Sky", "ITV", "Channel 4", "BBC"],
    answer: 0,
    explanation:
      "Sky bid £304 million over five years for 60 live games a season and won the chairmen's vote by a single vote.",
    sourceIds: ["murray2022"],
  },
  {
    id: "lampard",
    section: "technology",
    question: "Which incident at the 2010 World Cup pushed FIFA to reconsider goal-line technology?",
    options: [
      "A disallowed goal by England's Frank Lampard against Germany",
      "A red card for the host nation",
      "A penalty shoot-out dispute in the final",
      "A floodlight failure",
    ],
    answer: 0,
    explanation:
      "Lampard's shot crossed the line but no goal was given. IFAB approved goal-line technology in July 2012.",
    sourceIds: ["premierleague"],
  },
  {
    id: "xg",
    section: "technology",
    question: "What does the expected goals (xG) statistic measure?",
    options: [
      "The quality of a scoring chance",
      "How far a team runs in a match",
      "The number of corners won",
      "Which team should have won",
    ],
    answer: 0,
    explanation:
      "xG gives each chance a value from 0 to 1. It measures chance quality, not who deserved to win.",
    sourceIds: ["opta2023"],
  },
  {
    id: "var-referee",
    section: "technology",
    question: "Under IFAB's protocol, who makes the final decision after a VAR review?",
    options: ["The referee", "The VAR", "The league's chief executive", "The home captain"],
    answer: 0,
    explanation:
      "VAR can only recommend a review for a clear and obvious error. The final decision is always taken by the referee.",
    sourceIds: ["ifab"],
  },
  {
    id: "pozzo",
    section: "world",
    question: "Which coach won the World Cup with Italy in both 1934 and 1938?",
    options: ["Vittorio Pozzo", "Helenio Herrera", "Jules Rimet", "Alexander Watson Hutton"],
    answer: 0,
    explanation:
      "Vittorio Pozzo is the only man to have won two World Cups as a coach.",
    sourceIds: ["fifa2020pozzo"],
  },
  {
    id: "besiktas",
    section: "world",
    question: "Which Istanbul club was founded in 1903 as a gymnastics club and allowed to operate only if it did not play football?",
    options: ["Beşiktaş", "Galatasaray", "Fenerbahçe", "Moda"],
    answer: 0,
    explanation:
      "Authorities were wary of football, which many in Ottoman society saw as a foreigners' game.",
    sourceIds: ["ekinci2016"],
  },
  {
    id: "watson-hutton",
    section: "world",
    question: "Which Scottish teacher helped organise an early league in Argentina?",
    options: ["Alexander Watson Hutton", "Charles Miller", "Archibald Douglas", "Vittorio Pozzo"],
    answer: 0,
    explanation:
      "Watson Hutton ran a British-style school in Buenos Aires whose former pupils played as Alumni.",
    sourceIds: ["archetti1999", "goldblatt2006"],
  },
  {
    id: "japan-2011",
    section: "world",
    question: "Which title did Japan's women's team win in 2011, the country's first world title in football?",
    options: ["The Women's World Cup", "The Olympic gold medal", "The Asian Games", "The Confederations Cup"],
    answer: 0,
    explanation:
      "Nadeshiko Japan won the FIFA Women's World Cup in Germany in 2011.",
    sourceIds: ["jfa"],
  },
  {
    id: "pl-reach",
    section: "technology",
    question: "In 2019/20, to roughly how many countries were Premier League matches broadcast?",
    options: ["About 50", "About 100", "About 190", "Every country in the world"],
    answer: 2,
    explanation:
      "The league reported broadcasts to 190 countries, part of the globalization of the club game.",
    sourceIds: ["plglobal2022"],
  },
]
