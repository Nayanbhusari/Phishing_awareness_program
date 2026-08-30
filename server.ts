import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

let aiClient: GoogleGenAI | null = null;
function getAIClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "2mb" }));

  // API Route: Health check
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // API Route: AI Phishing Threat Analyzer
  app.post("/api/ai/analyze-phish", async (req, res) => {
    try {
      const { text, sender, subject, url } = req.body;
      if (!text && !sender && !subject && !url) {
        return res.status(400).json({ error: "Please provide content to analyze." });
      }

      const client = getAIClient();
      if (client) {
        const prompt = `You are a world-class cybersecurity expert and senior threat analyst specializing in phishing, spear-phishing, business email compromise (BEC), and social engineering detection.
Analyze the following email or message:
Sender: ${sender || "Not specified"}
Subject: ${subject || "Not specified"}
URL(s): ${url || "None"}
Body Content:
"""
${text || "(Empty content)"}
"""

Evaluate this message carefully and respond strictly in JSON matching the schema.`;

        const response = await client.models.generateContent({
          model: "gemini-3.7-flash",
          contents: prompt,
          config: {
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                riskScore: {
                  type: Type.INTEGER,
                  description: "Risk score from 0 (completely safe/legitimate) to 100 (extreme danger phishing)",
                },
                verdict: {
                  type: Type.STRING,
                  description: "One of: HIGH_RISK_PHISHING, SUSPICIOUS, PROBABLE_LEGITIMATE, SAFE_MARKETING",
                },
                summary: {
                  type: Type.STRING,
                  description: "A 2-3 sentence executive summary explaining the verdict.",
                },
                redFlags: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      title: { type: Type.STRING },
                      category: {
                        type: Type.STRING,
                        description: "e.g. Sender Spoofing, Urgency & Fear, Suspicious Link, Financial Bait, Attachment Threat, Grammar & Formatting",
                      },
                      severity: { type: Type.STRING, description: "HIGH, MEDIUM, LOW" },
                      explanation: { type: Type.STRING },
                    },
                    required: ["title", "category", "severity", "explanation"],
                  },
                },
                socialEngineeringTactics: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "Tactics detected, e.g. Authority Impersonation, Artificial Urgency, Scarcity, Pretexting",
                },
                recommendedActions: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "Concrete defensive steps the user should take right now.",
                },
                technicalIndicators: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "Technical details like mismatched domain, free webmail sender, generic greeting, obfuscated link",
                },
              },
              required: [
                "riskScore",
                "verdict",
                "summary",
                "redFlags",
                "socialEngineeringTactics",
                "recommendedActions",
                "technicalIndicators",
              ],
            },
          },
        });

        if (response.text) {
          const parsed = JSON.parse(response.text);
          return res.json(parsed);
        }
      }

      // Built-in intelligent heuristic fallback if Gemini is not configured or fails
      const fallbackAnalysis = generateHeuristicAnalysis(text || "", sender || "", subject || "", url || "");
      return res.json(fallbackAnalysis);
    } catch (err: any) {
      console.error("AI Analysis error:", err);
      const fallbackAnalysis = generateHeuristicAnalysis(
        req.body?.text || "",
        req.body?.sender || "",
        req.body?.subject || "",
        req.body?.url || ""
      );
      return res.json(fallbackAnalysis);
    }
  });

  // API Route: AI Scenario Generator
  app.post("/api/ai/generate-scenario", async (req, res) => {
    try {
      const { department, difficulty, attackType } = req.body;
      const targetDept = department || "Finance";
      const targetDiff = difficulty || "Intermediate";
      const targetType = attackType || "Executive Impersonation (BEC)";

      const client = getAIClient();
      if (client) {
        const prompt = `Create an educational, realistic phishing scenario for security training.
Target Department: ${targetDept}
Difficulty Level: ${targetDiff}
Attack Vector / Type: ${targetType}

Generate a realistic mock email with subtle red flags, headers, and comprehensive explanation for why it is phishing. Respond strictly in JSON matching the schema.`;

        const response = await client.models.generateContent({
          model: "gemini-3.7-flash",
          contents: prompt,
          config: {
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                scenarioContext: { type: Type.STRING },
                senderDisplayName: { type: Type.STRING },
                senderEmail: { type: Type.STRING },
                replyToEmail: { type: Type.STRING },
                subject: { type: Type.STRING },
                bodyHtml: { type: Type.STRING },
                apparentLinkText: { type: Type.STRING },
                hiddenActualUrl: { type: Type.STRING },
                isPhishing: { type: Type.BOOLEAN },
                redFlagExplanations: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      location: { type: Type.STRING },
                      clue: { type: Type.STRING },
                      whySuspicious: { type: Type.STRING },
                    },
                    required: ["location", "clue", "whySuspicious"],
                  },
                },
                learningTakeaways: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
              },
              required: [
                "title",
                "scenarioContext",
                "senderDisplayName",
                "senderEmail",
                "replyToEmail",
                "subject",
                "bodyHtml",
                "apparentLinkText",
                "hiddenActualUrl",
                "isPhishing",
                "redFlagExplanations",
                "learningTakeaways",
              ],
            },
          },
        });

        if (response.text) {
          const parsed = JSON.parse(response.text);
          return res.json(parsed);
        }
      }

      // Fallback scenario
      return res.json(getFallbackScenario(targetDept, targetType));
    } catch (err: any) {
      console.error("Scenario generation error:", err);
      return res.json(getFallbackScenario("Finance", "Executive Impersonation (BEC)"));
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Phishing Awareness Program server running on http://localhost:${PORT}`);
  });
}

