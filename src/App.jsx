import { useState, useEffect, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  ScatterChart, Scatter, PieChart, Pie, Cell, LineChart, Line, Area, AreaChart
} from 'recharts'
import { 
  TrendingUp, TrendingDown, Users, DollarSign, Target, 
  Clock, Award, AlertTriangle, Star, Activity, Loader2
} from 'lucide-react'

// Import data loading utilities
import { loadCSVData, getFallbackData } from '@/utils/dataLoader'

// Import components
import { RosterSimulator } from '@/components/RosterSimulator'
import { Filters } from '@/components/Filters'
import { PlayerCard } from '@/components/PlayerCard'
import { SalaryPerformanceChart } from '@/components/charts/SalaryPerformanceChart'
import { TeamEfficiencyChart } from '@/components/charts/TeamEfficiencyChart'
import { PositionEfficiencyChart } from '@/components/charts/PositionEfficiencyChart'
import { ValueAgeChart } from '@/components/charts/ValueAgeChart'
import { MarketOpportunitiesChart } from '@/components/charts/MarketOpportunitiesChart'
import { PurdueLogo, NBALogo, AcademicBadge } from '@/components/Logos'

import './App.css'

// Sample fallback data in case CSV files aren't available
const fallbackTeamData = {
  totalSalaryCap: 165.2,
  currentPayroll: 158.7,
  payrollChange: 2.1,
  performanceScore: 82.4,
  performanceChange: 5.3,
  valuePlayers: 12,
  capEfficiency: 88.7,
  efficiencyImprovement: 12
}

const fallbackSalaryPerformanceData = [
  { name: 'Giannis Antetokounmpo', salary: 45.6, performance: 95, efficiency: 2.08, position: 'PF' },
  { name: 'Jayson Tatum', salary: 32.6, performance: 88, efficiency: 2.70, position: 'SF' },
  { name: 'Joel Embiid', salary: 47.6, performance: 85, efficiency: 1.79, position: 'C' },
  { name: 'Luka Doncic', salary: 40.1, performance: 92, efficiency: 2.29, position: 'PG' },
  { name: 'Ja Morant', salary: 12.1, performance: 78, efficiency: 6.45, position: 'PG' }
]

