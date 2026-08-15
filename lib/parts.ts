import { PartId } from "@/types";

export const VALID_PARTS: PartId[] = ["partA", "partB", "partC"];

export function isValidPart(part: string): part is PartId {
  return VALID_PARTS.includes(part as PartId);
}

export function getPartLabel(part: PartId): string {
  switch (part) {
    case "partA": return "Part A: Foundation";
    case "partB": return "Part B: Professional";
    case "partC": return "Part C: Advanced";
    default: return "Unknown Part";
  }
}

export function getPartDifficulty(part: PartId): string {
  switch (part) {
    case "partA": return "easy";
    case "partB": return "intermediate";
    case "partC": return "advanced";
    default: return "unknown";
  }
}
