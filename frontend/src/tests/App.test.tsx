import { describe, expect, it } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { AppRoutes } from "../App";

function renderRoute(path: string) {
  return render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[path]}>
        <AppRoutes />
      </MemoryRouter>
    </HelmetProvider>
  );
}

describe("MAK Consultancy Services Frontend Routes", () => {
  it("renders Home page with 5 divisions and Book a Consultation CTA", () => {
    renderRoute("/");
    expect(screen.getAllByText(/Book a Consultation/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Software Development Services/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Artificial Intelligence & Business Automation/i).length).toBeGreaterThan(0);
  });

  it("renders About page with ArunKumar Manimaran leadership details", async () => {
    renderRoute("/about");
    const matches = await screen.findAllByText(/B\.Tech\., MS \(USA\)/i, {}, { timeout: 5000 });
    expect(matches.length).toBeGreaterThan(0);
    expect(screen.getByRole("heading", { name: /ArunKumar Manimaran/i })).toBeInTheDocument();
  });

  it("renders Case Studies including MSlotus Resorts & Inn and Pepper Cloude Restaurant", async () => {
    renderRoute("/case-studies");
    expect(
      await screen.findByRole("heading", { name: /MSlotus Resorts & Inn/i }, { timeout: 5000 })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /Pepper Cloude Restaurant/i })
    ).toBeInTheDocument();
  });

  it("renders Contact page with updated email and Buildiyo location link", () => {
    renderRoute("/contact");
    expect(screen.getAllByText(/makconsultancyservice@gmail\.com/i).length).toBeGreaterThan(0);
    const mapLinks = screen.getAllByRole("link", { name: /Buildiyo/i });
    expect(mapLinks.length).toBeGreaterThan(0);
    expect(mapLinks[0]).toHaveAttribute(
      "href",
      expect.stringContaining("https://www.google.com/maps/place/Buildiyo/")
    );
    expect(
      screen.getByTitle("MAK Consultancy Services Office Location")
    ).toBeInTheDocument();
  });

  it("keeps primary nav to 7 links (Home..Industries + Contact Us) and puts others in Menu bar", () => {
    renderRoute("/");
    const primaryNav = screen.getByRole("navigation", { name: "Primary Navigation" });
    const navLinks = within(primaryNav).getAllByRole("link").map((el) => el.textContent?.trim());
    expect(navLinks).toEqual([
      "Home",
      "About Us",
      "Services",
      "Products",
      "Solutions",
      "Industries",
      "Contact Us",
    ]);

    const menuButton = screen.getByRole("button", { name: /Toggle navigation menu/i });
    fireEvent.click(menuButton);
    expect(screen.getAllByRole("link", { name: /Technologies/i }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole("link", { name: /Portfolio/i }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole("link", { name: /Careers/i }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole("link", { name: /Partnerships/i }).length).toBeGreaterThan(0);
  });
});
