import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import multer from "multer";
import { detectDisease } from "./ml-detector";
import { insertAnalysisSchema } from "@shared/schema";

// Configure multer for memory storage
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed"));
    }
  },
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Error handling middleware for multer
  const handleMulterError = (err: any, req: any, res: any, next: any) => {
    if (err instanceof multer.MulterError) {
      if (err.code === "LIMIT_FILE_SIZE") {
        return res.status(400).json({ error: "File size exceeds 10MB limit" });
      }
      return res.status(400).json({ error: `Upload error: ${err.message}` });
    } else if (err) {
      return res.status(400).json({ error: err.message || "Invalid file upload" });
    }
    next();
  };

  // POST /api/analyze - Upload and analyze leaf image
  app.post("/api/analyze", upload.single("image"), handleMulterError, async (req, res) => {
    try {
      // Validate file presence
      if (!req.file) {
        return res.status(400).json({ error: "No image file uploaded. Please select an image file." });
      }

      // Validate file type (additional check)
      if (!req.file.mimetype.startsWith("image/")) {
        return res.status(400).json({ error: "Only image files are allowed (JPG, PNG, WebP, etc.)" });
      }

      // Detect disease using ML model
      const detection = await detectDisease(req.file.buffer, req.file.originalname);

      // Convert image to base64 data URL for storage
      const imageUrl = `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;

      // Prepare analysis data
      const analysisData = {
        imageUrl,
        diseaseName: detection.diseaseName,
        confidence: detection.confidence,
        severity: detection.severity,
        affectedArea: detection.affectedArea,
        plantType: detection.plantType,
      };

      // Validate with Zod schema
      const parseResult = insertAnalysisSchema.safeParse(analysisData);
      
      if (!parseResult.success) {
        console.error("Validation error:", parseResult.error);
        return res.status(400).json({ 
          error: "Invalid analysis data", 
          details: parseResult.error.issues.map(i => i.message).join(", ")
        });
      }

      // Store analysis
      const analysis = await storage.createAnalysis(parseResult.data);

      res.json(analysis);
    } catch (error: any) {
      console.error("Analysis error:", error);
      
      // Check if it's a Zod validation error
      if (error.name === "ZodError") {
        return res.status(400).json({ 
          error: "Invalid data format", 
          details: error.issues?.map((i: any) => i.message).join(", ") || error.message
        });
      }
      
      // Server error
      res.status(500).json({ 
        error: "An unexpected error occurred while analyzing your image. Please try again.", 
        details: error.message 
      });
    }
  });

  // GET /api/analyses/:id - Get specific analysis
  app.get("/api/analyses/:id", async (req, res) => {
    try {
      const analysis = await storage.getAnalysis(req.params.id);
      
      if (!analysis) {
        return res.status(404).json({ error: "Analysis not found" });
      }

      res.json(analysis);
    } catch (error: any) {
      console.error("Get analysis error:", error);
      res.status(500).json({ 
        error: "Failed to retrieve analysis", 
        details: error.message 
      });
    }
  });

  // GET /api/analyses - Get all analyses
  app.get("/api/analyses", async (req, res) => {
    try {
      const analyses = await storage.getAllAnalyses();
      res.json(analyses);
    } catch (error: any) {
      console.error("Get analyses error:", error);
      res.status(500).json({ 
        error: "Failed to retrieve analyses", 
        details: error.message 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