function generateHeuristicAnalysis(text: string, sender: string, subject: string, url: string) {
  const lowerText = text.toLowerCase();
  const lowerSender = sender.toLowerCase();
  const lowerSubject = subject.toLowerCase();
  const lowerUrl = url.toLowerCase();

  const redFlags: any[] = [];
  const tactics: string[] = [];
  const indicators: string[] = [];
  let score = 15; // baseline

  // Check sender
  if (
    lowerSender.includes("admin") ||
    lowerSender.includes("security") ||
    lowerSender.includes("support") ||
    lowerSender.includes("helpdesk")
  ) {
    if (
      lowerSender.includes("@gmail.com") ||
      lowerSender.includes("@yahoo.com") ||
      lowerSender.includes("@outlook.com") ||
      lowerSender.includes("@hotmail.com")
    ) {
      score += 35;
      redFlags.push({
        title: "Free Webmail Used for Corporate Impersonation",
        category: "Sender Spoofing",
        severity: "HIGH",
        explanation: `Sender claims to be support/admin but uses a free public email provider (${sender}).`,
      });
      tactics.push("Authority Impersonation");
      indicators.push("Free public email domain mismatch");
    }
  }

  // Check urgency keywords
  const urgencyWords = ["immediately", "within 24 hours", "suspended", "urgent", "action required", "terminate", "unauthorized login", "penalty", "account closed"];
  const foundUrgency = urgencyWords.filter((w) => lowerText.includes(w) || lowerSubject.includes(w));
  if (foundUrgency.length > 0) {
    score += 25;
    redFlags.push({
      title: "Artificial Urgency & Fear Induction",
      category: "Urgency & Fear",
      severity: "HIGH",
      explanation: `Employs high-pressure phrases like "${foundUrgency.slice(0, 2).join(", ")}" designed to prevent critical thinking.`,
    });
    tactics.push("Psychological Pressure & Urgency");
    indicators.push("Urgent deadline ultimatum");
  }

  // Check financial / credentials
  if (
    lowerText.includes("password") ||
    lowerText.includes("verify your account") ||
    lowerText.includes("wire transfer") ||
    lowerText.includes("gift card") ||
    lowerText.includes("invoice attached") ||
    lowerText.includes("payroll") ||
    lowerText.includes("direct deposit") ||
    lowerText.includes("crypto")
  ) {
    score += 20;
    redFlags.push({
      title: "High-Value Target Request (Credentials / Finance)",
      category: "Financial Bait",
      severity: "HIGH",
      explanation: "Directly solicits sensitive credentials, payment updates, wire transfers, or financial transactions.",
    });
    tactics.push("Credential Harvesting / Financial Fraud");
    indicators.push("Solicits sensitive banking or login action");
  }

  // Check URL
  if (lowerUrl) {
    if (
      lowerUrl.includes(".xyz") ||
      lowerUrl.includes(".top") ||
      lowerUrl.includes("bit.ly") ||
      lowerUrl.includes("tinyurl") ||
      lowerUrl.includes("-security") ||
      lowerUrl.includes("verify-") ||
      lowerUrl.includes("login-")
    ) {
      score += 25;
      redFlags.push({
        title: "Suspicious or Obfuscated Link Destination",
        category: "Suspicious Link",
        severity: "HIGH",
        explanation: `The destination link (${url}) displays traits of typosquatting, deceptive subdomains, or link shorteners.`,
      });
      tactics.push("Deceptive Redirection");
      indicators.push("Lookalike or shortened domain");
    }
  }

  score = Math.min(100, Math.max(10, score));
  let verdict = "PROBABLE_LEGITIMATE";
  if (score >= 65) verdict = "HIGH_RISK_PHISHING";
  else if (score >= 35) verdict = "SUSPICIOUS";

  return {
    riskScore: score,
    verdict,
    summary:
      score >= 65
        ? "This communication contains strong indicators of an active phishing or social engineering attempt. Do not click links, open attachments, or disclose credentials."
        : score >= 35
        ? "Several suspicious attributes were detected. Proceed with extreme caution and verify the request using an independent communication channel."
        : "This message contains standard communication patterns with minimal classic phishing markers. Always remain vigilant and confirm unusual requests.",
    redFlags:
      redFlags.length > 0
        ? redFlags
        : [
            {
              title: "Standard Verification Protocol",
              category: "Best Practice",
              severity: "LOW",
              explanation: "Even with low automated risk markers, ensure you verify unexpected financial or authorization requests out-of-band.",
            },
          ],
    socialEngineeringTactics: tactics.length > 0 ? tactics : ["Routine Communication"],
    recommendedActions: [
      "Do NOT click any hyperlinks or download attached files.",
      "Verify the sender's identity through an out-of-band channel (e.g., call their verified direct number).",
      "Report this message to your company's IT Security / Incident Response Team.",
      "If you already clicked a link, disconnect from network and immediately change your credentials.",
    ],
    technicalIndicators: indicators.length > 0 ? indicators : ["Standard syntax and headers observed"],
  };
}

