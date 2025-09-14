import { useState } from 'react';
import TechTreeCanvas from '../TechTreeCanvas';
import type { TechNodeData } from '../TechNode';

export default function TechTreeCanvasExample() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedEra, setSelectedEra] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentYear, setCurrentYear] = useState(2024);

  const handleNodeClick = (nodeData: TechNodeData) => {
    console.log('Node clicked:', nodeData.title);
  };

  return (
    <div className="h-screen bg-background">
      <TechTreeCanvas
        selectedCategories={selectedCategories}
        selectedEra={selectedEra}
        searchQuery={searchQuery}
        currentYear={currentYear}
        onNodeClick={handleNodeClick}
      />
    </div>
  );
}