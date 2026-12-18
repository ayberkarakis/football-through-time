// Quiz questions. `answer` is the index of the correct option.
// `section` says which page covers the topic, so the result screen can link back to it.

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
      "Women's teams lost access to the main pitches, crowds and referees. The restriction lasted until 1971.",
    sourceIds: ["williams2003"],
  },
  {
    id: "ban-lifted",
    section: "society",
    question: "In which year did the FA lift its restrictions on women's football?",
    options: ["1945", "1957", "1971", "1991"],
    answer: 2,
    explanation:
      "The FA ended the restriction in 1971, about 50 years after it began.",
    sourceIds: ["williams2003"],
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
]
