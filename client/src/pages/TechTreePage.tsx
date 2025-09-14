import { useState } from 'react';
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { useQuery } from '@tanstack/react-query';
import CategorySidebar from '@/components/CategorySidebar';
import TechTreeCanvas from '@/components/TechTreeCanvas';
import TechDetailModal from '@/components/TechDetailModal';
import TechEditModal from '@/components/TechEditModal';
import TimelineScrubber from '@/components/TimelineScrubber';
import ZoomControls from '@/components/ZoomControls';
import ThemeToggle from '@/components/ThemeToggle';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Brain, Target, Users, Plus, Edit } from 'lucide-react';
import type { TechNodeData } from '@/components/TechNode';
import type { TechnologyWithDependencies } from '@shared/schema';

export default function TechTreePage() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedEra, setSelectedEra] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentYear, setCurrentYear] = useState(2024);
  const [isTimelinePlaying, setIsTimelinePlaying] = useState(false);
  const [selectedTech, setSelectedTech] = useState<TechNodeData | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editMode, setEditMode] = useState<'create' | 'edit'>('create');

  // Fetch technologies for edit modal
  const { data: technologies = [] } = useQuery({
    queryKey: ['/api/technologies'],
  });

  const handleNodeClick = (nodeData: TechNodeData) => {
    setSelectedTech(nodeData);
    setIsDetailModalOpen(true);
  };

  const handleEditTech = (tech?: TechnologyWithDependencies) => {
    if (tech) {
      // Convert TechnologyWithDependencies to TechNodeData for consistency
      setSelectedTech({
        id: tech.id,
        title: tech.title,
        description: tech.description,
        category: tech.category,
        status: tech.status as 'historical' | 'current' | 'future',
        year: tech.year,
        dependencies: tech.dependencies,
        icon: tech.icon
      });
      setEditMode('edit');
    } else {
      setSelectedTech(null);
      setEditMode('create');
    }
    setIsEditModalOpen(true);
  };

  const handleTimelinePlayPause = () => {
    setIsTimelinePlaying(!isTimelinePlaying);
    // todo: implement timeline auto-advance functionality
    console.log('Timeline play/pause toggled');
  };

  const handleZoomIn = () => {
    console.log('Zoom in triggered');
  };

  const handleZoomOut = () => {
    console.log('Zoom out triggered');
  };

  const handleFitView = () => {
    console.log('Fit view triggered');
  };

  const handleResetView = () => {
    console.log('Reset view triggered');
  };

  // todo: remove mock functionality - replace with real stats
  const stats = {
    totalTechs: 247,
    completed: 189,
    inProgress: 23,
    planned: 35
  };

  const sidebarStyle = {
    "--sidebar-width": "20rem",
    "--sidebar-width-icon": "4rem",
  };

  return (
    <div className="h-screen bg-background">
      <SidebarProvider style={sidebarStyle as React.CSSProperties}>
        <div className="flex h-screen w-full">
          <CategorySidebar
            selectedCategories={selectedCategories}
            onCategoryChange={setSelectedCategories}
            selectedEra={selectedEra}
            onEraChange={setSelectedEra}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />
          
          <div className="flex flex-col flex-1">
            {/* Header */}
            <header className="flex items-center justify-between p-4 border-b bg-card/50 backdrop-blur">
              <div className="flex items-center gap-4">
                <SidebarTrigger data-testid="button-sidebar-toggle" />
                <div className="flex items-center gap-3">
                  <Brain className="h-6 w-6 text-primary" />
                  <div>
                    <h1 className="text-xl font-bold">Humanity Tech Tree</h1>
                    <p className="text-sm text-muted-foreground">Global Progress Mission Tracker</p>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                {/* Stats */}
                <div className="hidden md:flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <Target className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium">{stats.totalTechs} Technologies</span>
                  </div>
                  <Badge variant="secondary" className="bg-green-600/20 text-green-300">
                    {stats.completed} Complete
                  </Badge>
                  <Badge variant="secondary" className="bg-orange-600/20 text-orange-300">
                    {stats.inProgress} In Progress
                  </Badge>
                  <Badge variant="secondary" className="bg-purple-600/20 text-purple-300">
                    {stats.planned} Planned
                  </Badge>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEditTech()}
                    data-testid="button-add-tech"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Technology
                  </Button>
                  
                  <ThemeToggle />
                </div>
              </div>
            </header>

            {/* Mission Statement Banner */}
            <div className="bg-primary/10 border-b px-4 py-2">
              <div className="flex items-center gap-2 text-sm">
                <Users className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground">
                  Tracking humanity's technological progress to align our collective mission.
                </span>
                <span className="text-primary font-medium">
                  Double-click nodes to explore details.
                </span>
              </div>
            </div>

            {/* Main Canvas */}
            <main className="flex-1 relative overflow-hidden">
              <TechTreeCanvas
                selectedCategories={selectedCategories}
                selectedEra={selectedEra}
                searchQuery={searchQuery}
                currentYear={currentYear}
                onNodeClick={handleNodeClick}
              />
              
              {/* Overlay Controls */}
              <ZoomControls
                onZoomIn={handleZoomIn}
                onZoomOut={handleZoomOut}
                onFitView={handleFitView}
                onReset={handleResetView}
                zoomLevel={1}
              />
            </main>

            {/* Timeline */}
            <TimelineScrubber
              currentYear={currentYear}
              minYear={-400000}
              maxYear={2050}
              onYearChange={setCurrentYear}
              isPlaying={isTimelinePlaying}
              onPlayPause={handleTimelinePlayPause}
            />
          </div>
        </div>
      </SidebarProvider>

      {/* Tech Detail Modal */}
      <TechDetailModal
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        techData={selectedTech}
      />

      {/* Tech Edit Modal */}
      <TechEditModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        techData={editMode === 'edit' && selectedTech ? 
          technologies.find((t: TechnologyWithDependencies) => t.id === selectedTech.id) : null}
        availableTechs={technologies}
        mode={editMode}
      />
    </div>
  );
}