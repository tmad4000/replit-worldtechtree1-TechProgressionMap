import { db } from "./db";
import { technologies, techDependencies } from "@shared/schema";

const initialTechnologies = [
  {
    title: 'Fire',
    description: 'Control and use of fire for cooking, warmth, and protection',
    category: 'materials',
    status: 'historical',
    year: -400000,
    icon: '🔥'
  },
  {
    title: 'Agriculture',
    description: 'Systematic cultivation of plants and domestication of animals',
    category: 'biotech',
    status: 'historical',
    year: -8000,
    icon: '🌾'
  },
  {
    title: 'Writing',
    description: 'System of symbols to represent language and record information',
    category: 'communication',
    status: 'historical',
    year: -3200,
    icon: '📝'
  },
  {
    title: 'Printing Press',
    description: 'Mechanical device for reproducing written text through movable type',
    category: 'communication',
    status: 'historical',
    year: 1440,
    icon: '📰'
  },
  {
    title: 'Steam Engine',
    description: 'Heat engine that converts steam thermal energy into mechanical energy',
    category: 'energy',
    status: 'historical',
    year: 1712,
    icon: '🚂'
  },
  {
    title: 'Computer',
    description: 'Electronic device for processing and storing information',
    category: 'computing',
    status: 'historical',
    year: 1946,
    icon: '💻'
  },
  {
    title: 'Internet',
    description: 'Global network connecting millions of computers worldwide',
    category: 'communication',
    status: 'historical',
    year: 1969,
    icon: '🌐'
  },
  {
    title: 'Lab Grown Meat',
    description: 'Cellular agriculture technique to produce meat from animal cells',
    category: 'biotech',
    status: 'current',
    year: 2023,
    icon: '🧬'
  },
  {
    title: 'Lab Grown Organs',
    description: 'Bioengineered functional human organs from stem cells',
    category: 'medicine',
    status: 'future',
    year: 2035,
    icon: '🫀'
  },
  {
    title: 'Lab Grown Limbs',
    description: 'Complete limb transplantation using bioengineered tissue',
    category: 'medicine',
    status: 'future',
    year: 2045,
    icon: '🦾'
  },
  {
    title: 'Quantum Computing',
    description: 'Computing using quantum-mechanical phenomena like superposition',
    category: 'computing',
    status: 'current',
    year: 2025,
    icon: '⚛️'
  },
  {
    title: 'Mars Colony',
    description: 'Self-sustaining human settlement on Mars',
    category: 'space',
    status: 'future',
    year: 2050,
    icon: '🚀'
  }
];

const dependencies = [
  { parentTitle: 'Agriculture', dependsOnTitle: 'Fire' },
  { parentTitle: 'Writing', dependsOnTitle: 'Agriculture' },
  { parentTitle: 'Printing Press', dependsOnTitle: 'Writing' },
  { parentTitle: 'Steam Engine', dependsOnTitle: 'Fire' },
  { parentTitle: 'Computer', dependsOnTitle: 'Steam Engine' },
  { parentTitle: 'Internet', dependsOnTitle: 'Computer' },
  { parentTitle: 'Lab Grown Meat', dependsOnTitle: 'Computer' },
  { parentTitle: 'Lab Grown Organs', dependsOnTitle: 'Lab Grown Meat' },
  { parentTitle: 'Lab Grown Limbs', dependsOnTitle: 'Lab Grown Organs' },
  { parentTitle: 'Quantum Computing', dependsOnTitle: 'Computer' },
  { parentTitle: 'Mars Colony', dependsOnTitle: 'Quantum Computing' }
];

export async function seedDatabase() {
  console.log('Starting database seeding...');
  
  try {
    // Clear existing data
    await db.delete(techDependencies);
    await db.delete(technologies);
    
    // Insert technologies
    const insertedTechs = await db.insert(technologies)
      .values(initialTechnologies)
      .returning();
    
    console.log(`Inserted ${insertedTechs.length} technologies`);
    
    // Create a map for looking up tech IDs by title
    const techMap = new Map(insertedTechs.map(tech => [tech.title, tech.id]));
    
    // Insert dependencies
    const dependencyInserts = dependencies.map(dep => ({
      techId: techMap.get(dep.parentTitle)!,
      dependsOnId: techMap.get(dep.dependsOnTitle)!
    }));
    
    const insertedDeps = await db.insert(techDependencies)
      .values(dependencyInserts)
      .returning();
    
    console.log(`Inserted ${insertedDeps.length} dependencies`);
    console.log('Database seeding completed successfully!');
    
  } catch (error) {
    console.error('Error seeding database:', error);
    throw error;
  }
}

// Run seeding if this file is executed directly
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

if (process.argv[1] === __filename) {
  seedDatabase()
    .then(() => process.exit(0))
    .catch(() => process.exit(1));
}