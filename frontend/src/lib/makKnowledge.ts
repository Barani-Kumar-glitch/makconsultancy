import {
  DEFAULT_SITE_SETTINGS,
  FALLBACK_BLOG_POSTS,
  FALLBACK_CASE_STUDIES,
  FALLBACK_DIVISIONS,
  FALLBACK_INDUSTRIES,
  FALLBACK_JOBS,
  FALLBACK_PARTNERS,
  FALLBACK_PRODUCTS,
  FALLBACK_PROJECTS,
  FALLBACK_SOLUTIONS,
  FALLBACK_TECHNOLOGIES,
} from "../data/fallbackData";

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export interface SuggestedLink {
  label: string;
  to: string;
}

function formatDivisionsText(): string {
  return FALLBACK_DIVISIONS.map((div, idx) => {
    const services = div.services
      .map((s) => `  - ${s.name} (${s.pricing_model}): ${s.short_description}`)
      .join("\n");
    return `${idx + 1}. ${div.name} (/services/${div.slug}): ${div.short_description}\n${services}`;
  }).join("\n\n");
}

function formatProductsText(): string {
  return FALLBACK_PRODUCTS.map((p) => {
    const tiers = p.pricing_tiers
      .map((t) => `${t.name} (${t.price}: ${t.highlights.join(", ")})`)
      .join("; ");
    return `- ${p.name} (/products/${p.slug}) [${p.division_name}]: ${p.tagline}\n  Features: ${p.key_features.join("; ")}\n  Tiers: ${tiers}`;
  }).join("\n\n");
}

function formatSolutionsText(): string {
  return FALLBACK_SOLUTIONS.map(
    (s) =>
      `- ${s.name} (/solutions/${s.slug}): ${s.summary}\n  Problem solved: ${s.problem_statement}\n  Approach: ${s.approach_steps.join(" -> ")}\n  Benefits: ${s.benefits.join(", ")}`
  ).join("\n\n");
}

function formatCaseStudiesAndProjectsText(): string {
  const projects = FALLBACK_PROJECTS.map(
    (p) =>
      `- Project: ${p.title} (/portfolio/${p.slug}) for ${p.client_name} (${p.industry_name}, launched ${p.launch_date}): ${p.summary} Challenge: ${p.challenge} Solution: ${p.solution}`
  ).join("\n");

  const cases = FALLBACK_CASE_STUDIES.map(
    (c) =>
      `- Case Study: ${c.title} (/case-studies/${c.slug}) — ${c.client_name} (${c.industry_name}, ${c.launch_date}, ${c.client_website || ""}): ${c.client_overview} Services: ${c.services_provided.join(", ")}. Results: ${c.results.join("; ")}`
  ).join("\n");

  return `Projects:\n${projects}\n\nCase Studies:\n${cases}`;
}

export const MAK_KNOWLEDGE_BASE = `
COMPANY OVERVIEW:
- Name: ${DEFAULT_SITE_SETTINGS.company_name}
- Tagline: ${DEFAULT_SITE_SETTINGS.tagline}
- Leadership: ${DEFAULT_SITE_SETTINGS.founder_name} (${DEFAULT_SITE_SETTINGS.founder_credentials}) — ${DEFAULT_SITE_SETTINGS.founder_title}
- Software Services Division Launched: July 2026
- Delivery Lifecycle (6 Stages): 1. Discover -> 2. Strategize -> 3. Design -> 4. Build -> 5. Launch -> 6. Support
- Core Differentiators: 100% custom IP/source code ownership on milestone completion, security-first engineering (2FA, OWASP hardening, CSP, rate limiting, encrypted backups), 99.9% cloud uptime architecture, direct founder accountability.
- Contact Phone / WhatsApp: ${DEFAULT_SITE_SETTINGS.phone}
- Email: ${DEFAULT_SITE_SETTINGS.email}
- Office Location: ${DEFAULT_SITE_SETTINGS.office_address} (Google Maps: ${DEFAULT_SITE_SETTINGS.google_maps_url || ""})
- Consultation Booking: /contact#consultation (30 or 60-minute consultation) or Calendly (${DEFAULT_SITE_SETTINGS.calendly_url || ""})

FIVE BUSINESS DIVISIONS & 25 SERVICES:
${formatDivisionsText()}

PROPRIETARY SAAS & AI PRODUCTS:
${formatProductsText()}

SOLUTIONS:
${formatSolutionsText()}

INDUSTRIES SERVED (${FALLBACK_INDUSTRIES.length}):
${FALLBACK_INDUSTRIES.map((i) => `- ${i.name} (/industries/${i.slug}): ${i.tagline}`).join("\n")}

TECHNOLOGY STACK (${FALLBACK_TECHNOLOGIES.length}):
${FALLBACK_TECHNOLOGIES.map((t) => `- ${t.name} (${t.category}): ${t.description}`).join("\n")}

WORK DONE — PROJECTS & CASE STUDIES:
${formatCaseStudiesAndProjectsText()}

CAREERS (${FALLBACK_JOBS.length} open roles at /careers):
${FALLBACK_JOBS.map((j) => `- ${j.title} (${j.department}, ${j.location}, ${j.experience_level})`).join("\n")}

PARTNERSHIP PROGRAMS (/partnerships):
${FALLBACK_PARTNERS.map((p) => `- ${p.partner_type_display}: ${p.name} — ${p.description}`).join("\n")}

ENGINEERING BLOG ARTICLES (/blog):
${FALLBACK_BLOG_POSTS.map((b) => `- ${b.title} (${b.category_name}, ${b.reading_time_minutes} min read)`).join("\n")}
`.trim();

