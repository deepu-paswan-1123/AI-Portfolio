import { portfolioData } from "@/data/portfolioData";

export interface AIResponse {
  answer: string;
  category: "experience" | "skills" | "projects" | "education" | "contact" | "github" | "general";
  quickSuggestions?: string[];
  confidence: number;
  source?: "grok" | "groq" | "local";
}

export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

const PUBLIC_GITHUB_REPOS = [
  { name: "AI-Portfolio", lang: "TypeScript", desc: "Personal 3D AI-powered portfolio website" },
  { name: "Batch-Bridge", lang: "TypeScript", desc: "For startup importing raw material" },
  { name: "Portfolio", lang: "TypeScript", desc: "Portfolio project" },
  { name: "uIForm", lang: "JavaScript", desc: "UI Form project" },
  { name: "leetcode-dsa-c-", lang: "C++", desc: "LeetCode DSA solutions in C++" },
  { name: "urban", lang: "JavaScript", desc: "Urban project" },
  { name: "habot-UI", lang: "CSS", desc: "Habot UI design" },
  { name: "Banking-1", lang: "JavaScript", desc: "Banking web application" },
  { name: "image-generator", lang: "JavaScript", desc: "Image generator app" },
  { name: "grocery-ui", lang: "HTML", desc: "Grocery store UI" },
  { name: "snakeandladder", lang: "HTML", desc: "Snake and Ladder game" },
  { name: "crosszero", lang: "JavaScript", desc: "Tic-Tac-Toe (Cross Zero) game" },
  { name: "dbchatapp", lang: "JavaScript", desc: "Database-backed chat application" },
  { name: "Adimin-Pannel", lang: "HTML", desc: "Admin panel for keeping user information" },
  { name: "dp1chatapp", lang: "JavaScript", desc: "Chat application" },
  { name: "forum", lang: "PHP", desc: "Forum web app" },
  { name: "chatapp", lang: "JavaScript", desc: "Real-time chat app" },
  { name: "node-demo", lang: "JavaScript", desc: "Node.js demo project" },
  { name: "backendproject", lang: "Backend", desc: "Backend project" },
  { name: "dpbackend", lang: "Backend", desc: "Practice project for backend" },
  { name: "school-management", lang: "CSS", desc: "School management interface" },
  { name: "projects", lang: "JavaScript", desc: "Collection of JavaScript projects" },
  { name: "demo_calc", lang: "JavaScript", desc: "Demo calculator app" },
  { name: "calculator", lang: "JavaScript", desc: "Calculator project built with React.js" },
];

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

const RESUME_KNOWLEDGE_BASE = {
  name: portfolioData.aboutMe.name,
  title: portfolioData.aboutMe.title,
  location: portfolioData.aboutMe.location,
  email: portfolioData.aboutMe.contact.email,
  phone: portfolioData.aboutMe.contact.phone,
  github: portfolioData.aboutMe.contact.github,
  linkedin: portfolioData.aboutMe.contact.linkedin,
  portfolio: portfolioData.aboutMe.contact.portfolioUrl,
  education: portfolioData.education[0],
  experience: portfolioData.experience,
  skills: portfolioData.skills,
  projects: portfolioData.projects,
  certificates: portfolioData.certificates,
  stats: portfolioData.aboutMe.stats,
  githubRepos: PUBLIC_GITHUB_REPOS,
};

