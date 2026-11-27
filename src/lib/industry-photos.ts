import packaging from "@/assets/photo-packaging.jpg";
import chemicals from "@/assets/photo-chemicals.jpg";
import food from "@/assets/photo-food.jpg";
import furniture from "@/assets/photo-furniture.jpg";
import { buildingMaterialsImage, type industries } from "@/lib/site-content";

export const industryPhotos = {
  "Packaging Materials": packaging,
  Chemicals: chemicals,
  "Building Materials": buildingMaterialsImage,
  "Food & Beverages": food,
  Furniture: furniture,
} satisfies Record<(typeof industries)[number], string>;
