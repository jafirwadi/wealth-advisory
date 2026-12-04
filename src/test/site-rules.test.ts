import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { articles, filterArticles } from "@/content/articles";
import {
  bookingDetailsSchema,
  contactSchema,
  isSelectableDate,
  newsletterSchema,
  validate,
} from "@/lib/forms";
import { routeTree } from "@/routeTree.gen";

describe("site routes", () => {
  it.each([
    "/approach",
    "/services",
    "/services/investment-management",
    "/services/financial-planning",
    "/services/retirement-estate",
    "/services/tax-efficient-strategies",
    "/insights",
    "/insights/what-volatility-asks-of-a-long-term-investor",
    "/case-studies",
    "/resources",
    "/about",
    "/contact",
    "/book",
    "/privacy",
    "/terms",
    "/disclosures",
    "/accessibility",
  ])("matches a page for %s", (path) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes(path).at(-1)?.routeId).not.toBe(rootRouteId);
  });
});

describe("preferred booking date", () => {
  const today = new Date(2026, 11, 4); // Friday

  it("accepts a future weekday", () => {
    expect(isSelectableDate(new Date(2026, 11, 7), today)).toBe(true); // Monday
  });

  it("rejects weekends", () => {
    expect(isSelectableDate(new Date(2026, 11, 5), today)).toBe(false); // Saturday
    expect(isSelectableDate(new Date(2026, 11, 6), today)).toBe(false); // Sunday
  });

  it("rejects today and past dates", () => {
    expect(isSelectableDate(today, today)).toBe(false);
    expect(isSelectableDate(new Date(2026, 11, 3), today)).toBe(false);
  });
});

describe("form validation", () => {
  const contact = {
    name: "A. Reader",
    email: "reader@example.com",
    topic: "Financial planning",
    message: "I would like to talk through a plan.",
    consent: true,
  };

  it("accepts a complete contact form", () => {
    expect(validate(contactSchema, contact).ok).toBe(true);
  });

  it("requires consent", () => {
    const result = validate(contactSchema, { ...contact, consent: false });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.errors.consent).toBeDefined();
  });

  it("rejects an invalid email and a missing topic", () => {
    const result = validate(contactSchema, { ...contact, email: "not-an-email", topic: "" });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.errors.email).toBeDefined();
      expect(result.errors.topic).toBeDefined();
    }
  });

  it("requires consent for research notes", () => {
    expect(validate(newsletterSchema, { email: "reader@example.com", consent: false }).ok).toBe(
      false,
    );
  });

  it("makes phone optional unless phone is the preferred contact method", () => {
    const details = {
      name: "A. Reader",
      email: "reader@example.com",
      phone: "",
      method: "Email",
      context: "",
    };
    expect(validate(bookingDetailsSchema, details).ok).toBe(true);
    const byPhone = validate(bookingDetailsSchema, { ...details, method: "Phone" });
    expect(byPhone.ok).toBe(false);
    if (!byPhone.ok) expect(byPhone.errors.phone).toBeDefined();
  });
});

describe("journal filter", () => {
  it("filters by category", () => {
    const result = filterArticles(articles, "", "Wealth Transfer");
    expect(result.map((a) => a.category)).toEqual(["Wealth Transfer"]);
  });

  it("searches text case-insensitively and combines with category", () => {
    expect(filterArticles(articles, "INHERITANCE").length).toBe(1);
    expect(filterArticles(articles, "inheritance", "Markets").length).toBe(0);
  });

  it("returns everything with no filters", () => {
    expect(filterArticles(articles, "  ").length).toBe(articles.length);
  });
});
