import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { MotionConfig } from "framer-motion";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { FloatingWhatsApp } from "./components/layout/FloatingWhatsApp";
import { MakAiChatBox } from "./components/chat/MakAiChatBox";
import { HomePage } from "./pages/HomePage";
import { AboutPage } from "./pages/AboutPage";
import { ServicesHubPage } from "./pages/ServicesHubPage";
import { DivisionDetailPage } from "./pages/DivisionDetailPage";
import { ServiceDetailPage } from "./pages/ServiceDetailPage";
import { ProductsHubPage } from "./pages/ProductsHubPage";
import { ProductDetailPage } from "./pages/ProductDetailPage";
import { SolutionsPage } from "./pages/SolutionsPage";
import { SolutionDetailPage } from "./pages/SolutionDetailPage";
import { IndustriesPage } from "./pages/IndustriesPage";
import { IndustryDetailPage } from "./pages/IndustryDetailPage";
import { TechnologiesPage } from "./pages/TechnologiesPage";
import { PortfolioPage } from "./pages/PortfolioPage";
import { ProjectDetailPage } from "./pages/ProjectDetailPage";
import { CaseStudiesPage } from "./pages/CaseStudiesPage";
import { CaseStudyDetailPage } from "./pages/CaseStudyDetailPage";
import { BlogListPage } from "./pages/BlogListPage";
import { BlogDetailPage } from "./pages/BlogDetailPage";
import { CareersPage } from "./pages/CareersPage";
import { JobDetailPage } from "./pages/JobDetailPage";
import { PartnershipsPage } from "./pages/PartnershipsPage";
import { ContactPage } from "./pages/ContactPage";
import { NotFoundPage } from "./pages/NotFoundPage";

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname, hash]);
  return null;
}

export function AppRoutes() {
  return (
    <div className="min-h-screen flex flex-col overflow-x-clip bg-white text-[#111827] dark:bg-[#0B0F19] dark:text-slate-100">
      <Header />
      <main id="main-content" className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesHubPage />} />
          <Route path="/services/:divisionSlug" element={<DivisionDetailPage />} />
          <Route path="/services/:divisionSlug/:serviceSlug" element={<ServiceDetailPage />} />
          <Route path="/products" element={<ProductsHubPage />} />
          <Route path="/products/:productSlug" element={<ProductDetailPage />} />
          <Route path="/solutions" element={<SolutionsPage />} />
          <Route path="/solutions/:solutionSlug" element={<SolutionDetailPage />} />
          <Route path="/industries" element={<IndustriesPage />} />
          <Route path="/industries/:industrySlug" element={<IndustryDetailPage />} />
          <Route path="/technologies" element={<TechnologiesPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/portfolio/:projectSlug" element={<ProjectDetailPage />} />
          <Route path="/case-studies" element={<CaseStudiesPage />} />
          <Route path="/case-studies/:caseStudySlug" element={<CaseStudyDetailPage />} />
          <Route path="/blog" element={<BlogListPage />} />
          <Route path="/blog/:postSlug" element={<BlogDetailPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/careers/:jobSlug" element={<JobDetailPage />} />
          <Route path="/partnerships" element={<PartnershipsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <MakAiChatBox />
      <FloatingWhatsApp />
    </div>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <ScrollToTop />
          <AppRoutes />
        </BrowserRouter>
      </MotionConfig>
    </HelmetProvider>
  );
}