function getFallbackScenario(department: string, attackType: string) {
  return {
    title: `Simulated ${attackType} Attack: ${department} Department`,
    scenarioContext: `A highly targeted spear-phishing attempt designed to deceive ${department} staff during peak working hours.`,
    senderDisplayName: "Internal IT Helpdesk Support",
    senderEmail: "helpdesk-portal@corp-support-tickets.com",
    replyToEmail: "admin@corp-support-tickets.com",
    subject: "URGENT: Mandatory Multi-Factor Authentication (MFA) Re-enrollment",
    bodyHtml: `<p>Dear Employee,</p><p>Our automated security scanner detected that your workstation's <strong>Multi-Factor Authentication (MFA) token expired at 08:00 AM today</strong>.</p><p>To maintain uninterrupted access to company intranet, email, and ERP resources, you are required to re-authenticate within <strong>4 hours</strong>.</p><p style="margin: 20px 0;"><a href="https://corp-support-tickets.com/auth/login" style="background:#2563eb;color:white;padding:10px 18px;text-decoration:none;border-radius:6px;font-weight:bold;">Re-Authenticate MFA Token Now</a></p><p>Failure to complete re-enrollment will result in immediate suspension of account privileges.</p><p>Regards,<br><strong>Corporate Information Security Team</strong></p>`,
    apparentLinkText: "https://intranet.mycompany.com/auth/login",
    hiddenActualUrl: "https://corp-support-tickets.com/auth/login?redirect=capture",
    isPhishing: true,
    redFlagExplanations: [
      {
        location: "Sender Address",
        clue: "corp-support-tickets.com instead of verified company domain",
        whySuspicious: "Attackers register lookalike domains that sound legitimate to bypass quick visual inspections.",
      },
      {
        location: "Artificial Deadline",
        clue: "Re-authenticate within 4 hours or face suspension",
        whySuspicious: "Creates intense urgency to induce panic and prevent the recipient from checking with real IT staff.",
      },
      {
        location: "Hyperlink Mismatch",
        clue: "Hovering reveals external spoofed domain",
        whySuspicious: "The anchor text mimics an internal intranet address, but the underlying destination directs to a credential harvesting site.",
      },
    ],
    learningTakeaways: [
      "Always inspect the full domain after the '@' sign in the sender's email address.",
      "Hover over all clickable buttons and links to verify the actual destination URL before clicking.",
      "Legitimate IT departments will never demand immediate credential entry under threat of rapid account termination without prior notice.",
    ],
  };
}

startServer();
