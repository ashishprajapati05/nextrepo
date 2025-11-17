import { z } from "zod";

// Analysis schema for leaf disease detection
export const analysisSchema = z.object({
  id: z.string(),
  imageUrl: z.string().url(),
  diseaseName: z.string(),
  confidence: z.number().int().min(0).max(100),
  severity: z.enum(["low", "medium", "high"]),
  affectedArea: z.number().int().min(0).max(100).optional(),
  plantType: z.string().optional(),
  analyzedAt: z.string().datetime(),
});

export const insertAnalysisSchema = analysisSchema.omit({
  id: true,
  analyzedAt: true,
}).extend({
  confidence: z.number().int().min(0).max(100),
  severity: z.enum(["low", "medium", "high"]),
});

export type Analysis = z.infer<typeof analysisSchema>;
export type InsertAnalysis = z.infer<typeof insertAnalysisSchema>;

// Disease information - static data about plant diseases
export interface Disease {
  name: string;
  description: string;
  symptoms: string[];
  affectedPlants: string[];
  treatmentSteps: TreatmentStep[];
  preventionTips: string[];
}

export interface TreatmentStep {
  type: "chemical" | "organic" | "preventive";
  title: string;
  description: string;
  duration?: string;
}

// Mock disease database for MVP
export const DISEASE_DATABASE: Record<string, Disease> = {
  "Tomato Late Blight": {
    name: "Tomato Late Blight",
    description: "A devastating disease caused by the oomycete Phytophthora infestans, affecting tomatoes and potatoes. Can destroy entire crops within days under favorable conditions.",
    symptoms: [
      "Dark brown to black lesions on leaves",
      "White fuzzy growth on leaf undersides in humid conditions",
      "Brown spots on stems and fruit",
      "Rapid spreading during cool, wet weather"
    ],
    affectedPlants: ["Tomato", "Potato", "Eggplant"],
    treatmentSteps: [
      {
        type: "chemical",
        title: "Apply Copper-Based Fungicide",
        description: "Spray copper fungicide every 7-10 days, ensuring thorough coverage of all plant surfaces.",
        duration: "3-4 weeks"
      },
      {
        type: "organic",
        title: "Remove Infected Plant Material",
        description: "Immediately remove and destroy all infected leaves, stems, and fruit. Do not compost.",
        duration: "Ongoing"
      },
      {
        type: "preventive",
        title: "Improve Air Circulation",
        description: "Space plants adequately and prune to increase airflow. Avoid overhead watering.",
        duration: "Ongoing"
      }
    ],
    preventionTips: [
      "Plant resistant varieties when available",
      "Ensure good drainage and air circulation",
      "Water at the base of plants, avoid wetting foliage",
      "Apply preventive fungicide sprays in humid conditions",
      "Rotate crops annually"
    ]
  },
  "Apple Scab": {
    name: "Apple Scab",
    description: "A fungal disease caused by Venturia inaequalis that primarily affects apple trees. Most serious in regions with cool, wet springs.",
    symptoms: [
      "Olive-green to dark brown spots on leaves",
      "Velvety appearance on affected areas",
      "Premature leaf drop",
      "Scabby lesions on fruit"
    ],
    affectedPlants: ["Apple", "Pear", "Crabapple"],
    treatmentSteps: [
      {
        type: "chemical",
        title: "Apply Systemic Fungicide",
        description: "Use myclobutanil or other approved fungicides during the growing season.",
        duration: "2-3 weeks"
      },
      {
        type: "organic",
        title: "Rake and Remove Fallen Leaves",
        description: "Remove all fallen leaves from around trees to reduce overwintering fungal spores.",
        duration: "Fall/Spring"
      },
      {
        type: "preventive",
        title: "Prune for Air Flow",
        description: "Prune trees to open up the canopy and promote faster drying after rain.",
        duration: "Annual"
      }
    ],
    preventionTips: [
      "Choose scab-resistant apple varieties",
      "Prune trees for good air circulation",
      "Remove and destroy infected leaves promptly",
      "Apply preventive fungicide sprays in early spring",
      "Avoid overhead irrigation"
    ]
  },
  "Northern Corn Leaf Blight": {
    name: "Northern Corn Leaf Blight",
    description: "A fungal disease caused by Exserohilum turcicum affecting corn crops. Most severe in humid, moderate temperature conditions.",
    symptoms: [
      "Long, elliptical gray-green lesions on leaves",
      "Lesions turn tan to brown as they mature",
      "Can coalesce to kill entire leaves",
      "Reduced yield and quality"
    ],
    affectedPlants: ["Corn", "Sorghum"],
    treatmentSteps: [
      {
        type: "chemical",
        title: "Foliar Fungicide Application",
        description: "Apply strobilurin or triazole fungicides when disease first appears.",
        duration: "2-3 weeks"
      },
      {
        type: "organic",
        title: "Remove Crop Residue",
        description: "Till under or remove corn residue after harvest to reduce inoculum.",
        duration: "Post-harvest"
      },
      {
        type: "preventive",
        title: "Plant Resistant Hybrids",
        description: "Use corn hybrids with genetic resistance to Northern Corn Leaf Blight.",
        duration: "Ongoing"
      }
    ],
    preventionTips: [
      "Plant resistant corn hybrids",
      "Rotate with non-host crops",
      "Bury or remove crop debris",
      "Scout fields regularly during susceptible growth stages",
      "Apply fungicides preventively in high-risk areas"
    ]
  },
  "Healthy": {
    name: "Healthy",
    description: "No disease detected. The plant appears to be in excellent health with no visible signs of disease or pest damage.",
    symptoms: [
      "Vibrant green coloration",
      "No lesions or spots",
      "Uniform leaf texture",
      "Normal growth pattern"
    ],
    affectedPlants: ["All"],
    treatmentSteps: [],
    preventionTips: [
      "Continue current care practices",
      "Monitor regularly for early disease detection",
      "Maintain proper watering and fertilization",
      "Ensure adequate spacing and air circulation",
      "Practice crop rotation"
    ]
  }
};
