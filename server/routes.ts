import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertTechnologySchema, insertTechDependencySchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Technology routes
  app.get("/api/technologies", async (req, res) => {
    try {
      const technologies = await storage.getAllTechnologies();
      res.json(technologies);
    } catch (error) {
      console.error("Error fetching technologies:", error);
      res.status(500).json({ error: "Failed to fetch technologies" });
    }
  });

  app.get("/api/technologies/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const technology = await storage.getTechnology(id);
      
      if (!technology) {
        return res.status(404).json({ error: "Technology not found" });
      }
      
      res.json(technology);
    } catch (error) {
      console.error("Error fetching technology:", error);
      res.status(500).json({ error: "Failed to fetch technology" });
    }
  });

  app.post("/api/technologies", async (req, res) => {
    try {
      const validatedData = insertTechnologySchema.parse(req.body);
      const technology = await storage.createTechnology(validatedData);
      res.status(201).json(technology);
    } catch (error) {
      console.error("Error creating technology:", error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create technology" });
    }
  });

  app.put("/api/technologies/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const validatedData = insertTechnologySchema.partial().parse(req.body);
      const technology = await storage.updateTechnology(id, validatedData);
      res.json(technology);
    } catch (error) {
      console.error("Error updating technology:", error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to update technology" });
    }
  });

  app.delete("/api/technologies/:id", async (req, res) => {
    try {
      const { id } = req.params;
      await storage.deleteTechnology(id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting technology:", error);
      res.status(500).json({ error: "Failed to delete technology" });
    }
  });

  // Dependency routes
  app.post("/api/technologies/:id/dependencies", async (req, res) => {
    try {
      const { id: techId } = req.params;
      const { dependsOnId } = req.body;
      
      const validatedData = insertTechDependencySchema.parse({ techId, dependsOnId });
      const dependency = await storage.addTechDependency(validatedData);
      res.status(201).json(dependency);
    } catch (error) {
      console.error("Error adding dependency:", error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to add dependency" });
    }
  });

  app.delete("/api/technologies/:id/dependencies/:dependsOnId", async (req, res) => {
    try {
      const { id: techId, dependsOnId } = req.params;
      await storage.removeTechDependency(techId, dependsOnId);
      res.status(204).send();
    } catch (error) {
      console.error("Error removing dependency:", error);
      res.status(500).json({ error: "Failed to remove dependency" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}