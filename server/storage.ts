import { 
  type User, 
  type InsertUser,
  type Technology,
  type InsertTechnology,
  type TechnologyWithDependencies,
  type TechDependency,
  type InsertTechDependency,
  users,
  technologies,
  techDependencies
} from "@shared/schema";
import { db } from "./db";
import { eq, sql } from "drizzle-orm";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Technology methods
  getAllTechnologies(): Promise<TechnologyWithDependencies[]>;
  getTechnology(id: string): Promise<TechnologyWithDependencies | undefined>;
  createTechnology(technology: InsertTechnology): Promise<Technology>;
  updateTechnology(id: string, technology: Partial<InsertTechnology>): Promise<Technology>;
  deleteTechnology(id: string): Promise<void>;
  
  // Dependency methods
  addTechDependency(dependency: InsertTechDependency): Promise<TechDependency>;
  removeTechDependency(techId: string, dependsOnId: string): Promise<void>;
  getTechDependencies(techId: string): Promise<string[]>;
}

export class DatabaseStorage implements IStorage {
  // User methods
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  // Technology methods
  async getAllTechnologies(): Promise<TechnologyWithDependencies[]> {
    const allTechs = await db.select().from(technologies);
    
    // Get all dependencies for all technologies at once
    const allDeps = await db.select().from(techDependencies);
    
    return allTechs.map(tech => {
      const dependencies = allDeps
        .filter(dep => dep.techId === tech.id)
        .map(dep => dep.dependsOnId);
      
      const dependents = allDeps
        .filter(dep => dep.dependsOnId === tech.id)
        .map(dep => dep.techId);
      
      return {
        ...tech,
        dependencies,
        dependents
      };
    });
  }

  async getTechnology(id: string): Promise<TechnologyWithDependencies | undefined> {
    const [tech] = await db.select().from(technologies).where(eq(technologies.id, id));
    if (!tech) return undefined;

    const dependencies = await this.getTechDependencies(id);
    const dependents = await db
      .select({ techId: techDependencies.techId })
      .from(techDependencies)
      .where(eq(techDependencies.dependsOnId, id))
      .then(rows => rows.map(row => row.techId));

    return {
      ...tech,
      dependencies,
      dependents
    };
  }

  async createTechnology(technology: InsertTechnology): Promise<Technology> {
    const [tech] = await db
      .insert(technologies)
      .values(technology)
      .returning();
    return tech;
  }

  async updateTechnology(id: string, technology: Partial<InsertTechnology>): Promise<Technology> {
    const [tech] = await db
      .update(technologies)
      .set({ ...technology, updatedAt: sql`now()` })
      .where(eq(technologies.id, id))
      .returning();
    return tech;
  }

  async deleteTechnology(id: string): Promise<void> {
    await db.delete(technologies).where(eq(technologies.id, id));
  }

  // Dependency methods
  async addTechDependency(dependency: InsertTechDependency): Promise<TechDependency> {
    const [dep] = await db
      .insert(techDependencies)
      .values(dependency)
      .returning();
    return dep;
  }

  async removeTechDependency(techId: string, dependsOnId: string): Promise<void> {
    await db
      .delete(techDependencies)
      .where(
        sql`${techDependencies.techId} = ${techId} AND ${techDependencies.dependsOnId} = ${dependsOnId}`
      );
  }

  async getTechDependencies(techId: string): Promise<string[]> {
    const deps = await db
      .select({ dependsOnId: techDependencies.dependsOnId })
      .from(techDependencies)
      .where(eq(techDependencies.techId, techId));
    
    return deps.map(dep => dep.dependsOnId);
  }
}

export const storage = new DatabaseStorage();
