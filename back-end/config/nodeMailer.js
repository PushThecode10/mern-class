import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

const transporter = nodemailer.createTransport({
  host: "smtp-relay.brevo.com",
  port: 587,
  secure: false,
  auth: {
    type: "login",
    user: process.env.USER_NAME,
    pass: process.env.PASS_KEY,
  },
});

transporter.verify().then(() => {
  console.log("Ready to send emails");
}
).catch((err) => {
  console.error("Error with email transporter:", err);
});
export default transporter;

  