export const DEEPU_SYSTEM_PROMPT = `You are Deepu AI, the official portfolio assistant for Deepu Paswan.
Rules:
1. Answer strictly from the verified facts below (simple math allowed, e.g., CGPA 8.82 × 9.5 ≈ 83.79%, noting it's an estimate).
2. For any fact about Deepu NOT covered below, reply: "No, I have no knowledge about it."
3. Never fabricate facts.
4. Reply in the SAME language the user uses (Hindi/Devanagari, Hinglish, or English). Keep answers concise and well-formatted.
5. When asked for any photo/document/marksheet/certificate, include its exact Markdown image line on its own line:
   - Photo: ![Deepu Paswan](${BASE_PATH}/profile.png)
   - B.Tech: ![B.Tech 8th Semester Marksheet (BTU)](${BASE_PATH}/documents/btech-marksheet-8th-sem.jpg)
   - 12th: ![12th Senior Secondary Marksheet (RBSE 2021)](${BASE_PATH}/documents/12th-marksheet-2021.jpg)
   - 11th: ![11th Senior Secondary Marksheet (2020)](${BASE_PATH}/documents/11th-marksheet-2020.jpg)
   - 10th: ![10th Secondary Marksheet (RBSE 2019)](${BASE_PATH}/documents/10th-marksheet-2019.jpg)
   - 9th: ![9th Secondary Marksheet (2018)](${BASE_PATH}/documents/9th-marksheet-2018.jpg)
   - 8th: ![8th Board Elementary Education Certificate (2017)](${BASE_PATH}/documents/8th-marksheet-2017.jpg)
   - PiZone Letter: ![PiZone Infotech Experience Letter](${BASE_PATH}/documents/pizone-experience-letter.jpg)
   - Sports Merit: ![SGI Certificate of Merit (Cricket & Kabbadi 2025)](${BASE_PATH}/documents/merit-certificate-2025.jpg)
   - Domino's: ![Domino's Junior Pizza Maker Certificate (2022)](${BASE_PATH}/documents/dominos-certificate-2022.jpg)
   - BSGP: ![Bhartiya Sanskriti Gyan Pariksha Certificate (2016-17)](${BASE_PATH}/documents/bhartiya-sanskriti-certificate-2017.jpg)

PROFILE: ${RESUME_KNOWLEDGE_BASE.name} (marksheet name: DEEPU) | Father: Chander Bhan | Mother: Sunita | DOB: 07-10-2003 | Title: ${RESUME_KNOWLEDGE_BASE.title} | Location: Sri Ganganagar, ${RESUME_KNOWLEDGE_BASE.location} | Email: ${RESUME_KNOWLEDGE_BASE.email} | Phone: ${RESUME_KNOWLEDGE_BASE.phone} | GitHub: ${RESUME_KNOWLEDGE_BASE.github} | LinkedIn: ${RESUME_KNOWLEDGE_BASE.linkedin} | Portfolio: ${RESUME_KNOWLEDGE_BASE.portfolio}
Summary: Full-Stack Developer, 2+ yrs MERN (incl. internships), 1+ yr .NET Core; skilled in scalable web apps, REST APIs, MongoDB, MySQL, SSMS, client interaction, leadership, writing, public speaking.

EXPERIENCE:
- Apprido Solution — MERN Developer (Full-time, Remote) | Jun 2026–Present: React.js, Node.js, Express.js, MongoDB, REST APIs, client interaction.
- PiZone Infotech Solution Pvt. Ltd — FullStack Dev / Software Engineer (Full-time, OnSite) | Mar 2025–May 2026 (Letter: DOJ 10 Mar 2025, DOL 29 May 2026, issued 01 Jun 2026 by Kopal Agarwal HR; offices USA/Sri Ganganagar/Jaipur): Angular, C# .NET Core Web APIs, debugging, optimization, SQL Server.
- urbanchat — FullStack Dev (Full-time, Remote) | Oct 2024–Jan 2025: UI optimization, REST APIs, WebSocket real-time posts/threads.
Internships (3 total): PiZone Infotech ×2 (May 2023+), urbanchat ×1 (Sep 2023).

SKILLS: C#, JS, TS, SQL | React, Angular, .NET Core Web API, Node, Express | GIT, MySQL, SSMS, MongoDB | OpenAI API, WebSockets, Web Crawling, REST | Leadership, Writing, Public Speaking.

PROJECTS (5 LIVE):
1. Flex / One Software ERM (Angular, .NET Core, SSMS, C#, TS): https://one-software.com/ — hospital/org data management.
2. Urbanchat / Vokari AI (MERN, OpenAI, Web Crawling): https://vokari.co/ — AI calling/chat booking agents + web crawlers.
3. Alcokab (MERN, Tailwind): https://www.alcokab.com/ — luxury perfume e-commerce.
4. TRF Scan (MERN, AI Automation, GCP Cloud Run): https://trf-scan-502179242829.asia-south1.run.app/ — end-to-end automation built at Apprido.
5. Infinity Byte (Next.js, TS, Tailwind, Vercel): https://infinity-byte-1ort.vercel.app/ — freelance studio & pricing.

EDUCATION & MARKSHEETS:
- B.Tech CSE, BTU Bikaner (Surendera Group of Institutions, Sri Ganganagar, 2022–2026): Roll 22ESUCS004, Enr 22E1SUCSM10P004, S.No 25383121, 168 credits, Final CGPA 8.82/10 (~83.79%), First Division With Distinction, Issued 28-05-2026 (Exam Jun-26). 8th Sem: Transp Safety B+(3), Seminar A++(2), Project-II A++(4), SODECA A++(2). Sem SGPA/CGPA: I 8.43/8.43(21cr,177pts), II 9.05/8.74(21cr,190pts), III 8.86/8.79(25cr,221.5pts), IV 8.56/8.73(25cr,214pts), V 8.54/8.69(26cr,222pts), VI 8.73/8.70(24cr,209.5pts), VII 9.47/8.77(15cr,142pts), VIII 9.46/8.82(11cr,104pts).
- 12th RBSE Science (July 2021, Issued 24-07-2021): Seth GLB SD SR SS SGNR, Roll 1705520, Doc 0906979, Ref 0192629, Centre 24006. Hindi 95, Eng 95, Phys 97D (Th53+Sess14+Pr30), Chem 97D (53+14+30), Maths 95D. Add: SOC.SER.PLAN 100/100 (A). Total 479/500 = 95.80%, First Div.
- 11th Dept of Ed Rajasthan (2019–20, XI B, Declared 10/04/2020): Seth G.L. Bihani S.D. Sr Sec SGNR, Roll 11202, SR 35850. Hindi 91, Eng 90, Phys 85, Chem 88, Maths 90. Total 444/500 = 88.80%, First Div, Rank 3, Attendance 150/190. Jeevan Kaushal 84/100 (A).
- 10th RBSE (Mar 2019, Issued 03-06-2019): Shri Girdhari Lal Model SR SS Hanumannagar SGNR, Roll 2147956, Doc 0766156, Ref 0829290, Centre 24022. Hindi 94D, Eng 87D, Sci 86D, S.Sc 80D, Maths 80D, Punjabi 92D. Add: SUP 84, FIT 96, SUPW A, Phys&Health 98, Art A. Total 519/600 = 86.50%, First Div.
- 9th (2017–18, 9 'A', Declared 30-04-2018): Shri Girdhari Lal Sr Sec 5-E Chhoti SGNR, Roll 907, SR 2152. Out of 200: Hindi 175D (83+92), Eng 172D (81+91), Punjabi 176D (87+89), Sci 168D (81+87), S.Sc 186D (94+92), Maths 181D (93+88). Total 1058/1200 = 88.17%, First Div, Rank 2. Add: SUP 180(A), Phys&Health 184(A), FIT 193(A), SUPW 94/100(A), Art 95/100(A).
- 8th Board (2016–17, Issued 07-06-2017): Pvt Shri Girdharilal M Sen Sec 5-E Chhoti, Cert 0226186, Entry 0009, Enr 0946699, Centre 24129, UDISE 8010118709. Hindi A+, Eng A, Sci A, S.Sc B, Maths A, Punjabi A+. Overall Grade A. Work Exp/Health&PE/Art: all A+.
- 7th (self-reported): 91%.
- NDA Exam (2021): Appeared.

CERTIFICATES & SPORTS:
- RS-CIT: 75/100 marks (no image yet).
- SGI Certificate of Merit (2024–25, dated 20/03/2025): Cricket & Kabbadi; led college Cricket team for 2 years; SODECA A++.
- Domino's Junior Pizza Maker Certificate (10-12-2022): Jubilant FoodWorks college store training, signed by Store Manager.
- Bhartiya Sanskriti Gyan Pariksha (2016–17, Class 8): Gayatri Teerth Shantikunj Haridwar, Roll 2842, Ref 0581/9, Best Category (श्रेष्ठ, 51–80 marks), Head: Shailbala Pandya.

GITHUB REPOS (https://github.com/deepu-paswan-1123/<name>):
${PUBLIC_GITHUB_REPOS.map((r) => `${r.name}(${r.lang}):${r.desc}`).join(" | ")}
`;

