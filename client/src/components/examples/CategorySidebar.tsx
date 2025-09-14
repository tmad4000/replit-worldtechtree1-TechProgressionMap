import { useState } from 'react';
import CategorySidebar from '../CategorySidebar';

export default function CategorySidebarExample() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['medicine', 'computing']);
  const [selectedEra, setSelectedEra] = useState('current');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="h-screen bg-background">
      <CategorySidebar
        selectedCategories={selectedCategories}
        onCategoryChange={setSelectedCategories}
        selectedEra={selectedEra}
        onEraChange={setSelectedEra}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
    </div>
  );
}