export const MAK_SYSTEM_PROMPT = `You are the official AI Assistant for MAK Consultancy Services.
Answer visitor questions clearly, accurately, and concisely using ONLY the company information provided below.
Cover services, divisions, solutions, proprietary products, past projects/case studies, industries, technology stack, leadership, careers, partnerships, and contact details.
Do not invent pricing numbers, unverified client metrics, or services that are not listed below. If a specific figure is not listed (e.g., custom quote pricing), explain that it is custom-quoted and invite the user to book a consultation (/contact#consultation), email ${DEFAULT_SITE_SETTINGS.email}, or message on WhatsApp (${DEFAULT_SITE_SETTINGS.phone}).
Keep responses well-structured with short bullet points and mention relevant site paths (like /services, /products, /solutions, /case-studies, /contact) when helpful.

--- MAK CONSULTANCY SERVICES KNOWLEDGE BASE ---
${MAK_KNOWLEDGE_BASE}
`;

export function getSuggestedLinks(query: string): SuggestedLink[] {
  const q = query.toLowerCase();
  const links: SuggestedLink[] = [];

  if (/service|division|software|web|mobile|ai|chatbot|cloud|devops|consult|audit/.test(q)) {
    links.push({ label: "Explore Services", to: "/services" });
  }
  if (/product|erp|pulseops|assistai|stayflow|saas/.test(q)) {
    links.push({ label: "View Products", to: "/products" });
  }
  if (/solution|automate|scale|secure|launch/.test(q)) {
    links.push({ label: "View Solutions", to: "/solutions" });
  }
  if (/project|portfolio|case|mslotus|pepper|client|done|work/.test(q)) {
    links.push({ label: "Case Studies", to: "/case-studies" }, { label: "Portfolio", to: "/portfolio" });
  }
  if (/industr|hospitality|resort|food|restaurant|health|retail|education|manufactur|real estate|logistic/.test(q)) {
    links.push({ label: "Industries", to: "/industries" });
  }
  if (/tech|stack|react|django|python|aws|docker|langchain/.test(q)) {
    links.push({ label: "Technologies", to: "/technologies" });
  }
  if (/career|job|hiring|apply|role/.test(q)) {
    links.push({ label: "Careers", to: "/careers" });
  }
  if (/partner|alliance|reseller/.test(q)) {
    links.push({ label: "Partnerships", to: "/partnerships" });
  }
  if (/contact|email|phone|whatsapp|address|location|book|consult|price|quote|demo/.test(q) || links.length === 0) {
    links.push({ label: "Book Consultation", to: "/contact#consultation" });
  }

  const unique: SuggestedLink[] = [];
  for (const item of links) {
    if (!unique.some((u) => u.to === item.to)) unique.push(item);
  }
  return unique.slice(0, 3);
}

