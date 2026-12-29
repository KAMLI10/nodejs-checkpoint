// Task 5: send an email with nodemailer
// The email address and password stay in the .env file, never in the code.
require("dotenv").config({ quiet: true });
const nodemailer = require("nodemailer");

const { EMAIL_USER, EMAIL_PASS } = process.env;

if (!EMAIL_USER || !EMAIL_PASS) {
  console.error("Add EMAIL_USER and EMAIL_PASS to a .env file (see .env.example)");
  process.exit(1);
}

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || "smtp.gmail.com",
  port: Number(process.env.EMAIL_PORT) || 465,
  secure: process.env.EMAIL_SECURE !== "false",
  auth: { user: EMAIL_USER, pass: EMAIL_PASS },
});

const message = {
  from: EMAIL_USER,
  to: EMAIL_USER, // send the email to myself
  subject: "Sending Email using Node.js",
  text: "This email was sent with nodemailer.",
};

transporter.sendMail(message, (err, info) => {
  if (err) return console.error("Email not sent:", err.message);
  console.log("Email sent:", info.response);
});
