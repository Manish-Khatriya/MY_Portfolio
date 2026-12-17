// Vercel Serverless Function for POST /api/contact
// Configure SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS,
// and CONTACT_RECEIVER_EMAIL in your Vercel Project Environment Variables.

const nodemailer = require("nodemailer");

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({ success: false, message: "Method not allowed." });
  }

  let body = req.body || {};
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ success: false, message: "Invalid JSON payload." });
    }
  }

  const { name, email, subject, message, website } = body;

  // Honeypot check
  if (website && String(website).trim().length > 0) {
    return res.status(200).json({ success: true, message: "Message received." });
  }

  const trimmedName = (name || "").trim();
  const trimmedEmail = (email || "").trim();
  const trimmedSubject = (subject || "").trim();
  const trimmedMessage = (message || "").trim();

  const errors = {};
  if (trimmedName.length < 2 || trimmedName.length > 100) {
    errors.name = "Please enter your name (2 to 100 characters).";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
    errors.email = "Please enter a valid email address.";
  }
  if (trimmedSubject.length < 3 || trimmedSubject.length > 150) {
    errors.subject = "Please enter a subject (3 to 150 characters).";
  }
  if (trimmedMessage.length < 10 || trimmedMessage.length > 2000) {
    errors.message = "Please enter a message (10 to 2000 characters).";
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      success: false,
      message: "Please correct the highlighted fields.",
      errors,
    });
  }

  const {
    SMTP_HOST,
    SMTP_PORT,
    SMTP_SECURE,
    SMTP_USER,
    SMTP_PASS,
    CONTACT_RECEIVER_EMAIL,
  } = process.env;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !CONTACT_RECEIVER_EMAIL) {
    return res.status(503).json({
      success: false,
      message: "Email service is not configured on the server.",
    });
  }

  try {
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT) || 587,
      secure: SMTP_SECURE === "true" || Number(SMTP_PORT) === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${SMTP_USER}>`,
      to: CONTACT_RECEIVER_EMAIL,
      replyTo: `"${trimmedName}" <${trimmedEmail}>`,
      subject: `[Portfolio] ${trimmedSubject}`,
      text: `Name: ${trimmedName}\nEmail: ${trimmedEmail}\nSubject: ${trimmedSubject}\n\n${trimmedMessage}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; padding: 20px; border: 1px solid #e2e8f0; border-radius: 10px;">
          <h2 style="color: #4f46e5; margin-top: 0;">New Portfolio Contact Message</h2>
          <p><strong>Name:</strong> ${escapeHtml(trimmedName)}</p>
          <p><strong>Email:</strong> ${escapeHtml(trimmedEmail)}</p>
          <p><strong>Subject:</strong> ${escapeHtml(trimmedSubject)}</p>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
          <p style="white-space: pre-wrap; line-height: 1.6;">${escapeHtml(trimmedMessage)}</p>
        </div>
      `,
    });

    return res.status(200).json({
      success: true,
      message: "Thank you! Your message has been sent directly to my inbox.",
    });
  } catch (err) {
    console.error("Serverless contact error:", err.message);
    return res.status(500).json({
      success: false,
      message: "Unable to send your message right now. Please try again later.",
    });
  }
};
