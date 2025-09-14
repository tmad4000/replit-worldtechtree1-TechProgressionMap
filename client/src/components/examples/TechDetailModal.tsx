import { useState } from 'react';
import { Button } from '@/components/ui/button';
import TechDetailModal from '../TechDetailModal';

export default function TechDetailModalExample() {
  const [isOpen, setIsOpen] = useState(false);

  const sampleTechData = {
    id: '1',
    title: 'Lab Grown Organs',
    description: 'Revolutionary bioengineering technique that grows functional human organs from stem cells using 3D bioprinting and scaffold technology. This breakthrough could eliminate organ waiting lists and reduce transplant rejection.',
    category: 'Biotech',
    status: 'future' as const,
    year: 2035,
    dependencies: ['Lab Grown Meat', '3D Bioprinting', 'Stem Cell Technology'],
    icon: '🫀'
  };

  return (
    <div className="p-8 bg-background">
      <Button onClick={() => setIsOpen(true)} data-testid="button-open-modal">
        Open Tech Detail Modal
      </Button>
      
      <TechDetailModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        techData={sampleTechData}
      />
    </div>
  );
}