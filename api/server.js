const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS so client-side code running on other origins (or file://) can contact the API
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static assets from the parent directory (project root)
app.use(express.static(path.join(__dirname, '..')));

// Ensure outreach logs directory exists (using /tmp on Vercel to avoid Read-Only Filesystem error)
const LOGS_DIR = process.env.VERCEL 
  ? path.join('/tmp', 'outreach_logs') 
  : path.join(__dirname, 'outreach_logs');

if (!fs.existsSync(LOGS_DIR)) {
  fs.mkdirSync(LOGS_DIR, { recursive: true });
}

// Helper to sanitize filename
function getLogFilename(prefix, extension = 'txt') {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  return path.join(LOGS_DIR, `${prefix}_${timestamp}.${extension}`);
}

// POST endpoint to send Email
app.post('/api/send-email', async (req, res) => {
  const { to, subject, content } = req.body;

  if (!to || !content) {
    return res.status(400).json({ success: false, error: 'Recipient and content are required.' });
  }

  console.log(`[Email Request] Sending to: ${to}, Subject: ${subject || '(No Subject)'}`);

  // Create log entry
  const logContent = `TIMESTAMP: ${new Date().toISOString()}\nTO: ${to}\nSUBJECT: ${subject || ''}\nCONTENT:\n${content}\n`;
  const logPath = getLogFilename('email');
  fs.writeFileSync(logPath, logContent, 'utf8');

  // Check if SMTP is configured
  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = process.env.SMTP_PORT || 587;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  if (smtpHost && smtpUser && smtpPass) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: Number(smtpPort),
        secure: Number(smtpPort) === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      const info = await transporter.sendMail({
        from: smtpUser,
        to: to,
        subject: subject || 'Outreach from GrowXAI',
        text: content,
      });

      console.log(`[Email Sent] Message ID: ${info.messageId}`);
      return res.json({
        success: true,
        message: 'Email successfully sent via SMTP.',
        logFile: path.basename(logPath),
        messageId: info.messageId,
      });
    } catch (err) {
      console.error('[SMTP Error] Failed to send email via SMTP:', err);
      return res.status(500).json({
        success: false,
        error: `SMTP Error: ${err.message}. Email data was logged locally.`,
        logFile: path.basename(logPath),
      });
    }
  } else {
    // Return mock success since no SMTP config exists
    console.log(`[Mock Email] SMTP not configured. Logged email text to: ${logPath}`);
    return res.json({
      success: true,
      message: 'SMTP credentials not found. Email logged locally to outreach_logs/.',
      logFile: path.basename(logPath),
      isMock: true,
    });
  }
});

// POST endpoint for WhatsApp Message
app.post('/api/send-whatsapp', (req, res) => {
  const { phone, content } = req.body;

  if (!phone || !content) {
    return res.status(400).json({ success: false, error: 'Phone number and content are required.' });
  }

  console.log(`[WhatsApp Request] Sending to: ${phone}`);

  // Create log entry
  const logContent = `TIMESTAMP: ${new Date().toISOString()}\nPHONE: ${phone}\nCONTENT:\n${content}\n`;
  const logPath = getLogFilename('whatsapp');
  fs.writeFileSync(logPath, logContent, 'utf8');

  // Format phone number to clean digits
  const cleanPhone = phone.replace(/\D/g, '');
  // WhatsApp Link Generation
  const waUrl = `https://api.whatsapp.com/send?phone=${cleanPhone}&text=${encodeURIComponent(content)}`;

  console.log(`[WhatsApp Logged] Logged text to: ${logPath}`);
  return res.json({
    success: true,
    message: 'WhatsApp outreach logged successfully.',
    redirectUrl: waUrl,
    logFile: path.basename(logPath),
  });
});

// Start Server only if not running inside Vercel Serverless environment
if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`=================================================`);
    console.log(`🚀 GROWXAI COMMAND CENTER SERVER RUNNING`);
    console.log(`🔗 Local Address: http://localhost:${PORT}`);
    console.log(`📂 Logs directory: ${LOGS_DIR}`);
    console.log(`=================================================`);
  });
}

module.exports = app;
