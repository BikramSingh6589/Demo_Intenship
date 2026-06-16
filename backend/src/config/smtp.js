import nodemailer from 'nodemailer';

const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM } = process.env;

let transporter = null;
let isConfigured = false;

const requiredEnvVars = [SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM];
const allVarsPresent = requiredEnvVars.every((var_) => var_ && var_.trim() !== '');

if (allVarsPresent) {
  try {
    transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT) || 587,
      secure: false,
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASS,
      },
    });
    isConfigured = true;
    console.log(`\x1b[34m[SMTP Configured]: Email service ready\x1b[0m`);
  } catch (error) {
    console.warn(`\x1b[33m[SMTP Warning]: Failed to create transporter - ${error.message}\x1b[0m`);
    transporter = null;
    isConfigured = false;
  }
} else {
  console.warn(`\x1b[33m[SMTP Warning]: Missing required environment variables. Email service will not be available.\x1b[0m`);
}

export { transporter, isConfigured };
export default transporter;