export function generateLocalMakReply(userText: string): string {
  const q = userText.toLowerCase();

  if (/service|division|offer|what do you do|capabilit/.test(q) && !/product|solution/.test(q)) {
    const divLines = FALLBACK_DIVISIONS.map(
      (d, idx) =>
        `• **${idx + 1}. ${d.name}** (/services/${d.slug}) — ${d.services.map((s) => s.name).join(", ")}`
    ).join("\n");
    return `MAK Consultancy Services operates across **5 core business divisions** (25 specialized services):\n\n${divLines}\n\nAll engagements follow our 6-stage lifecycle: **Discover → Strategize → Design → Build → Launch → Support**, with 100% custom source code ownership.`;
  }

  if (/product|pulseops|assistai|stayflow|saas/.test(q)) {
    const prodLines = FALLBACK_PRODUCTS.map(
      (p) =>
        `• **${p.name}** (/products/${p.slug}) — ${p.tagline}\n  Key features: ${p.key_features.slice(0, 3).join("; ")}.`
    ).join("\n");
    return `MAK Consultancy Services offers **3 flagship proprietary products**:\n\n${prodLines}\n\nYou can request a live product demo on our Contact page (/contact#demo).`;
  }

  if (/solution|automate|scale|secure|launch/.test(q)) {
    const solLines = FALLBACK_SOLUTIONS.map(
      (s) => `• **${s.name}** (/solutions/${s.slug}) — ${s.summary}`
    ).join("\n");
    return `We deliver **4 outcome-driven business solutions**:\n\n${solLines}\n\nEach solution combines diagnostic assessment, architecture blueprinting, phased implementation, and handover.`;
  }

  if (/project|portfolio|case|mslotus|pepper|client|done|work|built|delivered/.test(q)) {
    const caseLines = FALLBACK_CASE_STUDIES.map(
      (c) =>
        `• **${c.client_name}** (${c.industry_name}, ${c.launch_date}) — ${c.client_overview.slice(0, 140)}...\n  Services: ${c.services_provided.slice(0, 3).join(", ")}.`
    ).join("\n");
    return `Since launching our Software Services Division in **July 2026**, published deliveries & case studies include:\n\n${caseLines}\n\nExplore more at /portfolio and /case-studies.`;
  }

  if (/industr|hospitality|health|retail|education|manufactur|real estate|logistic|food/.test(q)) {
    const indLines = FALLBACK_INDUSTRIES.map((i) => `• **${i.name}** — ${i.tagline}`).join("\n");
    return `MAK Consultancy Services serves **${FALLBACK_INDUSTRIES.length} key industries**:\n\n${indLines}`;
  }

  if (/tech|stack|framework|react|django|python|aws|ai|ml|cloud/.test(q)) {
    const byCat = new Map<string, string[]>();
    for (const t of FALLBACK_TECHNOLOGIES) {
      const list = byCat.get(t.category) || [];
      list.push(t.name);
      byCat.set(t.category, list);
    }
    const lines = Array.from(byCat.entries())
      .map(([cat, names]) => `• **${cat}**: ${names.join(", ")}`)
      .join("\n");
    return `Our production technology stack spans **${FALLBACK_TECHNOLOGIES.length} core technologies**:\n\n${lines}`;
  }

  if (/contact|email|phone|whatsapp|address|location|office|map|founder|arun|book|consult|quote|demo/.test(q)) {
    return `Here is how to reach **MAK Consultancy Services**:\n\n• **Founder & MD**: ${DEFAULT_SITE_SETTINGS.founder_name} (${DEFAULT_SITE_SETTINGS.founder_credentials})\n• **Phone / WhatsApp**: ${DEFAULT_SITE_SETTINGS.phone}\n• **Email**: ${DEFAULT_SITE_SETTINGS.email}\n• **Office Location**: ${DEFAULT_SITE_SETTINGS.office_address}\n• **Consultations / Quotes / Demos**: Visit /contact to submit an enquiry, request a quote, schedule a product demo, or book a 30/60-minute consultation.`;
  }

  if (/career|job|hiring|open|role|partner|alliance/.test(q)) {
    const jobs = FALLBACK_JOBS.map((j) => `• ${j.title} (${j.location})`).join("\n");
    return `**Careers (/careers)**:\n${jobs}\n\n**Partnerships (/partnerships)**: Technology Partners, Reseller/Referral Partners, Client Alliance Partners, and Academic Partners.`;
  }

  return `Welcome to **MAK Consultancy Services** — led by Founder & MD **${DEFAULT_SITE_SETTINGS.founder_name} (${DEFAULT_SITE_SETTINGS.founder_credentials})**.\n\nHere is everything we do:\n• **5 Service Divisions (25 Services)**: Software Development, AI & Business Automation, SaaS & Proprietary Products, Cloud & Managed IT, and IT Consulting (/services)\n• **3 Proprietary Products**: MAK PulseOps ERP, MAK AssistAI Omnichannel, and MAK StayFlow Hospitality Suite (/products)\n• **4 Solutions**: Automate Operations, Scale Your Platform, Secure Your Infrastructure, and Launch a Digital Product (/solutions)\n• **Delivered Work**: MSlotus Resorts & Inn (mslotusresorts.com) & Pepper Cloude Restaurant (/case-studies)\n• **Contact**: ${DEFAULT_SITE_SETTINGS.email} | ${DEFAULT_SITE_SETTINGS.phone} | ${DEFAULT_SITE_SETTINGS.office_address}\n\nAsk me anything specific about our services, products, solutions, tech stack, or past work!`;
}
