// All site content lives here — edit this file to update the portfolio.

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const asset = (file: string) => `${base}/assets/${file}`;

export const profile = {
  name: "Pratham Verma",
  first: "Pratham",
  role: "Cybersecurity Expert",
  roles: ["Cybersecurity Expert", "Penetration Tester", "Public Speaker"],
  tagline: "Faster, smarter, end-to-end security: offensive expertise powered by AI.",
  bio: "I blend offensive security with AI and automation to deliver faster, smarter, end-to-end security, backed by 80+ VAPT engagements across Web, Mobile, API, Network and more.",
  location: "India",
  cv: asset("PrathamvermaCV.pdf"),
  photo: asset("Profile.png"),
  links: {
    linkedin: "https://www.linkedin.com/in/pratham-verma-7685b8220/",
    github: "https://github.com/Pratham-verma",
    medium: "https://medium.com/@prathamverma.me",
  },
};

export const stats = [
  { value: "80+", label: "VAPT engagements" },
  { value: "5+", label: "industries secured" },
  { value: "10+", label: "talks & workshops" },
  { value: "7", label: "certifications" },
  { value: "1+", label: "years in the field" },
];

export type Project = {
  title: string;
  blurb: string;
  image: string;
  tags: string[];
  github: string;
  live?: string;
  tone: "green" | "amber" | "pink" | "blue";
};

export type Shot = { src: string; label: string };

export type Showcase = {
  title: string;
  kind: string;
  blurb: string;
  points: string[];
  tags: string[];
  github: string;
  live: { href: string; label: string };
  tone: "green" | "amber" | "pink" | "blue";
  frame: "browser" | "live";
  url: string;
  shots: Shot[];
  install?: { label: string; cmd: string };
  sticker: string;
};

export const featured: Showcase[] = [
  {
    title: "Security Kit",
    kind: "Web app · CLI · Claude Code skill",
    blurb:
      "Describe your app and get a security plan built for your project, mapped to OWASP, PCI DSS & CIS AWS, so you can make it more secure yourself or with your AI coding tool.",
    points: [
      "153 controls across web, API, mobile, AI & AWS",
      "Scans your code locally, nothing uploaded",
      "Claude Code skill that reviews & fixes safely",
    ],
    tags: ["OWASP", "Claude Code", "Web App", "MCP", "CLI"],
    github: "https://github.com/Pratham-verma/Security-Kit",
    live: { href: "https://securitykit.vercel.app/", label: "Open the app" },
    tone: "green",
    frame: "browser",
    sticker: "free & open source · also works with Claude Code ✦",
    url: "securitykit.vercel.app",
    shots: [
      { src: asset("sk-landing-desktop.png"), label: "Landing" },
      { src: asset("sk-app-home-desktop.png"), label: "The app" },
      { src: asset("sk-app-describe-desktop.png"), label: "Describe your app" },
    ],
    install: { label: "add it to Claude Code", cmd: "/plugin marketplace add Pratham-verma/Security-Kit" },
  },
  {
    title: "Security Lens",
    kind: "Chrome extension · 60+ users",
    blurb:
      "Turns your browser into a VAPT recon engine, with evidence, visual PoCs and CVSS scores for every finding.",
    points: [
      "BLH, JS secrets, CORS & clickjacking PoC",
      "WAF detection, IP leaks & missing headers",
      "Export to PDF, JSON, Burp & ZAP",
      "60+ users · 4.8★ on the Web Store",
    ],
    tags: ["Chrome MV3", "VAPT", "CVSS v3.1", "SAST"],
    github: "https://github.com/Pratham-verma/Security-Lens",
    live: { href: "https://chromewebstore.google.com/detail/security-lens/facogfgpfagdjfljaikelikmcpnpmmnl", label: "Add to Chrome" },
    tone: "amber",
    frame: "live",
    sticker: "60+ users · ★ 4.8 on the Web Store",
    url: "demo.testfire.net",
    shots: [
      { src: asset("sl-blh.png"), label: "Broken links" },
      { src: asset("sl-analysis.png"), label: "Vulnerability analysis" },
      { src: asset("sl-export.png"), label: "Export" },
    ],
  },
];

