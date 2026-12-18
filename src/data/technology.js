// Topics for the "Technology and Modern Football" page.

export const technologyTopics = [
  {
    id: "television",
    title: "Television and broadcasting",
    icon: "Tv",
    summary:
      "Television turned matches into a national and then global shared experience, and later into the game's biggest source of income.",
    milestones: [
      { year: "1964", text: "BBC's Match of the Day starts, with Liverpool v Arsenal." },
      { year: "1992", text: "The Premier League sells its television rights collectively and the money in English football rises sharply." },
    ],
    sourceIds: ["guinness", "boyle2009"],
  },
  {
    id: "officiating",
    title: "Officiating technology",
    icon: "ScanEye",
    summary:
      "Technology now supports referees on the clearest and most disputed decisions.",
    milestones: [
      { year: "2012", text: "IFAB approves goal-line technology." },
      { year: "2013–14", text: "The Premier League introduces Hawk-Eye goal-line technology." },
      { year: "2018", text: "IFAB approves VAR, which is used at that summer's men's World Cup." },
    ],
    sourceIds: ["premierleague", "espn2018"],
  },
  {
    id: "analytics",
    title: "Data and analytics",
    icon: "ChartNoAxesCombined",
    summary:
      "Clubs now use data to scout players, measure performance and plan tactics, building on a long history of tactical thinking.",
    milestones: [
      { year: "Today", text: "Event and tracking data feed measures such as expected goals (xG), which estimate the quality of a chance." },
    ],
    sourceIds: ["anderson2013", "wilson2008"],
  },
  {
    id: "digital",
    title: "Digital media",
    icon: "Smartphone",
    summary:
      "Online platforms let clubs and players speak to fans directly, and let fans follow the global game from anywhere.",
    milestones: [
      { year: "Today", text: "Streaming and social media complement traditional broadcasts and widen global audiences." },
    ],
    sourceIds: ["boyle2009", "giulianotti2009"],
  },
]