function MetricCard({ title, value, change, changeType, icon: Icon, suffix = '', loading = false }) {
  if (loading) {
    return (
      <Card className="metric-card">
        <CardContent className="p-6">
          <div className="flex items-center justify-center h-24">
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="metric-card">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="metric-label">{title}</p>
            <p className="metric-value">{value}{suffix}</p>
            {change && (
              <p className={`metric-change ${changeType}`}>
                {changeType === 'positive' ? '+' : ''}{change}
                {changeType === 'positive' ? ' vs league avg' : ' from last season'}
              </p>
            )}
          </div>
          {Icon && (
            <div className="p-3 bg-primary/10 rounded-full">
              <Icon className="h-6 w-6 text-primary" />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

function GMView({ data, loading }) {
  const teamData = data.teamData || fallbackTeamData
  const salaryPerformanceData = data.financialPlayerData || fallbackSalaryPerformanceData
  const teamEfficiencyData = data.financialTeamData || []
  
  // Filter state
  const [filters, setFilters] = useState({
    positions: [],
    valueThreshold: 0,
    salaryRange: [0, 50]
  })
  
  // Apply filters to the player data
  const filteredPlayers = useMemo(() => {
    if (!salaryPerformanceData || salaryPerformanceData.length === 0) return [];
    
    return salaryPerformanceData.filter(player => {
      const matchesPosition = filters.positions.length === 0 || 
        filters.positions.includes(player.position);
      const matchesValue = (player.ps_per_million || player.efficiency || 0) >= filters.valueThreshold;
      const matchesSalary = player.salary_millions >= filters.salaryRange[0] && 
        player.salary_millions <= filters.salaryRange[1];
        
      return matchesPosition && matchesValue && matchesSalary;
    });
  }, [salaryPerformanceData, filters]);

  return (
    <div className="space-y-6 fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Total Salary Cap"
          value="$165.2M"
          change={teamData.payrollChange}
          changeType="positive"
          icon={DollarSign}
          loading={loading}
        />
        <MetricCard
          title="Performance Score"
          value={teamData.performanceScore}
          change={teamData.performanceChange}
          changeType="positive"
          icon={TrendingUp}
          loading={loading}
        />
        <MetricCard
          title="Value Players"
          value={teamData.valuePlayers}
          change="Top 5 in league"
          changeType="positive"
          icon={Star}
          loading={loading}
        />
        <MetricCard
          title="Cap Efficiency"
          value={teamData.capEfficiency}
          suffix="%"
          change={`+${teamData.efficiencyImprovement}% improvement`}
          changeType="positive"
          icon={Target}
          loading={loading}
        />
      </div>

      {/* Filters Component */}
      <Filters 
        onFilterChange={setFilters} 
        availablePositions={['PG', 'SG', 'SF', 'PF', 'C']}
        loading={loading}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="chart-container">
          <CardHeader>
            <CardTitle>Salary vs Performance Analysis</CardTitle>
            <CardDescription>Player value analysis across the roster</CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex items-center justify-center h-64">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </div>
            ) : (
              <SalaryPerformanceChart 
                data={filteredPlayers} 
                height={300} 
              />
            )}
          </CardContent>
        </Card>

        <Card className="chart-container">
          <CardHeader>
            <CardTitle>Team Payroll Efficiency</CardTitle>
            <CardDescription>Performance per dollar spent by team</CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex items-center justify-center h-64">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </div>
            ) : (
              <TeamEfficiencyChart 
                data={teamEfficiencyData} 
                height={300} 
              />
            )}
          </CardContent>
        </Card>
      </div>

      <Card className="chart-container">
        <CardHeader>
          <CardTitle>Roster Simulator</CardTitle>
          <CardDescription>Simulate roster changes and see impact on team metrics</CardDescription>
        </CardHeader>
        <CardContent>
          <RosterSimulator 
            allPlayers={salaryPerformanceData} 
            currentCap={teamData.totalSalaryCap} 
            currentPayroll={teamData.currentPayroll} 
            loading={loading} 
          />
        </CardContent>
      </Card>
    </div>
  )
}

function CoachView({ data, loading }) {
  // Use useMemo for data to avoid dependency issues in child useMemo hooks
  const operationsPlayerData = useMemo(() => data.operationsPlayerData || [], [data.operationsPlayerData]);
  const positionValueData = useMemo(() => data.operationsPositionData || [], [data.operationsPositionData]);
  
  // Filter state
  const [filters, setFilters] = useState({
    positions: [],
    minutesThreshold: 0,
    efficiencyThreshold: 0
  })
  
  // Apply filters to the player data
  const filteredPlayers = useMemo(() => {
    if (!operationsPlayerData || operationsPlayerData.length === 0) return [];
    
    return operationsPlayerData.filter(player => {
      const matchesPosition = filters.positions.length === 0 || 
        filters.positions.includes(player.position);
      const matchesMinutes = (player.mpg || player.minutes_per_game || 0) >= filters.minutesThreshold;
      const matchesEfficiency = (player.ps_per_million || player.efficiency || 0) >= filters.efficiencyThreshold;
        
      return matchesPosition && matchesMinutes && matchesEfficiency;
    });
  }, [operationsPlayerData, filters]);

  return (
    <div className="space-y-6 fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Team Efficiency"
          value="88.7"
          change="+2.3 vs last month"
          changeType="positive"
          icon={Activity}
          loading={loading}
        />
        <MetricCard
          title="Rotation Players"
          value="9"
          change="Optimal range"
          changeType="positive"
          icon={Users}
          loading={loading}
        />
        <MetricCard
          title="Minutes Load"
          value="34.2"
          change="Within safe range"
          changeType="positive"
          icon={Clock}
          loading={loading}
        />
        <MetricCard
          title="Bench Production"
          value="28.4"
          change="+4.1 vs league avg"
          changeType="positive"
          icon={Award}
          loading={loading}
        />
      </div>

      {/* Filters Component */}
      <Filters 
        onFilterChange={setFilters} 
        availablePositions={['PG', 'SG', 'SF', 'PF', 'C']}
        showMinutesFilter={true}
        loading={loading}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="chart-container">
          <CardHeader>
            <CardTitle>Player Efficiency by Position</CardTitle>
            <CardDescription>Performance ratings across positions</CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex items-center justify-center h-64">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </div>
            ) : (
              <PositionEfficiencyChart 
                data={positionValueData} 
                height={300} 
              />
            )}
          </CardContent>
        </Card>

        <Card className="chart-container">
          <CardHeader>
            <CardTitle>Load Management Status</CardTitle>
            <CardDescription>Player workload and injury risk assessment</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Low Risk</span>
                <Badge className="bg-green-100 text-green-800">6 players</Badge>
              </div>
              <Progress value={60} className="h-2" />
              
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Medium Risk</span>
                <Badge className="bg-yellow-100 text-yellow-800">2 players</Badge>
              </div>
              <Progress value={20} className="h-2" />
              
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">High Risk</span>
                <Badge className="bg-red-100 text-red-800">4 players</Badge>
              </div>
              <Progress value={40} className="h-2" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="chart-container">
        <CardHeader>
          <CardTitle>Player Status Overview</CardTitle>
          <CardDescription>Current rotation and performance status</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {loading ? (
              Array.from({ length: 6 }).map((_, index) => (
                <PlayerCard key={index} player={{}} loading={true} />
              ))
            ) : (
              filteredPlayers.slice(0, 6).map((player, index) => (
                <PlayerCard key={index} player={player} />
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function ScoutView({ data, loading }) {
  // Use useMemo for data to avoid dependency issues in child useMemo hooks
  const futurePillarsData = useMemo(() => data.riskFuturePillars || [], [data.riskFuturePillars]);
  
  // Filter state
  const [filters, setFilters] = useState({
    positions: [],
    ageThreshold: 25,
    valueThreshold: 0
  })
  
  // Apply filters to the player data
  const filteredPlayers = useMemo(() => {
    if (!futurePillarsData || futurePillarsData.length === 0) return [];
    
    return futurePillarsData.filter(player => {
      const matchesPosition = filters.positions.length === 0 || 
        filters.positions.includes(player.position);
      const matchesAge = (player.age || 0) <= filters.ageThreshold;
      const matchesValue = (player.ps_per_million || player.efficiency || 0) >= filters.valueThreshold;
        
      return matchesPosition && matchesAge && matchesValue;
    });
  }, [futurePillarsData, filters]);

  return (
    <div className="space-y-6 fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Value Targets"
          value="23"
          change="Updated weekly"
          changeType="positive"
          icon={Target}
          loading={loading}
        />
        <MetricCard
          title="Young Talent"
          value={futurePillarsData.length || "8"}
          change="High potential (U25)"
          changeType="positive"
          icon={Star}
          loading={loading}
        />
        <MetricCard
          title="Trade Assets"
          value="5"
          change="Market ready"
          changeType="positive"
          icon={TrendingUp}
          loading={loading}
        />
        <MetricCard
          title="Draft Capital"
          value="3"
          change="2024-2026 picks"
          changeType="positive"
          icon={Award}
          loading={loading}
        />
      </div>

      {/* Filters Component */}
      <Filters 
        onFilterChange={setFilters} 
        availablePositions={['PG', 'SG', 'SF', 'PF', 'C']}
        showAgeFilter={true}
        loading={loading}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="chart-container">
          <CardHeader>
            <CardTitle>Value vs Age Analysis</CardTitle>
            <CardDescription>Identifying future stars and value contracts</CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex items-center justify-center h-64">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </div>
            ) : (
              <ValueAgeChart 
                data={filteredPlayers} 
                height={300} 
              />
            )}
          </CardContent>
        </Card>

        <Card className="chart-container">
          <CardHeader>
            <CardTitle>Market Opportunities</CardTitle>
            <CardDescription>Players by value tier and availability</CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex items-center justify-center h-64">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </div>
            ) : (
              <MarketOpportunitiesChart height={300} />
            )}
          </CardContent>
        </Card>
      </div>

      <Card className="chart-container">
        <CardHeader>
          <CardTitle>Target Players</CardTitle>
          <CardDescription>High-value acquisition targets</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {loading ? (
              Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <div className="h-4 bg-gray-200 rounded mb-2 animate-pulse"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2 animate-pulse"></div>
                  </div>
                  <div className="text-right">
                    <div className="h-4 bg-gray-200 rounded mb-1 w-16 animate-pulse"></div>
                    <div className="h-3 bg-gray-200 rounded w-12 animate-pulse"></div>
                  </div>
                </div>
              ))
            ) : (
              filteredPlayers.slice(0, 4).map((player, index) => (
                <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <h3 className="font-semibold">{player.player}</h3>
                      <Badge className="value-indicator excellent">Excellent Value</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {player.team} • {player.position} • {player.age} years
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">${(player.salary_millions || 0).toFixed(1)}M</p>
                    <p className="text-sm text-muted-foreground">{(player.ps_per_million || 0).toFixed(1)} PS/$M</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function App() {
  const [activeView, setActiveView] = useState('gm')
  const [data, setData] = useState({})
  const [loading, setLoading] = useState(true)
  const [dataStatus, setDataStatus] = useState('Loading data from analyst notebooks...')

  useEffect(() => {
    const loadAllData = async () => {
      setLoading(true)
      setDataStatus('Loading financial analyst data...')
      
      try {
        // Load financial player data from CSV
        const financialPlayerData = await loadCSVData('financial_player_data.csv');
        
        // Use fallback data for other datasets for this demo
        const fallbackData = getFallbackData();
        
        setData({
          financialPlayerData,
          financialTeamData: fallbackData.financialTeamData,
          operationsPlayerData: fallbackData.operationsPlayerData,
          operationsTeamData: fallbackData.operationsTeamData,
          operationsPositionData: fallbackData.operationsPositionData,
          riskFuturePillars: fallbackData.riskFuturePillars,
          customerFanEngagement: fallbackData.customerFanEngagement,
          customerMarketSize: fallbackData.customerMarketSize,
          teamData: fallbackTeamData
        });

        setDataStatus('Data loaded successfully!')
        
      } catch (error) {
        console.error('Error loading data:', error)
        setDataStatus('Using sample data (CSV files not found)')
        
        // Use all fallback data if CSV loading fails
        const fallbackData = getFallbackData();
        setData({
          ...fallbackData,
          teamData: fallbackTeamData
        });
      } finally {
        setLoading(false)
      }
    }

    loadAllData()
  }, [])

  return (
    <div className="min-h-screen bg-background">
      {/* Header with Logos */}
      <header className="dashboard-header">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <PurdueLogo width={50} height={50} />
              <div>
                <h1 className="text-3xl font-bold">NBA Analytics Dashboard</h1>
                <p className="text-blue-100 mt-1">The Value Game: Unlocking Performance and Cap Flexibility</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <NBALogo width={40} height={40} />
              <div>
                <Badge variant="secondary" className="bg-white/20 text-white">
                  Team DN8
                </Badge>
                {loading && (
                  <Badge variant="secondary" className="bg-white/20 text-white">
                    <Loader2 className="h-3 w-3 mr-1 animate-spin" />
                    Loading
                  </Badge>
                )}
              </div>
            </div>
          </div>
          {loading && (
            <div className="mt-2">
              <p className="text-blue-100 text-sm">{dataStatus}</p>
            </div>
          )}
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b border-border">
        <div className="container mx-auto px-6 py-4">
          <div className="flex gap-2">
            <Button
              onClick={() => setActiveView('gm')}
              className={`nav-button ${activeView === 'gm' ? 'active' : ''}`}
              variant={activeView === 'gm' ? 'default' : 'ghost'}
              disabled={loading}
            >
              GM View
            </Button>
            <Button
              onClick={() => setActiveView('coach')}
              className={`nav-button ${activeView === 'coach' ? 'active' : ''}`}
              variant={activeView === 'coach' ? 'default' : 'ghost'}
              disabled={loading}
            >
              Coach View
            </Button>
            <Button
              onClick={() => setActiveView('scout')}
              className={`nav-button ${activeView === 'scout' ? 'active' : ''}`}
              variant={activeView === 'scout' ? 'default' : 'ghost'}
              disabled={loading}
            >
              Scout View
            </Button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        {activeView === 'gm' && <GMView data={data} loading={loading} />}
        {activeView === 'coach' && <CoachView data={data} loading={loading} />}
        {activeView === 'scout' && <ScoutView data={data} loading={loading} />}
      </main>

      {/* Footer */}
      <footer className="bg-muted mt-12">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <AcademicBadge width={24} height={24} />
              <p>© 2024 NBA Analytics Dashboard - Team DN8</p>
            </div>
            <div className="flex items-center gap-4">
              <p>MGMT 5900 Final Project</p>
              {!loading && (
                <Badge variant="outline" className="text-xs">
                  {Object.keys(data).length > 0 ? 'Real Data' : 'Sample Data'}
                </Badge>
              )}
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