export const moreProjects: Project[] = [
  {
    title: "Digital Signature Verification",
    blurb: "ECDSA-based signing and verification to prove a message is authentic and untouched.",
    image: asset("digital_signature.png"),
    tags: ["Cryptography", "ECDSA", "Django"],
    github: "https://github.com/Pratham-verma/Digital_Signature_Verification",
    live: "https://digital-signature-verification.vercel.app/",
    tone: "amber",
  },
  {
    title: "ML-powered Web Application Firewall",
    blurb:
      "A proxy WAF that sits in front of a web app, intercepts every request and uses machine learning to tell good traffic from malicious payloads.",
    image: asset("firewall.png"),
    tags: ["Machine learning", "Proxy", "Web security"],
    github: "https://github.com/Pratham-verma/Web_Application_Firewall",
    tone: "green",
  },
  {
    title: "Phishing URL Detection with Transformers",
    blurb:
      "A deep-learning model that reads URLs like language and flags phishing links in real time, before anyone clicks.",
    image: asset("phishing.png"),
    tags: ["Transformers", "NLP", "Threat detection"],
    github: "https://github.com/Pratham-verma/Phishing-Url-Detection-Using-Transformers",
    tone: "pink",
  },
  {
    title: "Blockchain Medical Portal",
    blurb: "Solidity smart contracts that give patients full control over who sees their health records.",
    image: asset("medical_records.png"),
    tags: ["Solidity", "Blockchain", "Privacy"],
    github: "https://github.com/Pratham-verma/Blockchain-Based-Medical_Record-Portal",
    live: "https://med-lock.vercel.app/",
    tone: "blue",
  },
  {
    title: "Secure Chat App",
    blurb: "Real-time messaging with end-to-end encryption built in from day one.",
    image: asset("chat_app.png"),
    tags: ["E2EE", "Real-time"],
    github: "https://github.com/Pratham-verma",
    tone: "green",
  },
];

export const skills = [
  {
    icon: "🛡️",
    group: "Application Security",
    hint: "breaking & fixing apps",
    items: ["Web App Pentesting", "Mobile (Android & iOS)", "API Security", "Infrastructure VAPT", "SAST & DAST"],
  },
  {
    icon: "☁️",
    group: "Cloud Security",
    hint: "keeping AWS locked down",
    items: ["AWS Security", "Configuration Review", "CIS AWS Benchmarks"],
  },
  {
    icon: "🤖",
    group: "AI Security & Automation",
    hint: "securing AI, and using it to test faster",
    items: ["LLM / AI Security", "Claude Code Agents & Skills", "Automated VAPT Reporting"],
  },
  {
    icon: "📐",
    group: "Standards",
    hint: "what my reports map to",
    items: ["OWASP Top 10", "OWASP API Top 10", "OWASP MASVS", "CVSS v3.1"],
  },
];

export const tools = ["Kali Linux", "Burp Suite", "Nmap", "Wireshark", "Gobuster", "Frida", "Jadx", "adb", "Postman", "Claude Code", "GitHub"];

export const speakingPhotos: { src: string; caption: string; latest?: boolean }[] = [
  // latest first: invited back to my college as a guest speaker
  { src: asset("sp1-web.jpg"), caption: "guest at my college ✨", latest: true },
  { src: asset("sp2.jpeg"), caption: "sharing my journey", latest: true },
  { src: asset("sp4.jpeg"), caption: "manifestation came true", latest: true },
  { src: asset("devfest-speaker.png"), caption: "DevFest on stage" },
  { src: asset("devfest-speaker1.png"), caption: "talking AI security" },
  { src: asset("devfest-speaker2.png"), caption: "live demo time" },
  { src: asset("devfest-speaker3.png"), caption: "Q&A with the crowd" },
  { src: asset("devfest-speaker5.png"), caption: "community ❤️" },
];

