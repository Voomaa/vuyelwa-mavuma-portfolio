import { describe, expect, it } from "vitest";
import { collaborationBrands, education } from "@/lib/portfolio-content";

describe("Verified portfolio facts", () => {
  it("keeps the UNISA Degree in law as studying, not completed", () => {
    const unisa = education.find((item) => item.institution === "University of South Africa");
    expect(unisa?.qualification).toBe("Degree in law");
    expect(unisa?.status).toBe("studying");
    expect(unisa?.completed).toBe(false);
  });
  it("lists only the supplied collaboration brands", () => {
    expect(collaborationBrands).toEqual(["Brutal Fruit", "Monkey Shoulder", "Ice Tropez", "Shield Deodorant"]);
  });
  it("lists the SheCodes Junior Web Developer diploma", () => {
    const shecodes = education.find((item) => item.institution === "SheCodes");
    expect(shecodes?.qualification).toBe("Junior Web Developer");
    expect(shecodes?.status).toBe("Diploma");
  });
  it("lists CityVarsity Film and Television Techniques as a diploma", () => {
    const cityvarsity = education.find((item) => item.institution === "CityVarsity");
    expect(cityvarsity?.qualification).toBe("Film and Television Techniques");
    expect(cityvarsity?.status).toBe("Diploma");
  });
});
