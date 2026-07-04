import nodemailer from "nodemailer";

export const sendEmail = async ({ email, subject, message }) => {
  try {

    if (!email || !subject || !message) {
      throw new Error("Email, subject and message are required");
    }

    if (!process.env.SMTP_MAIL || !process.env.SMTP_PASSWORD) {
      throw new Error("SMTP credentials not configured in .env file");
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.SMTP_MAIL,
        pass: process.env.SMTP_PASSWORD, // 16 digit app password
      },
    });


    const mailOptions = {
      from: process.env.SMTP_MAIL,
      to: email,
      subject: subject,
      text: message,
    };

  
    await transporter.sendMail(mailOptions);

    console.log("✅ Email sent successfully");

    return {
      success: true,
      message: "Email sent successfully",
    };

  } catch (error) {
    console.error("❌ Email sending failed:", error.message);
    throw new Error("Email could not be sent");
  }
};