export const certs = [
  { name: "CEH v13", issuer: "EC-Council", id: "ECC6084397512", image: asset("cert1.png"), url: "https://drive.google.com/file/d/1Zc9NsA-Y2cHsh6tBqIyuXMgrALeREtO3/view?usp=sharing" },
  { name: "CRTP", issuer: "Altered Security", id: "ADLID15989", image: asset("cert7.png"), url: "https://www.credential.net/1cf443f2-12f8-48e2-aae0-701320284fca#acc.bOo2cMW1" },
  { name: "CAP v2", issuer: "The SecOps Group", id: "11547511", image: asset("cert5.png"), url: "https://drive.google.com/file/d/1HvCjkyWIStgbAoBx6S75tzUvK_RggPwh" },
  { name: "CRTA", issuer: "CyberWarFare Labs", id: "6a24f9a90a96d50ef30cc759", image: asset("cert6.png"), url: "https://labs.cyberwarfare.live/credential/achievement/6a24f9a90a96d50ef30cc759" },
  { name: "API Penetration Testing", issuer: "APIsec University", id: "284f4aa3-635f-45f5-94a4-05894854bddc", image: asset("cert2.png"), url: "https://www.credly.com/badges/284f4aa3-635f-45f5-94a4-05894854bddc/public_url" },
  { name: "Google Cybersecurity Professional", issuer: "Google", id: "03c5a8fa-41fc-4a94-bdde-46a874900214", image: asset("cert3.png"), url: "https://www.credly.com/badges/03c5a8fa-41fc-4a94-bdde-46a874900214/public_url" },
  { name: "Network Support & Security", issuer: "Cisco", id: "6eb1fac0-e071-4cbf-b808-bd99f99d5d0b", image: asset("cert4.png"), url: "https://www.credly.com/badges/6eb1fac0-e071-4cbf-b808-bd99f99d5d0b/public_url" },
];

// Edit dates and wording to match your real story.
export const journey = [
  { when: "2022", title: "Started B.Tech CSE", place: "Galgotias University", note: "Where the curiosity for how systems break began." },
  { when: "Exploring", title: "Fell down the cybersecurity rabbit hole", place: "HTB CTFs · ML-powered WAF · FortiXAI community", note: "Led Comrades 2.0 to 11th worldwide in the YNOV HTB CTF." },
  { when: "2024", title: "Speaker, 10+ talks incl. DevFest", place: "GDG New Delhi DevFest · AI-powered cybersecurity", note: "Turning research into something people can use." },
  { when: "Aug 2025 – Oct 2025", title: "Cyber Security Analyst Intern", place: "Securium Solutions", note: "20+ VAPTs of web apps for real clients." },
  { when: "Nov 2025 – Present", title: "Cyber Security Analyst", place: "Riskberg Consulting", note: "60+ VAPTs for private & government clients, plus a reporting tool that cut report time by 95%." },
];

export const blogs = [
  { title: "The Ultimate Guide to Cron Job Privilege Escalation", blurb: "In Linux post-exploitation, cron jobs are a goldmine.", image: asset("blog6.png"), url: "https://medium.com/@prathamverma.me/the-ultimate-guide-to-cron-job-privilege-escalation-1f8ef56959df", tag: "Linux" },
  { title: "A Complete Guide to iOS Penetration Testing", blurb: "Apple's walled garden is challenging for pentesters, but not impenetrable.", image: asset("blog7.png"), url: "https://medium.com/@prathamverma.me/a-complete-guide-to-ios-penetration-testing-782f49cfa0e3", tag: "Mobile" },
  { title: "Clickjacking: The Invisible Threat Hiding in Plain Sight", blurb: "How UI redress attacks trick you into clicking what you can't see.", image: asset("blog8.png"), url: "https://medium.com/@prathamverma.me/clickjacking-the-invisible-threat-hiding-in-plain-sight-bb9e18a014c6", tag: "Web" },
  { title: "Building a Digital Signature Verification System with Django and ECDSA", blurb: "Verifying authenticity of messages and data in the digital age.", image: asset("blog2.png"), url: "https://medium.com/@prathamverma.me/building-a-digital-signature-verification-system-with-django-and-ecdsa-d4f927e64e1d", tag: "Crypto" },
  { title: "Wireshark Explained: A Beginner's Guide to Packet Analysis", blurb: "Capturing and reading network traffic, step by step.", image: asset("blog4.png"), url: "https://medium.com/@prathamverma.me/wireshark-explained-a-beginners-guide-to-network-packet-analysis-a5e4cc1e581d", tag: "Network" },
  { title: "How I Mastered Data Structures and Algorithms", blurb: "A transformative journey in problem-solving.", image: asset("blog3.png"), url: "https://medium.com/@prathamverma.me/how-i-mastered-data-structures-and-algorithms-13a34e08de0c", tag: "Learning" },
];

