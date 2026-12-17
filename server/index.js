const express = require("express");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const nodemailer = require("nodemailer");
const crypto = require("crypto");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

app.set("trust proxy", 1);

const allowedOrigins = (process.env.ALLOWED_ORIGINS || "http://localhost:3000,https://manish-khatriya.github.io")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      const isVercelOrigin = origin && /^https:\/\/.*\.vercel\.app$/.test(origin);
      if (
        process.env.NODE_ENV !== "production" ||
        !origin ||
        isVercelOrigin ||
        allowedOrigins.includes(origin)
      ) {
        return callback(null, true);
      }
      return callback(new Error("Origin not allowed by CORS"));
    },
    methods: ["POST", "GET", "OPTIONS"],
  })
);

app.use(express.json({ limit: "16kb" }));

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many messages sent from this IP. Please try again in 15 minutes.",
  },
});

// In-memory duplicate submission cache (60 seconds TTL)
const recentSubmissions = new Map();
const DUPLICATE_TTL_MS = 60 * 1000;

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function validateContactPayload({ name, email, subject, message }) {
  const errors = {};
  const trimmedName = (name || "").trim();
  const trimmedEmail = (email || "").trim();
  const trimmedSubject = (subject || "").trim();
  const trimmedMessage = (message || "").trim();

  if (trimmedName.length < 2 || trimmedName.length > 100) {
    errors.name = "Please enter your name (2 to 100 characters).";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(trimmedEmail) || trimmedEmail.length > 150) {
    errors.email = "Please enter a valid email address.";
  }

  if (trimmedSubject.length < 3 || trimmedSubject.length > 150) {
    errors.subject = "Please enter a subject (3 to 150 characters).";
  }

  if (trimmedMessage.length < 10 || trimmedMessage.length > 2000) {
    errors.message = "Please enter a message (10 to 2000 characters).";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    cleaned: {
      name: trimmedName,
      email: trimmedEmail,
      subject: trimmedSubject,
      message: trimmedMessage,
    },
  };
}

function createTransporter() {
  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    return null;
  }

  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 587,
    secure: SMTP_SECURE === "true" || Number(SMTP_PORT) === 465,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });
}

app.get(["/api/health", "/health"], (_req, res) => {
  res.json({
    status: "ok",
    smtpConfigured: Boolean(
      process.env.SMTP_HOST &&
        process.env.SMTP_USER &&
        process.env.SMTP_PASS &&
        process.env.CONTACT_RECEIVER_EMAIL
    ),
  });
});

app.post(["/api/contact", "/contact"], contactLimiter, async (req, res) => {
  try {
    const { name, email, subject, message, website } = req.body || {};

    // Honeypot spam trap: silently succeed for bots without sending email
    if (website && String(website).trim().length > 0) {
      return res.status(200).json({
        success: true,
        message: "Message received.",
      });
    }

    const { isValid, errors, cleaned } = validateContactPayload({
      name,
      email,
      subject,
      message,
    });

    if (!isValid) {
      return res.status(400).json({
        success: false,
        message: "Please correct the highlighted fields.",
        errors,
      });
    }

    // Prevent duplicate submissions within 60 seconds
    const now = Date.now();
    for (const [key, timestamp] of recentSubmissions.entries()) {
      if (now - timestamp > DUPLICATE_TTL_MS) {
        recentSubmissions.delete(key);
      }
    }

    const fingerprint = crypto
      .createHash("sha256")
      .update(`${cleaned.email.toLowerCase()}|${cleaned.subject}|${cleaned.message}`)
      .digest("hex");

    if (recentSubmissions.has(fingerprint)) {
      return res.status(409).json({
        success: false,
        message: "This message was already sent. Please wait a moment before sending again.",
      });
    }

    const transporter = createTransporter();
    const receiver = process.env.CONTACT_RECEIVER_EMAIL;

    if (!transporter || !receiver) {
      return res.status(503).json({
        success: false,
        message:
          "Email service is not configured yet. Please set SMTP credentials and CONTACT_RECEIVER_EMAIL in server/.env.",
      });
    }

    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.SMTP_USER}>`,
      to: receiver,
      replyTo: `"${cleaned.name}" <${cleaned.email}>`,
      subject: `[Portfolio] ${cleaned.subject}`,
      text: `New Portfolio Contact Message\n\nName: ${cleaned.name}\nEmail: ${cleaned.email}\nSubject: ${cleaned.subject}\n\nMessage:\n${cleaned.message}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 10px;">
          <h2 style="color: #4f46e5; margin-top: 0;">New Portfolio Contact Message</h2>
          <p><strong>Name:</strong> ${escapeHtml(cleaned.name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(cleaned.email)}</p>
          <p><strong>Subject:</strong> ${escapeHtml(cleaned.subject)}</p>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
          <p style="white-space: pre-wrap; line-height: 1.6;">${escapeHtml(cleaned.message)}</p>
        </div>
      `,
    });

    recentSubmissions.set(fingerprint, now);

    return res.status(200).json({
      success: true,
      message: "Thank you! Your message has been sent directly to my inbox.",
    });
  } catch (err) {
    console.error("Contact email delivery error:", err.message);
    return res.status(500).json({
      success: false,
      message: "Unable to send your message right now. Please try again later.",
    });
  }
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Contact email server running on http://localhost:${PORT}`);
  });
}

module.exports = app;
