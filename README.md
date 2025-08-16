# NBA Analytics Dashboard - Consolidated Version

## Overview
This is the consolidated NBA Analytics Dashboard that combines the best features from multiple versions of your dashboard projects. It provides comprehensive analytics across three key perspectives: General Manager, Coach, and Scout views.

## Features

### 🏀 Three Specialized Views
- **GM View**: Financial metrics, salary cap analysis, and roster sandbox
- **Coach View**: Team efficiency, player management, and load management
- **Scout View**: Talent evaluation, market opportunities, and target players

### 📊 Advanced Analytics
- Interactive charts and visualizations using Recharts
- Real-time metric calculations
- Professional data presentation
- Responsive design for all screen sizes

### 🎯 Key Capabilities
- **Salary vs Performance Analysis**: Scatter plot showing player value
- **Team Payroll Efficiency**: Comparative team analysis
- **Player Efficiency by Position**: Performance ratings
- **Load Management Status**: Injury risk assessment
- **Market Opportunities**: Player value distribution
- **Target Players**: High-value acquisition targets

## Technology Stack
- **React 18** with modern hooks
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **shadcn/ui** for professional UI components
- **Recharts** for data visualization
- **Lucide React** for icons
- **Firebase** (ready for integration)

## Getting Started

### Prerequisites
- Node.js 18+ 
- pnpm (recommended) or npm

### Installation
```bash
# Clone or extract the project
cd nba-dashboard-consolidated

# Install dependencies
pnpm install

# Start development server
pnpm run dev --host

# Build for production
pnpm run build
```

### Development Server
The development server will start at `http://localhost:5173`

## Project Structure
```
nba-dashboard-consolidated/
├── public/
│   └── data/           # CSV data files
├── src/
│   ├── components/
│   │   └── ui/         # shadcn/ui components
│   ├── App.jsx         # Main application
│   ├── App.css         # Styles
│   └── main.jsx        # Entry point
├── package.json
└── README.md
```

## Data Integration

### CSV Data Loading
The dashboard supports loading data from CSV files in the `public/data/` directory:
- `financial_player_data.csv` - Player salary and performance data
- `financial_team_data.csv` - Team efficiency data
- `operations_player_data.csv` - Player operational metrics
- `operations_team_data.csv` - Team operational data

### Data Format Example
```csv
player,position,salary_millions,performance_score,ps_per_million
Giannis Antetokounmpo,PF,45.6,95,2.08
Jayson Tatum,SF,32.6,88,2.70
```

## Views and Features

### GM View
- **Total Salary Cap**: Current team salary cap status
- **Performance Score**: Overall team performance rating
- **Value Players**: Count of high-value players
- **Cap Efficiency**: Salary cap utilization efficiency
- **Salary vs Performance Chart**: Player value analysis
- **Team Payroll Efficiency**: Comparative team analysis
- **Roster Sandbox**: Simulate roster changes

### Coach View  
- **Team Efficiency**: Overall team operational efficiency
- **Rotation Players**: Number of players in rotation
- **Minutes Load**: Average minutes per game
- **Bench Production**: Bench player contribution
- **Player Efficiency by Position**: Performance by position
- **Load Management Status**: Player workload and risk
- **Player Status Overview**: Individual player cards

### Scout View
- **Value Targets**: Number of identified value targets
- **Young Talent**: Count of high-potential young players
- **Trade Assets**: Available trade assets
- **Draft Capital**: Available draft picks
- **Value vs Age Analysis**: Future star identification
- **Market Opportunities**: Player value distribution
- **Target Players**: High-value acquisition list

## Customization

### Adding New Data
1. Create CSV files in `public/data/` directory
2. Update the data loading functions in `App.jsx`
3. Modify the view components to display new data

### Styling
- Modify `App.css` for custom styles
- Use Tailwind classes for rapid styling
- Customize shadcn/ui components as needed

### Adding New Views
1. Create new view functions in `App.jsx`
2. Add navigation buttons
3. Implement view switching logic

## Advanced Features (Roadmap)

### Firebase Integration
The dashboard is prepared for Firebase integration to add:
- Real-time roster management
- Player add/remove functionality
- Roster save/load capabilities
- Live data synchronization

### Enhanced Roster Sandbox
Future versions will include:
- Interactive player selection
- Real-time impact calculation
- Roster optimization suggestions
- Trade scenario analysis

## Deployment

### Development
```bash
pnpm run dev --host
```

### Production Build
```bash
pnpm run build
pnpm run preview
```

### Hosting
The built files in `dist/` can be deployed to any static hosting service:
- Vercel
- Netlify  
- Firebase Hosting
- GitHub Pages

## Browser Support
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing
1. Follow the existing code structure
2. Use TypeScript for new features (optional)
3. Maintain responsive design principles
4. Add appropriate error handling
5. Update documentation for new features

## License
This project is for internal use and analysis purposes.

## Support
For questions or issues, refer to the analysis documentation in the project repository.

---

**Built with ❤️ for NBA Analytics**

