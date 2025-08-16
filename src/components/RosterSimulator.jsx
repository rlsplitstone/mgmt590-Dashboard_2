import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DollarSign, TrendingUp, AlertTriangle, Users } from 'lucide-react';

const positionColors = {
  PG: 'bg-blue-100 text-blue-800',
  SG: 'bg-green-100 text-green-800',
  SF: 'bg-purple-100 text-purple-800',
  PF: 'bg-orange-100 text-orange-800',
  C: 'bg-red-100 text-red-800'
};

/**
 * NBA Roster Simulator Component
 * Allows users to build and manage an NBA roster with real-time financial and performance calculations
 */
export function RosterSimulator({ players = [], loading = false }) {
  const [roster, setRoster] = useState([]);
  const [showPlayerSelector, setShowPlayerSelector] = useState(false);
  
  // Calculate roster metrics
  const totalSalary = roster.reduce((sum, player) => sum + (player.salary_millions || 0), 0);
  const totalPerformance = roster.reduce((sum, player) => sum + (player.performance_score || 0), 0);
  const efficiency = totalSalary > 0 ? (totalPerformance / totalSalary).toFixed(2) : 0;
  const salaryCap = 125.6; // NBA salary cap for 2024-25 season in millions
  const capSpace = salaryCap - totalSalary;
  const isOverCap = capSpace < 0;
  
  // Count players by position for balance analysis
  const positionCounts = roster.reduce((counts, player) => {
    counts[player.position] = (counts[player.position] || 0) + 1;
    return counts;
  }, {});
  
  // Filter available players (not in roster)
  const availablePlayers = players.filter(player => 
    !roster.some(rosterPlayer => rosterPlayer.player === player.player)
  );
  
  // Add player to roster
  const addPlayer = (player) => {
    if (roster.length >= 15) {
      alert("Roster is full (15 players maximum)");
      return;
    }
    setRoster([...roster, player]);
    setShowPlayerSelector(false);
  };
  
  // Remove player from roster
  const removePlayer = (playerToRemove) => {
    setRoster(roster.filter(p => p.player !== playerToRemove.player));
  };
  
  // Clear roster
  const clearRoster = () => {
    setRoster([]);
  };
  
  // Save roster (would connect to Firebase in production)
  const saveRoster = () => {
    localStorage.setItem('savedRoster', JSON.stringify(roster));
    alert("Roster saved successfully!");
  };
  
  // Load roster (would connect to Firebase in production)
  const loadRoster = () => {
    const savedRoster = localStorage.getItem('savedRoster');
    if (savedRoster) {
      setRoster(JSON.parse(savedRoster));
    } else {
      alert("No saved roster found");
    }
  };
  
  return (
    <Card className="shadow-md">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-xl font-bold">Roster Sandbox</CardTitle>
        <div className="flex gap-2">
          <Badge variant={roster.length === 15 ? "default" : "outline"}>
            {roster.length}/15 Players
          </Badge>
          <Badge variant={isOverCap ? "destructive" : "success"}>
            {isOverCap ? 'Over Cap' : 'Under Cap'}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Roster Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-muted/30 p-4 rounded-lg flex items-center space-x-4">
            <div className="p-2 bg-primary/10 rounded-full">
              <DollarSign className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Team Salary</p>
              <p className="text-2xl font-bold">${totalSalary.toFixed(1)}M</p>
              <p className={`text-xs ${isOverCap ? 'text-red-500' : 'text-green-500'}`}>
                {isOverCap ? `$${Math.abs(capSpace).toFixed(1)}M over cap` : `$${capSpace.toFixed(1)}M under cap`}
              </p>
            </div>
          </div>
          
          <div className="bg-muted/30 p-4 rounded-lg flex items-center space-x-4">
            <div className="p-2 bg-primary/10 rounded-full">
              <TrendingUp className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Performance</p>
              <p className="text-2xl font-bold">{totalPerformance.toFixed(1)}</p>
              <p className="text-xs text-muted-foreground">Team Total</p>
            </div>
          </div>
          
          <div className="bg-muted/30 p-4 rounded-lg flex items-center space-x-4">
            <div className="p-2 bg-primary/10 rounded-full">
              <AlertTriangle className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Efficiency</p>
              <p className="text-2xl font-bold">{efficiency}</p>
              <p className="text-xs text-muted-foreground">PS/$M</p>
            </div>
          </div>
          
          <div className="bg-muted/30 p-4 rounded-lg flex items-center space-x-4">
            <div className="p-2 bg-primary/10 rounded-full">
              <Users className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Position Balance</p>
              <div className="flex gap-1 mt-1">
                {['PG', 'SG', 'SF', 'PF', 'C'].map(pos => (
                  <Badge key={pos} variant="outline" className={positionCounts[pos] ? positionColors[pos] : ''}>
                    {pos}: {positionCounts[pos] || 0}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        {/* Roster Management */}
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => setShowPlayerSelector(!showPlayerSelector)}>
            {showPlayerSelector ? 'Hide Players' : 'Add Player'}
          </Button>
          <Button variant="outline" onClick={clearRoster}>Clear Roster</Button>
          <Button variant="outline" onClick={saveRoster}>Save Roster</Button>
          <Button variant="outline" onClick={loadRoster}>Load Roster</Button>
        </div>
        
        {/* Player Selector */}
        {showPlayerSelector && (
          <Card className="border border-border">
            <CardHeader className="py-2">
              <CardTitle className="text-base">Available Players ({availablePlayers.length})</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="max-h-[300px] overflow-y-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Player</TableHead>
                      <TableHead>Pos</TableHead>
                      <TableHead>Salary</TableHead>
                      <TableHead>PS</TableHead>
                      <TableHead>PS/$M</TableHead>
                      <TableHead></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {availablePlayers.map(player => (
                      <TableRow key={player.player}>
                        <TableCell className="font-medium">{player.player}</TableCell>
                        <TableCell>
                          <Badge className={positionColors[player.position]}>
                            {player.position}
                          </Badge>
                        </TableCell>
                        <TableCell>${player.salary_millions?.toFixed(1)}M</TableCell>
                        <TableCell>{player.performance_score?.toFixed(1)}</TableCell>
                        <TableCell>{player.ps_per_million?.toFixed(2)}</TableCell>
                        <TableCell>
                          <Button size="sm" onClick={() => addPlayer(player)}>Add</Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        )}
        
        {/* Current Roster */}
        {roster.length > 0 ? (
          <div>
            <h3 className="font-semibold mb-2">Current Roster</h3>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Player</TableHead>
                  <TableHead>Pos</TableHead>
                  <TableHead>Salary</TableHead>
                  <TableHead>PS</TableHead>
                  <TableHead>PS/$M</TableHead>
                  <TableHead></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {roster.map(player => (
                  <TableRow key={player.player}>
                    <TableCell className="font-medium">{player.player}</TableCell>
                    <TableCell>
                      <Badge className={positionColors[player.position]}>
                        {player.position}
                      </Badge>
                    </TableCell>
                    <TableCell>${player.salary_millions?.toFixed(1)}M</TableCell>
                    <TableCell>{player.performance_score?.toFixed(1)}</TableCell>
                    <TableCell>{player.ps_per_million?.toFixed(2)}</TableCell>
                    <TableCell>
                      <Button variant="outline" size="sm" onClick={() => removePlayer(player)}>Remove</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        ) : (
          <div className="text-center py-10 border border-dashed rounded-lg">
            <p className="text-muted-foreground">Your roster is empty. Add players to get started.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
