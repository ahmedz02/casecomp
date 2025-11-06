export interface MVPSeason {
  year: number;
  player: string;
  team: string;
  rushingYards: number;
  rushingTDs: number;
  totalYards: number;
  passingStats?: {
    yards: number;
    tds: number;
    rating: number;
  };
}

export const recentQBMVPs: MVPSeason[] = [
  {
    year: 2019,
    player: 'Lamar Jackson',
    team: 'BAL',
    rushingYards: 1206,
    rushingTDs: 7,
    totalYards: 1203,
  },
  {
    year: 2020,
    player: 'Aaron Rodgers',
    team: 'GB',
    rushingYards: 149,
    rushingTDs: 3,
    totalYards: 130,
  },
  {
    year: 2021,
    player: 'Aaron Rodgers',
    team: 'GB',
    rushingYards: 101,
    rushingTDs: 3,
    totalYards: 93,
  },
  {
    year: 2022,
    player: 'Patrick Mahomes',
    team: 'KC',
    rushingYards: 358,
    rushingTDs: 4,
    totalYards: 361,
  },
  {
    year: 2023,
    player: 'Lamar Jackson',
    team: 'BAL',
    rushingYards: 821,
    rushingTDs: 5,
    totalYards: 814,
  },
  {
    year: 2024,
    player: 'Josh Allen',
    team: 'BUF',
    rushingYards: 531,
    rushingTDs: 12,
    totalYards: 538,
  },
];

// Historical MVP patterns
export const mvpPatterns = {
  dualThreat: [
    { year: 2019, player: 'Lamar Jackson', note: 'Rushing-focused QB' },
    { year: 2015, player: 'Cam Newton', note: 'Dual-threat QB' },
    { year: 2023, player: 'Lamar Jackson', note: 'Rushing-focused QB' },
    { year: 2024, player: 'Josh Allen', note: 'Dual-threat QB' },
  ],
  efficiency: [
    { year: 2020, player: 'Aaron Rodgers', stat: '121.5 Passer Rating' },
    { year: 2021, player: 'Aaron Rodgers', stat: '111.9 Passer Rating' },
    { year: 2018, player: 'Patrick Mahomes', stat: '113.8 Passer Rating' },
  ],
  teamSuccess: [
    { year: 2019, player: 'Lamar Jackson', record: '13-2', note: 'Best record' },
    { year: 2020, player: 'Aaron Rodgers', record: '13-3', note: 'Best record' },
    { year: 2021, player: 'Aaron Rodgers', record: '13-4', note: 'Best record' },
    { year: 2023, player: 'Lamar Jackson', record: '13-3', note: 'Best record' },
  ],
};

// Lamar's MVP seasons comparison
export const lamarMVPComparison = {
  2019: {
    rushingYards: 1206,
    rushingTDs: 7,
    totalYards: 1203,
    record: '13-2',
    passerRating: 113.3,
    note: 'Won MVP - Historic rushing season',
  },
  2023: {
    rushingYards: 821,
    rushingTDs: 5,
    totalYards: 814,
    record: '13-3',
    passerRating: 102.7,
    note: 'Won MVP - Efficiency + dual-threat',
  },
  2024: {
    rushingYards: 821,
    rushingTDs: 5,
    totalYards: 4499,
    record: '13-3',
    passerRating: 102.7,
    note: 'Should have won - Better efficiency than 2024 winner',
  },
};
