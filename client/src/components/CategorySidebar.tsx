import { useState } from 'react';
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Filter, Calendar, Lightbulb, Cpu, Microscope, Rocket, Zap, Wrench, Globe } from 'lucide-react';

interface CategorySidebarProps {
  selectedCategories: string[];
  onCategoryChange: (categories: string[]) => void;
  selectedEra: string;
  onEraChange: (era: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

const categories = [
  { id: 'medicine', label: 'Medicine', icon: Microscope, count: 45 },
  { id: 'computing', label: 'Computing', icon: Cpu, count: 38 },
  { id: 'energy', label: 'Energy', icon: Zap, count: 22 },
  { id: 'materials', label: 'Materials', icon: Wrench, count: 31 },
  { id: 'space', label: 'Space', icon: Rocket, count: 19 },
  { id: 'communication', label: 'Communication', icon: Globe, count: 28 },
  { id: 'biotech', label: 'Biotechnology', icon: Lightbulb, count: 33 }
];

const eras = [
  { id: 'all', label: 'All Time' },
  { id: 'ancient', label: 'Ancient (< 1000 CE)' },
  { id: 'medieval', label: 'Medieval (1000-1500)' },
  { id: 'industrial', label: 'Industrial (1500-1900)' },
  { id: 'modern', label: 'Modern (1900-2000)' },
  { id: 'digital', label: 'Digital (2000-2020)' },
  { id: 'current', label: 'Current (2020+)' },
  { id: 'future', label: 'Future (2030+)' }
];

export default function CategorySidebar({
  selectedCategories,
  onCategoryChange,
  selectedEra,
  onEraChange,
  searchQuery,
  onSearchChange
}: CategorySidebarProps) {
  const toggleCategory = (categoryId: string) => {
    if (selectedCategories.includes(categoryId)) {
      onCategoryChange(selectedCategories.filter(id => id !== categoryId));
    } else {
      onCategoryChange([...selectedCategories, categoryId]);
    }
  };

  const clearFilters = () => {
    onCategoryChange([]);
    onEraChange('all');
    onSearchChange('');
  };

  return (
    <Sidebar className="w-80">
      <SidebarContent className="p-4">
        <div className="space-y-6">
          {/* Search */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Search Technologies</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name or description..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-10"
                data-testid="input-search"
              />
            </div>
          </div>

          {/* Filters Header */}
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium flex items-center gap-2">
              <Filter className="h-4 w-4" />
              Filters
            </h3>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={clearFilters}
              data-testid="button-clear-filters"
            >
              Clear All
            </Button>
          </div>

          {/* Time Period */}
          <SidebarGroup>
            <SidebarGroupLabel className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Time Period
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {eras.map((era) => (
                  <SidebarMenuItem key={era.id}>
                    <SidebarMenuButton
                      onClick={() => onEraChange(era.id)}
                      className={selectedEra === era.id ? 'bg-sidebar-accent' : ''}
                      data-testid={`button-era-${era.id}`}
                    >
                      {era.label}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>

          {/* Categories */}
          <SidebarGroup>
            <SidebarGroupLabel>Categories</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {categories.map((category) => {
                  const Icon = category.icon;
                  const isSelected = selectedCategories.includes(category.id);
                  
                  return (
                    <SidebarMenuItem key={category.id}>
                      <SidebarMenuButton
                        onClick={() => toggleCategory(category.id)}
                        className={isSelected ? 'bg-sidebar-accent' : ''}
                        data-testid={`button-category-${category.id}`}
                      >
                        <Icon className="h-4 w-4" />
                        <span className="flex-1">{category.label}</span>
                        <Badge variant="secondary" className="text-xs">
                          {category.count}
                        </Badge>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </div>
      </SidebarContent>
    </Sidebar>
  );
}