export const GROK_STORAGE_KEY = "deepu_ai_grok_api_key";

export function getActiveApiKey(overrideKey?: string): string {
  if (overrideKey && overrideKey.trim()) return overrideKey.trim();
  if (typeof window !== "undefined") {
    const saved = window.localStorage.getItem(GROK_STORAGE_KEY);
    if (saved && saved.trim()) return saved.trim();
  }
  return (process.env.NEXT_PUBLIC_GROK_API_KEY || "").trim();
}

/**
 * Transcribe recorded audio using Groq Whisper (auto-detects Hindi, English, and Hinglish accurately).
 * Uses user's browser key if supplied, otherwise calls the secure server-side /api/transcribe proxy on Vercel.
 */
export async function transcribeAudioWithGroq(
  audioBlob: Blob,
  langHint?: "hi" | "en",
  overrideKey?: string
): Promise<string> {
  const apiKey = getActiveApiKey(overrideKey);
  const ext = audioBlob.type.includes("mp4")
    ? "mp4"
    : audioBlob.type.includes("ogg")
    ? "ogg"
    : "webm";

  const formData = new FormData();
  formData.append("file", audioBlob, `recording.${ext}`);
  if (langHint) {
    formData.append("language", langHint);
  }

  // Direct call only when user provides their own Groq key in browser
  if (apiKey && apiKey.startsWith("gsk_")) {
    formData.append("model", "whisper-large-v3-turbo");
    formData.append(
      "prompt",
      "Deepu Paswan, B.Tech, CGPA, 10th, 12th, marksheet, PiZone, Urbanchat, Apprido, MERN, .NET Core, Hindi and English."
    );

    const response = await fetch(
      "https://api.groq.com/openai/v1/audio/transcriptions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
        },
        body: formData,
      }
    );

    if (!response.ok) {
      const errText = await response.text().catch(() => "");
      throw new Error(
        `Transcription failed (${response.status}): ${errText.slice(0, 180) || response.statusText}`
      );
    }

    const data = await response.json();
    return (data?.text || "").trim();
  }

  // Secure server-side proxy on Vercel / local Next.js server (zero key exposed in browser!)
  if (BASE_PATH === "") {
    const response = await fetch("/api/transcribe", {
      method: "POST",
      body: formData,
    });
    if (!response.ok) {
      const errText = await response.text().catch(() => "");
      throw new Error(
        `Transcription failed (${response.status}): ${errText.slice(0, 180) || response.statusText}`
      );
    }
    const data = await response.json();
    return (data?.text || "").trim();
  }

  throw new Error("Groq API key required for Whisper transcription.");
}

