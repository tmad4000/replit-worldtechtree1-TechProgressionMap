import { useState } from 'react';
import { Button } from '@/components/ui/button';
import TechEditModal from '../TechEditModal';
import type { TechnologyWithDependencies } from '@shared/schema';

export default function TechEditModalExample() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);

  const sampleTech: TechnologyWithDependencies = {
    id: '1',
    title: 'Lab Grown Organs',
    description: 'Bioengineered functional human organs from stem cells using 3D bioprinting technology',
    category: 'medicine',
    status: 'future',
    year: 2035,
    icon: '🫀',
    dependencies: ['lab-grown-meat-id'],
    dependents: ['lab-grown-limbs-id'],
    createdAt: new Date(),
    updatedAt: new Date()
  };

  const availableTechs: TechnologyWithDependencies[] = [
    {
      id: 'lab-grown-meat-id',
      title: 'Lab Grown Meat',
      description: 'Cellular agriculture technique',
      category: 'biotech',
      status: 'current',
      year: 2023,
      icon: '🧬',
      dependencies: [],
      dependents: [],
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ];

  return (
    <div className="p-8 bg-background space-y-4">
      <div className="flex gap-4">
        <Button onClick={() => setIsCreateOpen(true)} data-testid="button-open-create">
          Open Create Modal
        </Button>
        <Button onClick={() => setIsEditOpen(true)} data-testid="button-open-edit">
          Open Edit Modal
        </Button>
      </div>
      
      <TechEditModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        availableTechs={availableTechs}
        mode="create"
      />
      
      <TechEditModal
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        techData={sampleTech}
        availableTechs={availableTechs}
        mode="edit"
      />
    </div>
  );
}