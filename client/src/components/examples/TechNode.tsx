import TechNode from '../TechNode';

export default function TechNodeExample() {
  const sampleTechData = {
    id: '1',
    title: 'Lab Grown Meat',
    description: 'Cellular agriculture technique to produce meat from animal cells without raising and slaughtering animals',
    category: 'Biotech',
    status: 'current' as const,
    year: 2023,
    dependencies: ['cell-culture', 'bioreactors'],
    icon: '🧬'
  };

  return (
    <div className="p-8 bg-background">
      <TechNode data={sampleTechData} />
    </div>
  );
}