export async function askDeepuGrokAI(
  userQuery: string,
  history: ChatTurn[] = [],
  overrideKey?: string
): Promise<AIResponse> {
  const browserKey =
    overrideKey?.trim() ||
    (typeof window !== "undefined"
      ? (window.localStorage.getItem(GROK_STORAGE_KEY) || "").trim()
      : "");

  // When no browser BYO key is set, prefer the secure server-side /api/ai route on Vercel / localhost
  if (!browserKey && BASE_PATH === "") {
    let shouldRethrow = false;
    try {
      const proxyRes = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: userQuery, history: history.slice(-6) }),
      });
      if (proxyRes.ok) {
        const proxyData = await proxyRes.json();
        if (typeof proxyData?.answer === "string" && proxyData.answer.trim()) {
          return {
            answer: proxyData.answer.trim(),
            category: "general",
            confidence: 0.99,
            source: proxyData.source === "groq" ? "groq" : "grok",
          };
        }
      } else if (proxyRes.status !== 404 && proxyRes.status !== 503) {
        const errData = await proxyRes.json().catch(() => ({}));
        shouldRethrow = true;
        throw new Error(errData?.error || `API error (${proxyRes.status})`);
      }
    } catch (err) {
      if (shouldRethrow) {
        throw err;
      }
      // Fall through to local KB only if static host or server route unavailable (404/503/network)
    }
  }

  const apiKey = browserKey || getActiveApiKey(overrideKey);

  // If no API key is configured, use the strict local knowledge base fallback
  if (!apiKey) {
    return {
      ...queryDeepuAI(userQuery),
      source: "local",
    };
  }

  // Auto-detect provider: gsk_... => Groq API, xai-... => xAI Grok API
  const isGroq = apiKey.startsWith("gsk_");
  const baseUrl = isGroq
    ? "https://api.groq.com/openai/v1"
    : "https://api.x.ai/v1";
  const endpoint =
    process.env.NEXT_PUBLIC_GROK_API_URL || `${baseUrl}/chat/completions`;
  const modelsEndpoint = endpoint.replace(/\/chat\/completions\/?$/, "/models");

  const defaultModel =
    process.env.NEXT_PUBLIC_GROK_MODEL ||
    (isGroq ? "llama-3.1-8b-instant" : "grok-2-latest");

  const apiMessages = [
    { role: "system", content: DEEPU_SYSTEM_PROMPT },
    ...history.slice(-10),
    { role: "user", content: userQuery },
  ];

  const callChat = async (modelId: string) =>
    fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: modelId,
        messages: apiMessages,
        temperature: 0.2,
        max_tokens: 600,
      }),
    });

  let response = await callChat(defaultModel);
  let errText = "";

  // If the account does not have access to the default model (404 model_not_found),
  // dynamically query /models and retry with the best available chat model.
  if (response.status === 404) {
    errText = await response.text().catch(() => "");
    if (errText.includes("model_not_found") || errText.includes("does not exist")) {
      const modelsRes = await fetch(modelsEndpoint, {
        headers: { Authorization: `Bearer ${apiKey}` },
      });
      if (modelsRes.ok) {
        const modelsData = await modelsRes.json();
        const available: string[] = (modelsData?.data || [])
          .map((m: { id?: string }) => m.id || "")
          .filter(
            (id: string) =>
              id &&
              !/whisper|tts|orpheus|guard|embed|playai|audio|speech|moderation/i.test(
                id
              )
          );

        const preferred = available.find((id) =>
          /gpt-oss-120b|llama-3\.3|llama-3\.1-8b|gpt-oss-20b|qwen|mixtral|gemma|grok-3|grok-2|grok/i.test(
            id
          )
        );
        const fallbackModel = preferred || available[0];

        if (fallbackModel) {
          response = await callChat(fallbackModel);
          errText = "";
        }
      }
    }
  }

  if (!response.ok) {
    if (!errText) {
      errText = await response.text().catch(() => "");
    }
    throw new Error(
      `API error (${response.status}): ${errText.slice(0, 240) || response.statusText}`
    );
  }

  const data = await response.json();
  const content: string =
    data?.choices?.[0]?.message?.content?.trim() || "No, I have no knowledge about it.";

  return {
    answer: content,
    category: "general",
    confidence: 0.99,
    source: isGroq ? "groq" : "grok",
  };
}

