// Topics for the "Technology and Modern Football" page.
// `changed` says how the development changed football; `debate` is an open question, not a claim.

export const technologyTopics = [
  {
    id: "television",
    image: "tv-1951-eindhoven",
    title: "Television and broadcasting",
    icon: "Tv",
    summary:
      "Television turned matches into a shared national event, and later into the game's biggest source of income.",
    changed:
      "Highlights shows such as Match of the Day brought league football to people who were not at the ground. The larger change came in 1992, when the top clubs left the Football League so that they could keep all the money from a new television deal. Sky won the live rights by a single vote of the club chairmen. By 2019/20 Premier League matches were broadcast to 190 countries, and the league's broadcast exports earned £1.4 billion.",
    debate:
      "Who should share in the money that television brings: only the clubs that attract the audience, or the whole football pyramid?",
    milestones: [
      { year: "1964", text: "BBC's Match of the Day starts, with Liverpool v Arsenal." },
      { year: "1992", text: "Sky bids £304 million over five years for 60 live Premier League games a season and wins the vote." },
      { year: "2019–20", text: "Premier League matches reach 190 countries and 878 million homes, according to the league." },
    ],
    sourceIds: ["guinness", "boyle2009", "murray2022", "plglobal2022"],
  },
  {
    id: "officiating",
    image: "var-review-2018",
    title: "Goal-line technology and VAR",
    icon: "ScanEye",
    summary:
      "Technology now supports referees on the clearest and most disputed decisions.",
    changed:
      "Goal-line technology answers one factual question: did the whole ball cross the line? England's disallowed goal against Germany at the 2010 World Cup pushed FIFA to reconsider, and IFAB approved the technology in July 2012. VAR is wider. Under IFAB's protocol it may help only with a \"clear and obvious error\" or \"serious missed incident\" in goals, penalties, direct red cards and mistaken identity. The referee always makes the final decision.",
    debate:
      "Factual calls, such as offside or whether a foul was inside the box, can be settled by replay. IFAB says subjective calls, such as the intensity of a foul, generally need the referee to look at the screen, and that accuracy matters more than speed. Is a slower, more accurate game a better one?",
    milestones: [
      { year: "2008", text: "IFAB rules out the use of any technology in football." },
      { year: "2010", text: "Frank Lampard's shot against Germany crosses the line at the World Cup, but no goal is given." },
      { year: "2012", text: "IFAB approves goal-line technology after nine months of testing." },
      { year: "2013–14", text: "The Premier League introduces Hawk-Eye goal-line technology." },
      { year: "2018", text: "IFAB approves VAR, which is used at that summer's men's World Cup." },
    ],
    sourceIds: ["premierleague", "espn2018", "ifab"],
  },
  {
    id: "analytics",
    image: "formation-2-3-5",
    title: "Data and analytics",
    icon: "ChartNoAxesCombined",
    summary:
      "Clubs now use data to scout players, measure performance and plan tactics, building on a long history of tactical thinking.",
    changed:
      "Football has always been counted, but detailed data on every shot and pass is recent. Expected goals (xG), introduced by Opta in 2012, gives each chance a value from 0 to 1 based on how often similar shots were scored in the past. This lets analysts judge the quality of chances and not only the result. Betting companies and professional clubs adopted it early, and broadcasters now show it alongside the score.",
    debate:
      "A higher xG total does not mean a team should have won, because xG measures chance quality, not the result. Data can inform decisions, but how far should it replace the judgment of coaches and scouts?",
    milestones: [
      { year: "2012", text: "Opta introduces expected goals (xG)." },
      { year: "2023", text: "Broadcasters at the Women's World Cup use a separate women's xG model." },
    ],
    sourceIds: ["anderson2013", "wilson2008", "opta2023"],
  },
  {
    id: "digital",
    image: "fans-selfies-2015",
    title: "Digital media",
    icon: "Smartphone",
    summary:
      "Online platforms let leagues, clubs and players speak to fans directly, and let fans follow the global game from anywhere.",
    changed:
      "Football's audience is no longer tied to a stadium or a local broadcaster. The Premier League reported in 2022 that its channels recorded 2.1 billion social media interactions a year, and its clubs toured 16 international markets in 2019/20. Leagues now run their own fan events abroad, such as festivals in the United States with its broadcast partner NBC.",
    debate:
      "Global audiences can bring supporters closer to the game, but do they also distance football from the local communities that built its clubs?",
    milestones: [
      { year: "2022", text: "The Premier League reports 2.1 billion social media interactions a year across its platforms." },
    ],
    sourceIds: ["boyle2009", "giulianotti2009", "plglobal2022"],
  },
]
