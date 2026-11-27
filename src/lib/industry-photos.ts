import packaging from "@/assets/photo-packaging.jpg";
import chemicals from "@/assets/photo-chemicals.jpg";
import food from "@/assets/photo-food.jpg";
import furniture from "@/assets/photo-furniture.jpg";
import type { industries } from "@/lib/site-content";

export const buildingMaterialsPhoto = "/images/building-materials-stone.webp";

export const industryPhotos = {
  "Packaging Materials": packaging,
  Chemicals: chemicals,
  "Building Materials": buildingMaterialsPhoto,
  "Food & Beverages": food,
  Furniture: furniture,
} satisfies Record<(typeof industries)[number], string>;
