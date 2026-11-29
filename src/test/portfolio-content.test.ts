import { describe, expect, it } from "vitest";
import { collaborationBrands, education } from "@/lib/portfolio-content";

describe("Verified portfolio facts", () => {
  it("keeps the UNISA Diploma in Law in its final semester, not completed", () => {
    const unisa = education.find((item) => item.institution === "University of South Africa");
    expect(unisa?.qualification).toBe("Diploma in Law");
    expect(unisa?.status).toBe("Final semester");
    expect(unisa?.completed).toBe(false);
  });
  it("lists only the supplied collaboration brands", () => {
    expect(collaborationBrands).toEqual(["Brutal Fruit", "Monkey Shoulder", "AstroPay"]);
  });
});