export const emailjs = {
  publicKey: "ACoPLPhtjPUL2uD51",
  serviceId: "service_c25kzvj",
  templateId: "template_s12gdlp",
};

// ---------- AI-assisted VAPT ----------
// TODO: replace the hours / stats below with your real numbers.
export type AiStep = {
  name: string;
  icon: string;
  me: string[];
  ai: string[];
  manualH: number;
  aiH: number;
  humanOnly?: boolean;
};

export const aiWorkflow: AiStep[] = [
  {
    name: "Recon",
    icon: "🔎",
    me: ["Define scope & attack surface", "Decide what actually matters"],
    ai: ["Agent enumerates subdomains, endpoints & tech stack", "Summarises findings into a target map"],
    manualH: 6,
    aiH: 2,
  },
  {
    name: "Scan & map",
    icon: "🗺️",
    me: ["Pick tools & tune test cases", "Spot business-logic risks"],
    ai: ["Runs & parses Burp / Nmap / API scans", "Maps endpoints to OWASP checks"],
    manualH: 8,
    aiH: 3,
  },
  {
    name: "Exploit & verify",
    icon: "🔒",
    me: ["Manually confirm every vulnerability", "Prove real impact, safely"],
    ai: ["Never exploits on its own", "Only suggests payload ideas I review"],
    manualH: 10,
    aiH: 9,
    humanOnly: true,
  },
  {
    name: "Triage",
    icon: "🧪",
    me: ["Remove false positives", "Rate severity with context"],
    ai: ["De-duplicates & groups findings", "Drafts CVSS + root cause"],
    manualH: 4,
    aiH: 1.5,
  },
  {
    name: "Report",
    icon: "📄",
    me: ["Review every line before it ships", "Add fix priorities for the client"],
    ai: ["Claude Code agent writes the full report", "Evidence, steps to reproduce, OWASP mapping"],
    manualH: 6,
    aiH: 1,
  },
];

export const aiStats = [
  { value: "~55%", label: "faster per engagement" },
  { value: "100%", label: "findings verified by me" },
  { value: "mins", label: "to a draft report, not hours" },
];

export const aiTrust = ["Scoped & authorized only", "No client data to public AI", "Human-verified findings", "OWASP-mapped reports"];

export const aiDemoLines = [
  { k: "cmd", t: "claude /vapt-report target=api.example.com" },
  { k: "out", t: "▸ recon agent ......... 214 endpoints mapped" },
  { k: "out", t: "▸ triage agent ........ 31 raw → 14 unique findings" },
  { k: "out", t: "▸ waiting for manual verification ✓ (by Pratham)" },
  { k: "ok", t: "✓ report.pdf ready · 14 findings → OWASP API Top 10" },
];

// Industries I've run VAPT / end-to-end security for.
export const industries = [
  { icon: "🏦", label: "Banking & Finance", short: "Banking" },
  { icon: "⚡", label: "Energy & Utilities", short: "Energy" },
  { icon: "🛒", label: "E-Commerce", short: "E-commerce" },
  { icon: "🏥", label: "Healthcare", short: "Healthcare" },
  { icon: "💻", label: "IT & Technology", short: "IT" },
];
