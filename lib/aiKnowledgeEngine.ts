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

STRICT RULES:
1. Answer questions using the verified information provided below about Deepu Paswan, and you MAY perform straightforward calculations directly from verified facts (for example, converting his official final CGPA 8.82 to an approximate percentage using CGPA × 9.5 = 83.79%, clearly noting it is an estimate depending on university formula).
2. If the user asks ANY question about Deepu Paswan that is NOT covered by the verified facts below (such as salary, hobbies not listed, unlisted companies), respond clearly with:
   "No, I have no knowledge about it."
3. Do NOT invent or fabricate facts.
4. DOCUMENT & IMAGE EMBEDDING RULES — Whenever the user asks to see any of these images/documents, ALWAYS include the exact Markdown image line on its own line:
   - Profile photo/picture:
     ![Deepu Paswan](${BASE_PATH}/profile.png)
   - B.Tech 8th Semester / College / Degree Marksheet:
     ![B.Tech 8th Semester Marksheet (BTU)](${BASE_PATH}/documents/btech-marksheet-8th-sem.jpg)
   - 10th / Secondary / Matric Marksheet (2019):
     ![10th Secondary Marksheet (RBSE 2019)](${BASE_PATH}/documents/10th-marksheet-2019.jpg)
   - 12th / Senior Secondary Marksheet (2021):
     ![12th Senior Secondary Marksheet (RBSE 2021)](${BASE_PATH}/documents/12th-marksheet-2021.jpg)
   - 11th / Class 11 Marksheet (2019-20):
     ![11th Senior Secondary Marksheet (2020)](${BASE_PATH}/documents/11th-marksheet-2020.jpg)
   - 9th / Class 9 Marksheet (2017-18):
     ![9th Secondary Marksheet (2018)](${BASE_PATH}/documents/9th-marksheet-2018.jpg)
   - 8th / Class 8 Board Certificate (2016-17):
     ![8th Board Elementary Education Certificate (2017)](${BASE_PATH}/documents/8th-marksheet-2017.jpg)
   - Sports / Merit / Cricket / Kabbadi Certificate:
     ![SGI Certificate of Merit (Cricket & Kabbadi 2025)](${BASE_PATH}/documents/merit-certificate-2025.jpg)
   - PiZone Experience Letter:
     ![PiZone Infotech Experience Letter](${BASE_PATH}/documents/pizone-experience-letter.jpg)
   - Domino's Junior Pizza Maker Training Certificate (10-12-2022):
     ![Domino's Junior Pizza Maker Certificate (2022)](${BASE_PATH}/documents/dominos-certificate-2022.jpg)
   - Bhartiya Sanskriti Gyan Pariksha Certificate (Class 8, 2016-17):
     ![Bhartiya Sanskriti Gyan Pariksha Certificate (2016-17)](${BASE_PATH}/documents/bhartiya-sanskriti-certificate-2017.jpg)
5. LANGUAGE RULE: Always reply in the SAME language the user asks in — if they ask in Hindi (Devanagari) or Hinglish, reply naturally in Hindi/Hinglish; if they ask in English, reply in English.
6. Keep replies clear, friendly, well-formatted with concise bullet points when helpful, and use Markdown bolding/links where appropriate.

=== VERIFIED PROFILE: DEEPU PASWAN ===
Name: ${RESUME_KNOWLEDGE_BASE.name} (listed as "DEEPU" on official academic marksheets)
Father's Name: Chander Bhan
Mother's Name: Sunita
Date of Birth: 07-10-2003 (Seventh October Two Thousand Three)
Title: ${RESUME_KNOWLEDGE_BASE.title}
Location: ${RESUME_KNOWLEDGE_BASE.location} (Sri Ganganagar, Rajasthan)
Email: ${RESUME_KNOWLEDGE_BASE.email}
Mobile / Phone: ${RESUME_KNOWLEDGE_BASE.phone}
GitHub: ${RESUME_KNOWLEDGE_BASE.github}
LinkedIn: ${RESUME_KNOWLEDGE_BASE.linkedin}
Portfolio: dp-portfolio (${RESUME_KNOWLEDGE_BASE.portfolio})
Profile Photo: ${BASE_PATH}/profile.png
Summary: Full-Stack Developer with 2+ years of experience in the MERN stack (including internship) and 1+ year in .NET Core. Skilled in building scalable web applications, responsive UIs, and RESTful APIs. Proficient in MongoDB and MySQL with strong full-stack development expertise.
Communication & Collaboration: Verified strengths include Client Interaction (gathering requirements, providing updates, delivering aligned solutions), Technical Leadership, Writing, Public Speaking, and cross-functional team collaboration.

=== EXPERIENCE ===
1. Apprido Solution — MERN Developer (Full-time), Remote | June 2026 - Present
   - Frontend Development: Developed responsive and user-friendly interfaces using React.js, enhancing overall user experience.
   - Backend Development: Built and maintained RESTful APIs using Node.js and Express.js, ensuring efficient application functionality.
   - Database Management: Worked with MongoDB for data modeling, query optimization, and application scalability.
   - Client Interaction: Collaborated with clients to gather requirements, provide updates, and deliver solutions aligned with business needs.

2. Pizone Infotech — FullStack Developer (Full-time), OnSite | March 2025 - May 2026
   - Frontend Development (Angular): Developed and enhanced responsive user interfaces using Angular, improving user experience and application performance.
   - Backend Development (C# & .NET Core): Worked on RESTful API development and integration using C# and .NET Core, ensuring secure and scalable data communication.
   - Debugging & Performance Optimization: Identified and resolved application bugs, optimized API responses, and improved system stability across frontend and backend modules.
   - UI & Feature Enhancement: Collaborated with cross-functional teams to enhance existing features and implement new functionalities based on business requirements.

3. urbanchat — FullStack Developer (Full-time), Remote | October 2024 - Jan 2025
   - UI Enhancement & Performance Optimization: Redesigned and optimized the user interface to improve API response handling and enhance overall user experience, reducing load time and improving responsiveness.
   - API Development & Integration: Developed and integrated RESTful APIs to enable seamless communication between frontend and backend services, ensuring efficient data flow and system scalability.
   - Real-Time Features: WebSocket-based real-time updates for posts and threads to ensure low-latency communication and live content synchronization.

=== SKILLS SUMMARY ===
Languages: C#, JavaScript, TypeScript, SQL
Frameworks: React.js, Angular, .NET Core Web API, Node.js, Express.js
Tools & Databases: GIT, MySQL, SSMS (SQL Server), MongoDB
AI & Real-Time: OpenAI API, WebSockets, Web Crawling, RESTful APIs
Soft Skills: Leadership, Writing, Public Speaking

=== KEY PROJECTS (5 LIVE PRODUCTION PROJECTS) ===
1. Flex – One Software / Enterprise Resource Management System (Angular, .NET Core Web API) — Live: https://one-software.com/
   - Enterprise-level application for managing data and operations of hospitals and large organizations.
   - Developed responsive front-end modules using Angular and scalable RESTful APIs with .NET Core.
   - Handled database design and operations using SQL Server (SSMS), ensuring efficient data management and system performance.
   - Tech: Angular, .NET Core Web API, SQL Server (SSMS), C#, TypeScript, HTML, CSS

2. Urbanchat / Vokari – AI-Based Communication & Booking Platform (MERN Stack, OpenAI Integration) — Live: https://vokari.co/
   - AI-powered platform for automated client interaction and meeting booking.
   - Developed features for AI-based calling/chat agents that interact with users and assist in scheduling meetings.
   - Built integrated web crawlers to extract data and embed intelligent chat agents into external websites for real-time client communication.
   - Tech: MongoDB, Express.js, React.js, Node.js, OpenAI API, Web Crawling, JavaScript, HTML, CSS

3. Alcokab – Luxury Perfume E-Commerce Platform — Live: https://www.alcokab.com/
   - Live production luxury perfume e-commerce website designed and built with a responsive modern storefront, curated fragrance collections, smooth cart flows, and fast mobile performance.
   - Tech: React.js, Node.js, Express.js, MongoDB, Tailwind CSS, REST API

4. TRF Scan – Apprido Full Automation Platform — Live: https://trf-scan-502179242829.asia-south1.run.app/
   - End-to-end automation project currently being engineered and designed completely by Deepu at Apprido Solution.
   - Streamlines TRF scanning, structured data extraction, validation, and cloud workflow automation.
   - Tech: React.js, Node.js, Express.js, MongoDB, AI Automation, Google Cloud Run

5. Infinity Byte – Freelance Studio, Services & Pricing Website — Live: https://infinity-byte-1ort.vercel.app/
   - Deepu's freelancing website showcasing web development services, project rates/pricing packages, and direct client onboarding inquiries.
   - Tech: Next.js, React.js, TypeScript, Tailwind CSS, Vercel

=== EDUCATION & COMPLETE OFFICIAL MARKSHEETS ===

1. B.Tech Computer Science & Engineering (Bikaner Technical University, Bikaner)
   - Marksheet Image: ${BASE_PATH}/documents/btech-marksheet-8th-sem.jpg
   - Serial No. (S.No.): 25383121 | Roll No.: 22ESUCS004 | Enrollment No.: 22E1SUCSM10P004
   - Name on Marksheet: DEEPU | Father: CHANDER BHAN | Mother: SUNITA
   - College: (113) Surendera Group of Institutions, Sri-Ganganagar | Branch: Computer Science & Engineering
   - Exam: Eighth Semester (Main) Examination - Jun-26
   - Year of Admission: 2022 | Year of Completion: 2026 | Total Credits Earned: 168
   - Official Final CGPA: 8.82 / 10 (Final official B.Tech CGPA is 8.82)
   - Approximate B.Tech Percentage: ~83.79% (using standard CGPA × 9.5 formula; exact % depends on university conversion rule)
   - Division: First Division With Distinction | Degree: B.Tech
   - Date of Issue: 28-05-2026 | Date: 11-05-2026 | Place: Bikaner | Signatory: Controller of Examination
   - Note on Marksheet: "1. To award B Tech (Honours), additional 20 credits must be acquired through MOOC's."
   - 8th Semester Subjects:
     * 8CE6-60.3 — TRANSPORTATION SAFETY AND ENVIRONMENT | Credits: 3 | Earned: 3 | Grade: B+
     * 8CS7-40 — SEMINAR | Credits: 2 | Earned: 2 | Grade: A++
     * 8CS7-50 — B.TECH. PROJECT - II | Credits: 4 | Earned: 4 | Grade: A++
     * 8CS8-00 — SODECA/CO-CURRICULAR ACTIVITY | Credits: 2 | Earned: 2 | Grade: A++
   - Complete Semester-wise Breakdown (Sem I to VIII):
     * Sem I: Reg Credits 21 | Points 177 | SGPA 8.43 | CGPA 8.43
     * Sem II: Reg Credits 21 | Points 190 | SGPA 9.05 | CGPA 8.74
     * Sem III: Reg Credits 25 | Points 221.5 | SGPA 8.86 | CGPA 8.79
     * Sem IV: Reg Credits 25 | Points 214 | SGPA 8.56 | CGPA 8.73
     * Sem V: Reg Credits 26 | Points 222 | SGPA 8.54 | CGPA 8.69
     * Sem VI: Reg Credits 24 | Points 209.5 | SGPA 8.73 | CGPA 8.70
     * Sem VII: Reg Credits 15 | Points 142 | SGPA 9.47 | CGPA 8.77
     * Sem VIII: Reg Credits 11 | Points 104 | SGPA 9.46 | CGPA 8.82

2. 12th / Senior Secondary Examination - 2021 (RBSE, Ajmer)
   - Marksheet Image: ${BASE_PATH}/documents/12th-marksheet-2021.jpg
   - Board: Board of Secondary Education, Rajasthan (Ajmer) | Document No.: 0906979
   - Exam Month/Year: July 2021 | Stream/Group: SCIENCE | Regular | Category: 1
   - Roll No.: 1705520 | Centre: 24006 | District: Sri Ganganagar | Ref. No.: 0192629
   - School: (1240117) Seth GLB SD SR SS, Sri Ganganagar
   - Subject-wise Marks:
     * Hindi (Comp.): Theory 75 + Sess. 20 = 95 / 100 (Min 33)
     * English (Comp.): Theory 75 + Sess. 20 = 95 / 100 (Min 33)
     * Physics: Theory 53 + Sess. 14 = 67 + Practical 30 = 97 / 100 (Distinction: 097D)
     * Chemistry: Theory 53 + Sess. 14 = 67 + Practical 30 = 97 / 100 (Distinction: 097D)
     * Mathematics: Theory 75 + Sess. 20 = 95 / 100 (Distinction: 095D)
   - Additional Subject: SOC.SER.PLAN. G.I.A.I-II — 100 / 100, Grade A
   - Total: 479 / 500 | Percentage: 95.80% | Result: FIRST DIVISION
   - Date of Issue: 24-07-2021 | Place: Ajmer | Secretary: Arvind Kumar Sangwa

3. 10th / Secondary Examination - 2019 (RBSE, Ajmer)
   - Marksheet Image: ${BASE_PATH}/documents/10th-marksheet-2019.jpg
   - Board: Board of Secondary Education, Rajasthan (Ajmer) | Document No.: 0766156
   - Exam Month/Year: March 2019 | Regular | Category: 1
   - Roll No.: 2147956 | Centre: 24022 | District: Sri Ganganagar | Ref. No.: 0829290
   - Date of Birth: 07-10-2003 (Seventh October Two Thousand Three)
   - School: (1240310) Shri Girdhari Lal Model SR SS, Hanumannagar, Sri Ganganagar
   - Subject-wise Marks (Max 100 / Min 33 each):
     * Hindi: Theory 74 + Sess. 20 = 94 (Distinction: 094D)
     * English: Theory 67 + Sess. 20 = 87 (Distinction: 087D)
     * Science: Theory 66 + Sess. 20 = 86 (Distinction: 086D)
     * Social Science: Theory 60 + Sess. 20 = 80 (Distinction: 080D)
     * Mathematics: Theory 60 + Sess. 20 = 80 (Distinction: 080D)
     * Third Language (Punjabi): Theory 72 + Sess. 20 = 92 (Distinction: 092D)
   - Grading / Additional Subjects:
     * Soc. Useful Schemes (100/33): 84
     * Foundation of Information Technology (100): 96
     * S.U.P.W. & C.S.: Grade A
     * Physical & Health Education (100): 98
     * Art Education: Grade A
   - Total: 519 / 600 | Percentage: 86.50% | Result: FIRST DIVISION
   - Date of Issue: 03-06-2019 | Place: Ajmer | Secretary: Meghna Choudhary

4. 11th / Class XI Progress Report - 2019-20 (Department of Education, Rajasthan)
   - Marksheet Image: ${BASE_PATH}/documents/11th-marksheet-2020.jpg
   - School: SETH G.L.BIHANI S.D.SR.SEC.SCHOOL, SGNR (Sri Ganganagar)
   - Class & Section: XI B | Roll No.: 11202 | S.R. No.: 35850 | DOB: 07/10/2003
   - Subject-wise Marks (Unit Tests I/II/III = 30, Half Yearly = 70; Weighted: Tests 20 + HY 50 + Co-curricular/Overall 30 = 100):
     * Hindi Compulsory: UT 9+9+10=28/30, HY 59/70 | Weighted: 19+43+29 = 91 / 100
     * English Compulsory: UT 10+10+10=30/30, HY 57/70 | Weighted: 20+41+29 = 90 / 100
     * Physics: UT 9+8+10=27/30, HY Th 32 + Pr 20 = 52/70 | Weighted: 18+38+29 = 85 / 100
     * Chemistry: UT 10+10+10=30/30, HY Th 35 + Pr 19 = 54/70 | Weighted: 20+39+29 = 88 / 100
     * Mathematics: UT 10+6+10=26/30, HY 60/70 | Weighted: 18+43+29 = 90 / 100
   - Grand Totals: UT I 48/50 (96%), UT II 43/50 (86%), UT III 50/50 (100%), UT Total 141/150 (94.00%), HY Th 243 + Pr 39 = 282/350 (80.57%), Weighted Tests 95/100 (95%), HY 204/250 (81.6%), Co-curr 145/150 (96.67%)
   - Total: 444 / 500 | Official Percentage: 88.80%
   - Jeevan Kaushal (Life Skills): Assessment-1 28/30, Assessment-2 28/30, Assessment-3 28/40 = 84 / 100 | Grade: A
   - Result: Promoted (कमोन्नत) | Division: I (First) | Rank: 3 | Attendance: 150 / 190 | Declared: 10/04/2020

5. 9th / Class IX Progress Report - Session 2017-18
   - Marksheet Image: ${BASE_PATH}/documents/9th-marksheet-2018.jpg
   - School: SHRI GIRDHARI LAL SR. SEC. SCHOOL, HANUMAN NAGAR, 5-E CHHOTI, SRI GANGANAGAR (Code: 240310)
   - Exam: Main Exam | Class & Section: 9 'A' | Roll No.: 907 | S.R. No.: 2152 | DOB: Tue. 07 Oct. 2003
   - Subject-wise Marks (First 10, Second 10, Third 10, H.Y. 70, Total Tests+HYE 100, Annual 100, Subject Total 200):
     * Hindi: 9+10+9+55=83, Annual 92 -> 175 / 200 (D - Distinction)
     * English: 10+7+10+54=81, Annual 91 -> 172 / 200 (D)
     * Punjabi: 10+7+10+60=87, Annual 89 -> 176 / 200 (D)
     * Science: 10+10+10+51=81, Annual 87 -> 168 / 200 (D)
     * Social Science: 10+10+10+64=94, Annual 92 -> 186 / 200 (D)
     * Mathematics: 9+9+10+65=93, Annual 88 -> 181 / 200 (D)
   - Totals: First 58/60 (96.67%), Second 53/60 (88.33%), Third 59/60 (98.33%), H.Y. 349/420 (83.10%), Tests+HYE 519/600 (86.50%), Annual 539/600 (89.83%)
   - Grand Total: 1058 / 1200 | Official Percentage: 88.17%
   - Additional/Grading Subjects:
     * Socially Useful Projects: 10+9+10+61=90, Annual 90 -> 180 / 200 (Grade A)
     * Ph. and Health Edu.: 18+15+24+36=93, Annual 91 -> 184 / 200 (Grade A)
     * Foundation of IT: 10+10+9+68=97, Annual 96 -> 193 / 200 (Grade A)
     * S.U.P.W.: Compls 24/25, Opt 43/45, Camp 27/30 -> 94 / 100 (Grade A)
     * Art Education: Theory 23/25, Practical 28/30 + 29/30, Assignment 15/15 -> 95 / 100 (Grade A)
   - Result: PASS | Division: FIRST | Rank: 2 | Declared: 30-04-2018

6. 8th Class Board Certificate (Elementary Education Completion) - Session 2016-17
   - Marksheet Image: ${BASE_PATH}/documents/8th-marksheet-2017.jpg
   - Certificate No.: 0226186 | School Entry No.: 0009 | Enrollment No.: 0946699 | Centre Code: 24129 | U-DISE: 8010118709
   - School: PVT. SHRI GIRDHARILAL M. SEN SEC SCHOOL, 5.E CHHOTI, SRI GANGANAGAR (Principal Code: 1240310)
   - Subject-wise Grades: Hindi A+, English A, Science A, Social Science B, Mathematics A, Third Language (Punjabi) A+
   - Overall Grade: A
   - Co-curricular Grades: Work Experience A+, Health & Physical Education A+, Art Education A+
   - Date of Issue: 07-06-2017

7. Earlier Schooling (Self-Reported):
   - Class 7th: 91%

8. Competitive Examination:
   - NDA Examination (2021): Appeared for the National Defence Academy (NDA) examination in 2021.

=== OFFICIAL EXPERIENCE LETTER (PiZone Infotech Solution Pvt. Ltd) ===
- Document Image: ${BASE_PATH}/documents/pizone-experience-letter.jpg
- Letter Date: 01 June, 2026 | Employee: Mr Deepu Paswan
- Designation: Software Engineer
- Date of Joining: 10 March 2025 | Date of Leaving: 29 May 2026
- Signatory: Kopal Agarwal, Sr Manager - HR
- Contact: business@pizoneinfotech.com | www.pizoneinfotech.com
- Offices: USA Office (Advantage Delaware LLC, Wilmington, DE 19810-4929); Sri Ganganagar (52 B-Block, Near PNB Bank); Jaipur (#401, E-2, Amrapalli Plaza, Vaishali Nagar)

=== CERTIFICATIONS, INTERNSHIPS & EXTRACURRICULAR ACHIEVEMENTS ===
- Total Internships Completed: 3 internships total:
  * 2 internships at PiZone Infotech (Full-Stack Development: Angular, .NET Core Web API, SQL Server)
  * 1 internship at urbanchat (MERN Stack, OpenAI Integration, WebSockets)
- Pizone Internship Certificate - May 2023
- Urbanchat Internship Certificate - September 2023
- RS-CIT Certification: Completed with 75 / 100 marks (certificate image not uploaded yet)
- Sports Leadership & College Activities (Surendera Group of Institutions):
  * Led the college Cricket team as captain/leader for 2 years
  * Played Kabbadi actively in college tournaments
  * Actively participated in college co-curricular activities (Grade A++ in SODECA/CO-CURRICULAR ACTIVITY)
- SGI Certificate of Merit (2024-2025) — Image: ${BASE_PATH}/documents/merit-certificate-2025.jpg
  * Institution: Surendera Group of Institutions (SGI), His Highness Gardens, Sri Ganganagar - 335001 (AICTE approved, Affiliated to Bikaner Technical University, A Unit of Late Smt. Vidyawanti Labhu Ram Foundation of Science Research & Social Welfare)
  * Awarded to: Deepu, B.Tech IIIrd Year Student
  * Achievement: Outstanding performance in Cricket and Kabbadi
  * Date: 20/03/2025 | Signatory: Director Principal
- Domino's Junior Pizza Maker Certificate (10-12-2022) — Image: ${BASE_PATH}/documents/dominos-certificate-2022.jpg
  * Organizer: Domino's Pizza / Jubilant FoodWorks
  * Awarded to: Deepu during college training for hands-on store experience (dough flipping, sauce, cheese & toppings)
  * Date: 10 December 2022 (10-12-22) | Signed by Store Manager
- Bhartiya Sanskriti Gyan Pariksha Certificate (Year 2016-17, Class 8) — Image: ${BASE_PATH}/documents/bhartiya-sanskriti-certificate-2017.jpg
  * Organizer: Gayatri Teerth, Shantikunj, Haridwar (Akhil Vishwa Gayatri Pariwar)
  * Roll No.: 2842 | Ref: 0581 / 9 | School: Girdhari Lal Sen Sec School, Hanuman Nagar, Sri Ganganagar
  * Achievement: Best Category (श्रेष्ठ श्रेणी — 51 to 80 marks range) in cultural & moral values exam
  * Signatory: Shailbala Pandya (Head, Akhil Vishwa Gayatri Pariwar)

=== PUBLIC GITHUB REPOSITORIES (https://github.com/deepu-paswan-1123) ===
${PUBLIC_GITHUB_REPOS.map((r) => `- ${r.name} (${r.lang}): ${r.desc} — https://github.com/deepu-paswan-1123/${r.name}`).join("\n")}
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
    try {
      const proxyRes = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: userQuery, history: history.slice(-10) }),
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
        throw new Error(errData?.error || `API error (${proxyRes.status})`);
      }
    } catch (err) {
      if (err instanceof Error && err.message.startsWith("API error (")) {
        throw err;
      }
      // Fall through to local KB if static host or server route unavailable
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
