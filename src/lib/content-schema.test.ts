import { describe, expect, it } from "vitest";
import { projectSchema, reorderItems } from "./content-schema";

describe("Live content rules", () => {
  it("reorders projects up without dropping any project", () => {
    expect(reorderItems(["residential", "commercial", "kitchen"], 1, -1)).toEqual(["commercial", "residential", "kitchen"]);
  });
  it("rejects an unsafe uploaded project image URL", () => {
    const project={id:"office",title:"Office",category:"Commercial",material:"Wood",image:"javascript:alert(1)",alt:"Commercial office in Ahmedabad",size:"regular",story:"Office",highlights:[],palette:[]};
    expect(projectSchema.safeParse(project).success).toBe(false);
    expect(projectSchema.safeParse({...project,image:"storage://uploads/office.webp"}).success).toBe(true);
    expect(projectSchema.safeParse({...project,image:"/__l5e/assets-v1/abc-123/office.webp"}).success).toBe(true);
  });
});