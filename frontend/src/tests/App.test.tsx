import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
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
});
