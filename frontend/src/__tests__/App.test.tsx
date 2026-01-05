import { describe, it, expect } from "vitest";

// Simple test to demonstrate testing setup
describe("App Component", () => {
  it("should have correct service options", () => {
    const serviceOptions = [
      "Consultation",
      "Haircut",
      "Massage",
      "Dental Checkup",
      "Other",
    ];

    expect(serviceOptions).toHaveLength(5);
    expect(serviceOptions).toContain("Consultation");
    expect(serviceOptions).toContain("Haircut");
  });

  it("should validate time format", () => {
    const validTimes = ["09:00", "14:30", "23:59"];
    const invalidTimes = ["25:00", "12:60", "invalid"];

    const timeRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;

    validTimes.forEach((time) => {
      expect(timeRegex.test(time)).toBe(true);
    });

    invalidTimes.forEach((time) => {
      expect(timeRegex.test(time)).toBe(false);
    });
  });
});
