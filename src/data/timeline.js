// Timeline milestones, sorted by `year` (negative = BCE). `sourceIds` must exist in sources.js.
// `theme: "women"` marks events in the history of women's football.

export const eras = [
  { id: "early", label: "Early games", range: "Before 1863" },
  { id: "codification", label: "Codification", range: "1863–1913" },
  { id: "global", label: "Going global", range: "1914–1991" },
  { id: "modern", label: "Modern era", range: "1992–today" },
]

export const timeline = [
  {
    id: "cuju",
    image: "cuju",
    year: -250,
    dateLabel: "c. 3rd–2nd century BCE",
    era: "early",
    title: "Cuju in China",
    summary:
      "Chinese texts describe cuju, a ball-kicking game linked to military training. FIFA has cited it as an early form of football, but historians dispute how closely it resembles the modern game.",
    sourceIds: ["goldblatt2006", "scmp"],
  },
  {
    id: "folk-football",
    year: 1314,
    dateLabel: "1314",
    era: "early",
    title: "Folk football in medieval Britain",
    summary:
      "Villages and parishes played rowdy mass ball games with few fixed rules. A London proclamation of 1314 banned football in the city, a sign of how disorderly authorities found it.",
    sourceIds: ["goldblatt2006"],
  },
  {
    id: "calcio",
    image: "calcio-1688",
    year: 1580,
    dateLabel: "1580",
    era: "early",
    title: "Calcio fiorentino in Florence",
    summary:
      "Florentine nobles played calcio, a ball game with teams and written rules. A rule book was published in 1580, long before football was codified in England.",
    sourceIds: ["goldblatt2006"],
  },
  {
    id: "sheffield-fc",
    year: 1857,
    dateLabel: "1857",
    era: "early",
    title: "Sheffield FC is founded",
    summary:
      "Sheffield Football Club began in 1857 and is recognised by FIFA as the oldest existing football club. Sheffield clubs played to their own local rules before the FA's laws spread.",
    sourceIds: ["goldblatt2006", "mason1980"],
  },
  {
    id: "fa-founded",
    year: 1863,
    dateLabel: "26 October 1863",
    era: "codification",
    title: "The Football Association is founded",
    summary:
      "Representatives of London clubs and schools met at the Freemasons' Tavern to agree common rules. Meetings that autumn produced the first Laws of the Game, which separated association football from rugby-style handling.",
    sourceIds: ["fahistory", "goldblatt2006"],
  },
  {
    id: "first-international",
    year: 1872,
    dateLabel: "30 November 1872",
    era: "codification",
    title: "The first international match",
    summary:
      "Scotland and England drew 0–0 at Hamilton Crescent in Glasgow, in front of about 4,000 spectators. FIFA recognises it as the first international match.",
    sourceIds: ["fa2014"],
  },
  {
    id: "professionalism",
    image: "preston-1888",
    year: 1885,
    dateLabel: "1885–1888",
    era: "codification",
    title: "Professionalism and the Football League",
    summary:
      "In 1885 the FA legalised paid players, with conditions: professionals had to be registered, and clubs could pay only players born or living near the ground. In 1888 twelve clubs founded the Football League, the first professional league.",
    sourceIds: ["mason1980", "russell1997"],
  },
  {
    id: "fifa-founded",
    year: 1904,
    dateLabel: "21 May 1904",
    era: "codification",
    title: "FIFA is founded in Paris",
    summary:
      "Six national associations (Belgium, Denmark, France, the Netherlands, Sweden and Switzerland) took part, with Madrid FC representing Spain. FIFA later became the world governing body and organiser of the World Cup.",
    sourceIds: ["goldblatt2006"],
  },
  {
    id: "dick-kerr",
    image: "dick-kerr-team",
    theme: "women",
    year: 1920,
    dateLabel: "26 December 1920",
    era: "global",
    title: "Dick, Kerr Ladies draw 53,000 fans",
    summary:
      "A women's charity match at Goodison Park, Liverpool, drew about 53,000 people. Dick, Kerr Ladies, from a Preston factory, were the leading women's team of the period.",
    sourceIds: ["newsham1997", "williams2003", "manchester2021"],
  },
  {
    id: "fa-ban",
    theme: "women",
    year: 1921,
    dateLabel: "5 December 1921",
    era: "global",
    title: "The FA bans women's football from its grounds",
    summary:
      "The FA told its member clubs to refuse their grounds to women's matches, saying the game was unsuitable for women and that some matches were badly run. See the Society page for the full context.",
    sourceIds: ["williams2003", "manchester2021", "faheritage"],
  },
  {
    id: "world-cup-1930",
    image: "uruguay-goal-1930",
    year: 1930,
    dateLabel: "1930",
    era: "global",
    title: "The first World Cup",
    summary:
      "Uruguay hosted the first men's World Cup in Montevideo and beat Argentina 4–2 in the final on 30 July.",
    sourceIds: ["fifa1930"],
  },
  {
    id: "brazil-1958",
    year: 1958,
    dateLabel: "1958",
    era: "global",
    title: "Brazil win their first World Cup",
    summary:
      "At the tournament in Sweden, Brazil won the first of their five World Cups, with a 17-year-old Pelé among the stars.",
    sourceIds: ["goldblatt2014"],
  },
  {
    id: "motd",
    year: 1964,
    dateLabel: "22 August 1964",
    era: "global",
    title: "Match of the Day begins",
    summary:
      "The BBC's first edition showed Liverpool against Arsenal. It is recorded as the longest-running football television show in the world.",
    sourceIds: ["guinness"],
  },
  {
    id: "ban-lifted",
    theme: "women",
    year: 1971,
    dateLabel: "1971",
    era: "global",
    title: "The FA lifts its restrictions on women's football",
    summary:
      "After women's clubs formed the Women's Football Association in 1969, the FA changed its rules in June 1971 to allow women's matches on affiliated grounds. UEFA had urged national associations to take over women's football the same year.",
    sourceIds: ["williams2003", "faheritage"],
  },
  {
    id: "womens-world-cup-1991",
    theme: "women",
    year: 1991,
    dateLabel: "November 1991",
    era: "global",
    title: "The first Women's World Cup",
    summary:
      "China hosted the first FIFA women's world championship, and the United States beat Norway 2–1 in the final.",
    sourceIds: ["olympics", "williams2007"],
  },
  {
    id: "premier-league",
    year: 1992,
    dateLabel: "1992",
    era: "modern",
    title: "The Premier League is created",
    summary:
      "The top 22 clubs broke away from the Football League to keep all the money from a new television deal. Sky won the live rights with a bid of £304 million over five years.",
    sourceIds: ["boyle2009", "giulianotti1999", "murray2022"],
  },
  {
    id: "bosman",
    year: 1995,
    dateLabel: "15 December 1995",
    era: "modern",
    title: "The Bosman ruling",
    summary:
      "The European Court of Justice ruled that out-of-contract players could move for no transfer fee, and that nationality quotas on EU players broke free-movement law.",
    sourceIds: ["bosman1995", "lanfranchi2001"],
  },
  {
    id: "goal-line-technology",
    image: "goal-line-diagram",
    year: 2012,
    dateLabel: "July 2012",
    era: "modern",
    title: "Goal-line technology is approved",
    summary:
      "IFAB, the body that sets the Laws of the Game, approved goal-line technology after England's disallowed goal at the 2010 World Cup. The Premier League adopted Hawk-Eye in 2013–14.",
    sourceIds: ["premierleague"],
  },
  {
    id: "var",
    image: "var-review-2018",
    year: 2018,
    dateLabel: "3 March 2018",
    era: "modern",
    title: "VAR is written into the Laws",
    summary:
      "IFAB approved the video assistant referee, and it was used at the men's World Cup in Russia that summer.",
    sourceIds: ["espn2018"],
  },
  {
    id: "womens-world-cup-2023",
    theme: "women",
    year: 2023,
    dateLabel: "2023",
    era: "modern",
    title: "Spain win the Women's World Cup",
    summary:
      "Australia and New Zealand were the first co-hosts of the tournament. Spain beat England 1–0 in the final for their first title.",
    sourceIds: ["olympics"],
  },
]
