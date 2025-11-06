# NFL MVP Statistical Analysis Website

A data-driven website making the statistical case for why Lamar Jackson was the MVP over Josh Allen in 2024. Built with Next.js, React, and Recharts for beautiful visualizations.

## Features

- **StatMuse-style Design**: Clean, modern interface focused on data visualization
- **Interactive Charts**: Bar charts, radar charts, and comparison visualizations
- **Statistical Breakdown**: Detailed comparison of key metrics
- **Responsive Design**: Works beautifully on all devices
- **Visual Analytics**: Charts and graphs that tell the story

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Main page
│   └── globals.css         # Global styles
├── components/
│   ├── PlayerHero.tsx      # Hero section with player cards
│   ├── StatCard.tsx        # Individual stat comparison cards
│   ├── KeyMetrics.tsx      # Charts and visualizations
│   └── ComparisonChart.tsx # Bar chart component
├── data/
│   └── playerStats.ts      # Player statistics data
└── package.json
```

## Technologies Used

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Recharts** - Data visualization
- **Lucide React** - Icons

## Customization

You can update player statistics in `data/playerStats.ts` to reflect actual 2024 season data or modify the comparison metrics.

## License

Created for case competition purposes.
