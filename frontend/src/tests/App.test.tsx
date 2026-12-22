import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { AppRoutes } from "../App";
import { FALLBACK_SERVICES } from "../data/fallbackData";
import { CORE_SITE_KEYWORDS, HOME_PAGE_KEYWORDS, buildPageKeywords } from "../data/seoKeywords";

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

  it("renders Contact page with updated email and Velachery location link and embed", () => {
    renderRoute("/contact");
    expect(screen.getAllByText(/makconsultancyservice@gmail\.com/i).length).toBeGreaterThan(0);
    const mapLinks = screen.getAllByRole("link", { name: /155, Spic Nagar, C Block, Sarathy Nagar, Velachery/i });
    expect(mapLinks.length).toBeGreaterThan(0);
    expect(mapLinks[0]).toHaveAttribute(
      "href",
      expect.stringContaining("https://www.google.com/maps/search/?api=1")
    );
    const iframe = screen.getByTitle("MAK Consultancy Services Office Location");
    expect(iframe).toBeInTheDocument();
    expect(iframe).toHaveAttribute(
      "src",
      expect.stringContaining("https://www.google.com/maps/embed?pb=")
    );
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

  it("opens MAK AI chat box and answers questions on services, products, solutions, and work done", async () => {
    renderRoute("/");
    const launcher = screen.getByRole("button", { name: /Open MAK AI Assistant/i });
    fireEvent.click(launcher);

    const dialog = screen.getByRole("dialog", { name: /MAK Consultancy AI Assistant/i });
    expect(dialog).toBeInTheDocument();

    const input = within(dialog).getByLabelText(/Ask MAK Consultancy AI/i);
    fireEvent.change(input, { target: { value: "Tell me everything done in MAK Consultancy" } });
    fireEvent.submit(input.closest("form")!);

    expect(await within(dialog).findByText(/MSlotus Resorts & Inn/i)).toBeInTheDocument();

    const productsChip = within(dialog).getByRole("button", { name: "Products" });
    fireEvent.click(productsChip);
    expect(await within(dialog).findByText(/MAK PulseOps ERP/i)).toBeInTheDocument();
  });

  it("renders floating Contact Us button with mobile number beneath Chat with Us", () => {
    renderRoute("/");
    const contactBtn = screen.getByRole("link", { name: /Contact Us at \+91 9176371996/i });
    expect(contactBtn).toHaveAttribute("href", "tel:+919176371996");
    expect(contactBtn).toHaveTextContent("+91 9176371996");
  });

  it("renders GEO direct-answer FAQ headings and comparison tables on Home and Products", () => {
    renderRoute("/");
    expect(
      screen.getByRole("heading", { name: /Frequently Asked Questions About MAK Consultancy Services/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /How Should You Engage MAK Consultancy Services\?/i })
    ).toBeInTheDocument();

    renderRoute("/products");
    expect(
      screen.getByRole("heading", { name: /Which MAK Software Product Fits Your Operations\?/i })
    ).toBeInTheDocument();
  });

  it("provides 300+ unique Home keywords and 100+ unique keywords per page with www.makconsultancyservices.com", () => {
    expect(HOME_PAGE_KEYWORDS.length).toBeGreaterThanOrEqual(300);
    expect(CORE_SITE_KEYWORDS.length).toBeGreaterThanOrEqual(100);
    expect(HOME_PAGE_KEYWORDS).toContain("www.makconsultancyservices.com");
    expect(CORE_SITE_KEYWORDS).toContain("www.makconsultancyservices.com");

    const samplePage = buildPageKeywords(["custom page intent keyword"]);
    expect(samplePage.length).toBeGreaterThanOrEqual(100);
    expect(samplePage[0]).toBe("custom page intent keyword");
  });

  it("enriches all 25 service pages with unique titles, descriptions, overviews, and 3+ FAQs", () => {
    expect(FALLBACK_SERVICES.length).toBe(25);
    const titles = new Set(FALLBACK_SERVICES.map((s) => s.meta_title));
    const overviews = new Set(FALLBACK_SERVICES.map((s) => s.overview));
    expect(titles.size).toBe(25);
    expect(overviews.size).toBe(25);
    for (const svc of FALLBACK_SERVICES) {
      expect(svc.faqs.length).toBeGreaterThanOrEqual(3);
      expect((svc.meta_description || "").length).toBeGreaterThanOrEqual(120);
    }
  });

  it("submits Contact Page enquiry form to makconsultancyservice@gmail.com", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockImplementation(async (input) => {
      const url = String(input);
      if (url.includes("/api/contact")) {
        return new Response(JSON.stringify({ ok: true, delivered: false }), { status: 200 });
      }
      if (url.includes("https://formsubmit.co/ajax/makconsultancyservice@gmail.com")) {
        return new Response(JSON.stringify({ success: "true" }), { status: 200 });
      }
      return new Response("{}", { status: 404 });
    });

    try {
      renderRoute("/contact");
      fireEvent.change(screen.getByPlaceholderText(/Full Name \*/i), {
        target: { value: "Test Client" },
      });
      fireEvent.change(screen.getByPlaceholderText(/Work Email \*/i), {
        target: { value: "client@example.com" },
      });
      fireEvent.change(screen.getByPlaceholderText(/Tell us about your project goals/i), {
        target: { value: "Need a custom booking web app." },
      });

      fireEvent.click(screen.getByRole("button", { name: /Submit Enquiry/i }));

      expect(await screen.findByText(/Enquiry Sent/i)).toBeInTheDocument();
      expect(screen.getByText(/makconsultancyservice@gmail\.com/i, { selector: "strong" })).toBeInTheDocument();
      expect(fetchSpy).toHaveBeenCalledWith(
        "https://formsubmit.co/ajax/makconsultancyservice@gmail.com",
        expect.objectContaining({ method: "POST" })
      );
    } finally {
      fetchSpy.mockRestore();
    }
  });
});
