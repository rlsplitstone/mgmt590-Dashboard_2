import { useState, useEffect } from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search, X } from 'lucide-react';

/**
 * Data Filters Component
 * Provides filtering controls for all dashboard views
 */
export function Filters({ 
  onFilterChange,
  teams = [],
  positions = ['PG', 'SG', 'SF', 'PF', 'C']
}) {
  const [filters, setFilters] = useState({
    team: 'all',
    position: 'all',
    ageRange: [18, 40],
    salaryRange: [0, 50],
    searchQuery: '',
    sortBy: 'ps_per_million',
    sortDirection: 'desc'
  });
  
  // Apply filters when they change
  useEffect(() => {
    onFilterChange?.(filters);
  }, [filters, onFilterChange]);
  
  // Handle filter changes
  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value
    }));
  };
  
  // Reset all filters
  const resetFilters = () => {
    setFilters({
      team: 'all',
      position: 'all',
      ageRange: [18, 40],
      salaryRange: [0, 50],
      searchQuery: '',
      sortBy: 'ps_per_million',
      sortDirection: 'desc'
    });
  };
  
  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center justify-between">
          <span>Filters</span>
          <Button variant="ghost" size="sm" onClick={resetFilters}>
            <X className="h-4 w-4 mr-1" />
            Reset
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Team Filter */}
          <div className="space-y-2">
            <Label htmlFor="team-filter">Team</Label>
            <Select
              value={filters.team}
              onValueChange={(value) => handleFilterChange('team', value)}
            >
              <SelectTrigger id="team-filter">
                <SelectValue placeholder="All Teams" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Teams</SelectItem>
                {teams.map((team) => (
                  <SelectItem key={team} value={team}>
                    {team}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          {/* Position Filter */}
          <div className="space-y-2">
            <Label htmlFor="position-filter">Position</Label>
            <Select
              value={filters.position}
              onValueChange={(value) => handleFilterChange('position', value)}
            >
              <SelectTrigger id="position-filter">
                <SelectValue placeholder="All Positions" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Positions</SelectItem>
                {positions.map((position) => (
                  <SelectItem key={position} value={position}>
                    {position}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          {/* Sort By Filter */}
          <div className="space-y-2">
            <Label htmlFor="sort-by-filter">Sort By</Label>
            <Select
              value={filters.sortBy}
              onValueChange={(value) => handleFilterChange('sortBy', value)}
            >
              <SelectTrigger id="sort-by-filter">
                <SelectValue placeholder="Sort By" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ps_per_million">PS/$M</SelectItem>
                <SelectItem value="performance_score">Performance</SelectItem>
                <SelectItem value="salary_millions">Salary</SelectItem>
                <SelectItem value="age">Age</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          {/* Search Filter */}
          <div className="space-y-2">
            <Label htmlFor="search-filter">Search</Label>
            <div className="relative">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                id="search-filter"
                placeholder="Player name..."
                className="pl-8"
                value={filters.searchQuery}
                onChange={(e) => handleFilterChange('searchQuery', e.target.value)}
              />
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
          {/* Age Range Slider */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label>Age Range</Label>
              <span className="text-sm">
                {filters.ageRange[0]} - {filters.ageRange[1]} years
              </span>
            </div>
            <Slider
              value={filters.ageRange}
              min={18}
              max={45}
              step={1}
              onValueChange={(value) => handleFilterChange('ageRange', value)}
            />
          </div>
          
          {/* Salary Range Slider */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label>Salary Range</Label>
              <span className="text-sm">
                ${filters.salaryRange[0]}M - ${filters.salaryRange[1]}M
              </span>
            </div>
            <Slider
              value={filters.salaryRange}
              min={0}
              max={60}
              step={1}
              onValueChange={(value) => handleFilterChange('salaryRange', value)}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