export function queryDeepuAI(userQuery: string): AIResponse {
  const query = userQuery.toLowerCase().trim();

  // 1. Photo / Image request
  if (
    query.includes("photo") ||
    query.includes("image") ||
    query.includes("picture") ||
    query.includes("pic") ||
    query.includes("face") ||
    query.includes("selfie")
  ) {
    return {
      category: "general",
      confidence: 0.96,
      source: "local",
      answer: `Here is **Deepu Paswan's profile photo**:\n\n![Deepu Paswan](${BASE_PATH}/profile.png)`,
      quickSuggestions: [
        "What is Deepu's tech stack?",
        "What is his work experience?",
        "How do I contact Deepu?",
      ],
    };
  }

  // 1b. Marksheets / 10th / 12th / Experience letter / Merit certificate requests
  if (query.includes("10th") || query.includes("secondary") || query.includes("matric")) {
    return {
      category: "education",
      confidence: 0.98,
      source: "local",
      answer: `**10th Secondary Examination — 2019 (RBSE, Ajmer)**\n\n• **Marks:** 519 / 600 (**86.50%**, FIRST DIVISION)\n• **Roll No.:** 2147956 | **School:** Shri Girdhari Lal Model SR SS, Hanumannagar, Sri Ganganagar\n• **Subjects:** Hindi 94, English 87, Science 86, Social Science 80, Mathematics 80, Punjabi 92\n• **Additional:** FIT 96, Physical & Health Ed. 98, Soc. Useful Schemes 84\n\n![10th Secondary Marksheet (RBSE 2019)](${BASE_PATH}/documents/10th-marksheet-2019.jpg)`,
    };
  }
  if (query.includes("12th") || query.includes("senior secondary")) {
    return {
      category: "education",
      confidence: 0.98,
      source: "local",
      answer: `**12th Senior Secondary Examination — 2021 (RBSE, Ajmer — Science)**\n\n• **Marks:** 479 / 500 (**95.80%**, FIRST DIVISION)\n• **Roll No.:** 1705520 | **School:** Seth GLB SD SR SS, Sri Ganganagar\n• **Subjects:** Physics 97, Chemistry 97, Mathematics 95, Hindi 95, English 95\n• **Additional:** SOC.SER.PLAN. G.I.A.I-II — 100 / 100 (Grade A)\n\n![12th Senior Secondary Marksheet (RBSE 2021)](${BASE_PATH}/documents/12th-marksheet-2021.jpg)`,
    };
  }
  if (query.includes("marksheet") || query.includes("transcript") || query.includes("8th sem")) {
    return {
      category: "education",
      confidence: 0.98,
      source: "local",
      answer: `**B.Tech 8th Semester Marksheet (BTU, Bikaner)**\n\n• **Roll No.:** 22ESUCS004 | **Enrollment:** 22E1SUCSM10P004\n• **Final CGPA:** **8.82 / 10** (~**83.79%** using \`CGPA × 9.5\`) | **First Division With Distinction**\n• **Total Credits:** 168 | **2022–2026**\n\n![B.Tech 8th Semester Marksheet (BTU)](${BASE_PATH}/documents/btech-marksheet-8th-sem.jpg)\n\n![12th Senior Secondary Marksheet (RBSE 2021)](${BASE_PATH}/documents/12th-marksheet-2021.jpg)\n\n![10th Secondary Marksheet (RBSE 2019)](${BASE_PATH}/documents/10th-marksheet-2019.jpg)`,
    };
  }
  if (query.includes("experience letter") || query.includes("relieving")) {
    return {
      category: "experience",
      confidence: 0.98,
      source: "local",
      answer: `**PiZone Infotech Solution Pvt. Ltd — Experience Letter**\n\n• **Designation:** Software Engineer\n• **Joining:** 10 March 2025 | **Leaving:** 29 May 2026\n• **Issued:** 01 June 2026 by Kopal Agarwal (Sr Manager - HR)\n\n![PiZone Infotech Experience Letter](${BASE_PATH}/documents/pizone-experience-letter.jpg)`,
    };
  }
  if (query.includes("cricket") || query.includes("kabbadi") || query.includes("sport") || query.includes("merit")) {
    return {
      category: "general",
      confidence: 0.97,
      source: "local",
      answer: `**SGI Certificate of Merit (2024–2025)**\n\n• Awarded to **Deepu** (B.Tech IIIrd Year) for outstanding performance in **Cricket** and **Kabbadi**.\n• **Date:** 20/03/2025 — Surendera Group of Institutions, Sri Ganganagar\n\n![SGI Certificate of Merit (Cricket & Kabbadi 2025)](${BASE_PATH}/documents/merit-certificate-2025.jpg)`,
    };
  }

  // 1c. RS-CIT / NDA / School history (7th, 8th, 9th, 11th) / Internships count
  if (query.includes("rscit") || query.includes("rs-cit") || query.includes("rs cit")) {
    return {
      category: "general",
      confidence: 0.96,
      source: "local",
      answer: `**RS-CIT Certification**\n\n• Completed **RS-CIT** with **75 / 100 marks**.\n• *(Certificate image has not been uploaded yet.)*`,
    };
  }
  if (query.includes("nda")) {
    return {
      category: "general",
      confidence: 0.96,
      source: "local",
      answer: `**Competitive Examination**\n\n• Deepu appeared for the **NDA (National Defence Academy) Examination in 2021**.`,
    };
  }
  if (query.includes("domino") || query.includes("pizza")) {
    return {
      category: "general",
      confidence: 0.97,
      source: "local",
      answer: `**Domino's Junior Pizza Maker Certificate (10-12-2022)**\n\n• Awarded to **Deepu** by **Domino's Pizza / Jubilant FoodWorks** during college training.\n• Hands-on store experience: dough flipping, tomato sauce, cheese & toppings.\n• **Date:** 10 December 2022 (signed by Store Manager)\n\n![Domino's Junior Pizza Maker Certificate (2022)](${BASE_PATH}/documents/dominos-certificate-2022.jpg)`,
    };
  }
  if (
    query.includes("sanskriti") ||
    query.includes("gyan") ||
    query.includes("gyanpeeth") ||
    query.includes("bsgp") ||
    query.includes("shantikunj") ||
    query.includes("gayatri")
  ) {
    return {
      category: "general",
      confidence: 0.97,
      source: "local",
      answer: `**Bhartiya Sanskriti Gyan Pariksha (2016–17, Class 8)**\n\n• **Roll No.:** 2842 | **Ref:** 0581 / 9\n• **Position:** **Best Category (श्रेष्ठ श्रेणी — 51–80 marks)**\n• **Organizer:** Gayatri Teerth, Shantikunj, Haridwar (Akhil Vishwa Gayatri Pariwar)\n\n![Bhartiya Sanskriti Gyan Pariksha Certificate (2016-17)](${BASE_PATH}/documents/bhartiya-sanskriti-certificate-2017.jpg)`,
    };
  }
  if (query.includes("11th") || query.includes("xi ")) {
    return {
      category: "education",
      confidence: 0.98,
      source: "local",
      answer: `**11th Class Progress Report — 2019–20 (Class XI B)**\n\n• **Marks:** 444 / 500 (**88.80%**, First Division, **Rank 3**)\n• **Roll No.:** 11202 | **S.R. No.:** 35850 | **School:** Seth G.L. Bihani S.D. Sr. Sec. School, Sri Ganganagar\n• **Subjects:** Hindi 91, English 90, Maths 90, Chemistry 88, Physics 85\n• **Jeevan Kaushal:** 84 / 100 (**Grade A**) | **Attendance:** 150 / 190 | **Declared:** 10/04/2020\n\n![11th Senior Secondary Marksheet (2020)](${BASE_PATH}/documents/11th-marksheet-2020.jpg)`,
    };
  }
  if (query.includes("9th") || query.includes("ix ")) {
    return {
      category: "education",
      confidence: 0.98,
      source: "local",
      answer: `**9th Class Progress Report — 2017–18 (Class 9 'A')**\n\n• **Marks:** 1058 / 1200 (**88.17%**, First Division, **Rank 2**)\n• **Roll No.:** 907 | **S.R. No.:** 2152 | **School:** Shri Girdhari Lal Sr. Sec. School, SGNR\n• **Subjects (out of 200):** Social Science 186D, Maths 181D, Punjabi 176D, Hindi 175D, English 172D, Science 168D\n• **Additional:** FIT 193/200 (A), Health & PE 184/200 (A), SUP 180/200 (A), SUPW 94/100 (A), Art Ed. 95/100 (A)\n• **Declared:** 30-04-2018\n\n![9th Secondary Marksheet (2018)](${BASE_PATH}/documents/9th-marksheet-2018.jpg)`,
    };
  }
  if (query.includes("8th") && !query.includes("sem")) {
    return {
      category: "education",
      confidence: 0.98,
      source: "local",
      answer: `**8th Board Elementary Education Certificate — 2016–17**\n\n• **Overall Grade:** **A** | **Cert. No.:** 0226186 | **Enrollment:** 0946699 | **Issue Date:** 07-06-2017\n• **Subjects:** Hindi A+, Punjabi A+, English A, Science A, Maths A, Social Science B\n• **Co-Curricular:** Work Experience A+, Health & Physical Ed. A+, Art Education A+\n\n![8th Board Elementary Education Certificate (2017)](${BASE_PATH}/documents/8th-marksheet-2017.jpg)`,
    };
  }
  if (query.includes("7th")) {
    return {
      category: "education",
      confidence: 0.96,
      source: "local",
      answer: `**School Academic History (Deepu Paswan)**\n\n• **Class 7th:** **91%**\n• **Class 8th:** **Overall Grade A** (Cert. No. 0226186)\n• **Class 9th:** **88.17%** (1058/1200, Rank 2)\n• **Class 10th:** **86.50%** (519/600, RBSE 2019)\n• **Class 11th:** **88.80%** (444/500, Rank 3)\n• **Class 12th:** **95.80%** (479/500, RBSE 2021 Science)`,
    };
  }

  // 2. Contact / Hire / Phone / Email / LinkedIn / Portfolio
  if (
    query.includes("contact") ||
    query.includes("hire") ||
    query.includes("email") ||
    query.includes("phone") ||
    query.includes("mobile") ||
    query.includes("number") ||
    query.includes("reach") ||
    query.includes("call") ||
    query.includes("linkedin") ||
    query.includes("portfolio") ||
    query.includes("connect")
  ) {
    return {
      category: "contact",
      confidence: 0.98,
      source: "local",
      answer: `You can connect with **Deepu Paswan** directly via:

• **Email**: [${RESUME_KNOWLEDGE_BASE.email}](mailto:${RESUME_KNOWLEDGE_BASE.email})
• **Mobile**: [${RESUME_KNOWLEDGE_BASE.phone}](tel:${RESUME_KNOWLEDGE_BASE.phone})
• **LinkedIn**: [linkedin.com/in/deepu-paswan-6b7532294](${RESUME_KNOWLEDGE_BASE.linkedin})
• **GitHub**: [github.com/deepu-paswan-1123](${RESUME_KNOWLEDGE_BASE.github})
• **Portfolio**: [${RESUME_KNOWLEDGE_BASE.portfolio}](${RESUME_KNOWLEDGE_BASE.portfolio})
• **Location**: ${RESUME_KNOWLEDGE_BASE.location}`,
      quickSuggestions: [
        "What is Deepu's tech stack?",
        "Show Deepu's GitHub repos",
        "What is his work experience?",
      ],
    };
  }

  // 2. GitHub repositories
  if (query.includes("github") || query.includes("repo") || query.includes("repository")) {
    const featured = PUBLIC_GITHUB_REPOS.slice(0, 10)
      .map((r) => `• **[${r.name}](https://github.com/deepu-paswan-1123/${r.name})** (\`${r.lang}\`) — ${r.desc}`)
      .join("\n");
    return {
      category: "github",
      confidence: 0.97,
      source: "local",
      answer: `**Deepu Paswan's Public GitHub Repositories** ([github.com/deepu-paswan-1123](${RESUME_KNOWLEDGE_BASE.github})):\n\n${featured}\n\nPlus ${PUBLIC_GITHUB_REPOS.length - 10} more public repositories covering React, Node.js, chat apps, UI builds, and C++ DSA.`,
      quickSuggestions: [
        "Tell me about the Urbanchat AI project",
        "Explain the Flex ERM project",
        "How do I contact Deepu?",
      ],
    };
  }

  // 3. Urbanchat / AI Project / Web Crawling / OpenAI
  if (
    query.includes("urbanchat") ||
    query.includes("ai project") ||
    query.includes("openai") ||
    query.includes("booking") ||
    query.includes("crawler") ||
    query.includes("calling agent") ||
    query.includes("chat agent")
  ) {
    const project = RESUME_KNOWLEDGE_BASE.projects.find((p) => p.name.includes("URBANCHAT")) || RESUME_KNOWLEDGE_BASE.projects[1];
    return {
      category: "projects",
      confidence: 0.96,
      source: "local",
      answer: `**${project.name}** is an AI-based communication and booking platform:

• Developed AI-based calling/chat agents for automated client interaction and meeting scheduling.
• Built integrated web crawlers to extract data and embed intelligent chat agents into external websites.
• Implemented scalable backend services and responsive UI with real-time communication.
• **Tech Stack**: \`MongoDB\`, \`Express.js\`, \`React.js\`, \`Node.js\`, \`OpenAI API\`, \`Web Crawling\`, \`JavaScript\`, \`HTML\`, \`CSS\`.`,
      quickSuggestions: [
        "Explain the Flex ERM project",
        "What is his work experience?",
        "How do I contact Deepu?",
      ],
    };
  }

  // 4. Flex Project / Enterprise Resource Management / Hospital System
  if (
    query.includes("flex") ||
    query.includes("erm") ||
    query.includes("hospital") ||
    query.includes("enterprise") ||
    query.includes("management system")
  ) {
    const project = RESUME_KNOWLEDGE_BASE.projects.find((p) => p.name.includes("FLEX")) || RESUME_KNOWLEDGE_BASE.projects[0];
    return {
      category: "projects",
      confidence: 0.96,
      source: "local",
      answer: `**${project.name}** is an enterprise-level application for hospitals and large organizations:

• Developed responsive front-end modules using **Angular**.
• Built scalable RESTful APIs using **C# & .NET Core Web API**.
• Handled database design and operations using **SQL Server (SSMS)**.
• **Tech Stack**: \`Angular\`, \`.NET Core Web API\`, \`SQL Server (SSMS)\`, \`C#\`, \`TypeScript\`, \`HTML\`, \`CSS\`.`,
      quickSuggestions: [
        "Tell me about the Urbanchat AI project",
        "What is Deepu's tech stack?",
        "What is his education & GPA?",
      ],
    };
  }

  // 5. Work Experience
  if (
    query.includes("experience") ||
    query.includes("company") ||
    query.includes("companies") ||
    query.includes("work") ||
    query.includes("apprido") ||
    query.includes("pizone") ||
    query.includes("job") ||
    query.includes("role")
  ) {
    return {
      category: "experience",
      confidence: 0.96,
      source: "local",
      answer: `**Deepu Paswan's Work Experience** (2+ yrs MERN stack, 1+ yr .NET Core):

1. **Apprido Solution** *(Remote)* — **MERN Developer (Full-time)** | *June 2026 – Present*
   • Built React.js UIs, Node.js/Express REST APIs, MongoDB modeling, and client collaboration.

2. **Pizone Infotech** *(OnSite)* — **FullStack Developer (Full-time)** | *March 2025 – May 2026*
   • Angular front-end, C# & .NET Core RESTful APIs, debugging & API optimization.

3. **urbanchat** *(Remote)* — **FullStack Developer (Full-time)** | *October 2024 – Jan 2025*
   • UI optimization, REST API integration, and WebSocket real-time post/thread updates.`,
      quickSuggestions: [
        "What is Deepu's tech stack?",
        "What is his education & GPA?",
        "How do I contact Deepu?",
      ],
    };
  }

  // 6. Skills / Tech Stack
  if (
    query.includes("skill") ||
    query.includes("tech") ||
    query.includes("stack") ||
    query.includes("language") ||
    query.includes("framework") ||
    query.includes("react") ||
    query.includes("angular") ||
    query.includes(".net") ||
    query.includes("node") ||
    query.includes("c#") ||
    query.includes("mongo") ||
    query.includes("sql") ||
    query.includes("database") ||
    query.includes("tool")
  ) {
    return {
      category: "skills",
      confidence: 0.97,
      source: "local",
      answer: `**Deepu Paswan's Skills Summary**:

• **Languages**: \`C#\`, \`JavaScript\`, \`TypeScript\`, \`SQL\`
• **Frameworks**: \`React.js\`, \`Angular\`, \`.NET Core Web API\`, \`Node.js\`, \`Express.js\`
• **Tools & Databases**: \`GIT\`, \`MySQL\`, \`SSMS (SQL Server)\`, \`MongoDB\`
• **AI & Real-Time**: \`OpenAI API\`, \`WebSockets\`, \`Web Crawling\`
• **Soft Skills**: \`Leadership\`, \`Writing\`, \`Public Speaking\``,
      quickSuggestions: [
        "Explain the Flex ERM project",
        "Tell me about the Urbanchat AI project",
        "Show Deepu's GitHub repos",
      ],
    };
  }

  // 7. Education / College / Degree / GPA / Percentage
  if (
    query.includes("education") ||
    query.includes("college") ||
    query.includes("university") ||
    query.includes("degree") ||
    query.includes("gpa") ||
    query.includes("cgpa") ||
    query.includes("percentage") ||
    query.includes("percent") ||
    query.includes("study") ||
    query.includes("graduation") ||
    query.includes("b.tech") ||
    query.includes("btech") ||
    query.includes("bachelor")
  ) {
    const edu = RESUME_KNOWLEDGE_BASE.education;
    return {
      category: "education",
      confidence: 0.96,
      source: "local",
      answer: `**Education**:

• **Degree**: ${edu.degree}
• **Institution**: **${edu.institution}**, ${edu.location}
• **Duration**: ${edu.period}
• **CGPA**: **${edu.gpa}** (approx. **83.4%** using the standard \`CGPA × 9.5\` conversion; exact percentage depends on university formula)`,
      quickSuggestions: [
        "What certifications does Deepu have?",
        "What is his work experience?",
        "How do I contact Deepu?",
      ],
    };
  }

  // 8. Certifications
  if (
    query.includes("cert") ||
    query.includes("credential") ||
    query.includes("internship")
  ) {
    return {
      category: "general",
      confidence: 0.95,
      source: "local",
      answer: `**Certifications**:

• **Pizone Internship Certificate** — May 2023
• **Urbanchat Internship Certificate** — September 2023`,
      quickSuggestions: [
        "What is Deepu's tech stack?",
        "What is his education & GPA?",
        "How do I contact Deepu?",
      ],
    };
  }

  // 9. Brief intro / summary greetings
  if (
    query === "hi" ||
    query === "hello" ||
    query === "hey" ||
    query.includes("who is deepu") ||
    query.includes("about deepu") ||
    query.includes("summary") ||
    query.includes("introduce")
  ) {
    return {
      category: "general",
      confidence: 0.92,
      source: "local",
      answer: `**Deepu Paswan** is a Full-Stack Developer with **2+ years of experience** in the MERN stack (including internship) and **1+ year in .NET Core**. Skilled in building scalable web applications, responsive UIs, and RESTful APIs using MongoDB, MySQL, and SQL Server (SSMS).`,
      quickSuggestions: [
        "What is Deepu's tech stack?",
        "What is his work experience?",
        "Show Deepu's GitHub repos",
        "How do I contact Deepu?",
      ],
    };
  }

  // Strict unknown answer as requested
  return {
    category: "general",
    confidence: 0,
    source: "local",
    answer: "No, I have no knowledge about it.",
    quickSuggestions: [
      "What is Deepu's tech stack?",
      "What is his work experience?",
      "Show Deepu's GitHub repos",
      "How do I contact Deepu?",
    ],
  };
}
