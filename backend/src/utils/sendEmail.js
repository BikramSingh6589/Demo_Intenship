import transporter, { isConfigured } from '../config/smtp.js';

export const sendEmail = async ({ to, subject, text, html }) => {
  if (!isConfigured || !transporter) {
    throw new Error('Email service is not configured');
  }

  try {
    const msg = {
      to,
      from: process.env.SMTP_FROM,
      subject,
      text,
      html,
    };

    const info = await transporter.sendMail(msg);
    return info;
  } catch (error) {
    console.error(`\x1b[31m[Email Error]: Failed to send email - ${error.message}\x1b[0m`);
    throw new Error(`Failed to send email: ${error.message}`);
  }
};

export default sendEmail;
