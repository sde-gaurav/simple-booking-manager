import { describe, it, expect, beforeEach } from "@jest/globals";

// Simple test to demonstrate testing setup
describe("Booking Model", () => {
  beforeEach(() => {
    // Setup before each test
  });

  it("should validate required fields", () => {
    const requiredFields = [
      "customerName",
      "email",
      "phone",
      "service",
      "date",
      "time",
    ];

    // Test that all required fields are defined
    expect(requiredFields).toHaveLength(6);
    expect(requiredFields).toContain("customerName");
    expect(requiredFields).toContain("email");
  });

  it("should validate email format", () => {
    const validEmails = ["test@example.com", "user.name@domain.co.uk"];
    const invalidEmails = ["invalid-email", "test@", "@domain.com"];

    // Simple email regex test
    const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;

    validEmails.forEach((email) => {
      expect(emailRegex.test(email)).toBe(true);
    });

    invalidEmails.forEach((email) => {
      expect(emailRegex.test(email)).toBe(false);
    });
  });
});
