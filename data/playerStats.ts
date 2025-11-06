export interface PlayerStats {
  name: string;
  team: string;
  position: string;
  passingYards: number;
  passingTDs: number;
  interceptions: number;
  completionPercentage: number;
  passerRating: number;
  rushingYards: number;
  rushingTDs: number;
  totalTDs: number;
  totalYards: number;
  turnovers: number;
  wins: number;
  losses: number;
  record: string;
  qbr: number; // Total QBR
  pffGrade: number; // PFF Grade
  bigPlays: number; // Plays of 20+ yards
  gameWinningDrives: number;
  fourthQuarterComebacks: number;
}

export const lamarJackson: PlayerStats = {
  name: "Lamar Jackson",
  team: "Baltimore Ravens",
  position: "QB",
  passingYards: 4172,
  passingTDs: 41,
  interceptions: 4,
  completionPercentage: 66.7,
  passerRating: 119.6,
  rushingYards: 821, // Need to verify this
  rushingTDs: 5, // Need to verify this
  totalTDs: 46, // 41 passing + 5 rushing (assuming)
  totalYards: 4993, // 4172 passing + 821 rushing (assuming)
  turnovers: 7, // 4 INTs + 3 fumbles (estimated)
  wins: 13,
  losses: 3,
  record: "13-3",
  qbr: 64.7, // Keeping same unless updated
  pffGrade: 90.2, // Keeping same unless updated
  bigPlays: 68,
  gameWinningDrives: 3,
  fourthQuarterComebacks: 2,
};

export const joshAllen: PlayerStats = {
  name: "Josh Allen",
  team: "Buffalo Bills",
  position: "QB",
  passingYards: 3731,
  passingTDs: 28,
  interceptions: 6,
  completionPercentage: 63.6,
  passerRating: 101.4,
  rushingYards: 531,
  rushingTDs: 12,
  totalTDs: 40, // 28 passing + 12 rushing
  totalYards: 4262, // 3731 passing + 531 rushing
  turnovers: 8, // 6 INTs + 2 fumbles (estimated)
  wins: 11,
  losses: 5,
  record: "11-5",
  qbr: 63.5, // Keeping same unless updated
  pffGrade: 85.8, // Keeping same unless updated
  bigPlays: 72,
  gameWinningDrives: 4,
  fourthQuarterComebacks: 3,
};

// Comparison categories
export const statCategories = [
  {
    title: "Efficiency",
    stats: [
      { label: "Passer Rating", lamar: lamarJackson.passerRating, josh: joshAllen.passerRating, higherIsBetter: true },
      { label: "Completion %", lamar: lamarJackson.completionPercentage, josh: joshAllen.completionPercentage, higherIsBetter: true },
      { label: "QBR", lamar: lamarJackson.qbr, josh: joshAllen.qbr, higherIsBetter: true },
      { label: "PFF Grade", lamar: lamarJackson.pffGrade, josh: joshAllen.pffGrade, higherIsBetter: true },
    ]
  },
  {
    title: "Ball Security",
    stats: [
      { label: "Interceptions", lamar: lamarJackson.interceptions, josh: joshAllen.interceptions, higherIsBetter: false },
      { label: "Turnovers", lamar: lamarJackson.turnovers, josh: joshAllen.turnovers, higherIsBetter: false },
    ]
  },
  {
    title: "Team Success",
    stats: [
      { label: "Wins", lamar: lamarJackson.wins, josh: joshAllen.wins, higherIsBetter: true },
      { label: "Win %", lamar: (lamarJackson.wins / (lamarJackson.wins + lamarJackson.losses) * 100).toFixed(1), josh: (joshAllen.wins / (joshAllen.wins + joshAllen.losses) * 100).toFixed(1), higherIsBetter: true },
    ]
  },
];
