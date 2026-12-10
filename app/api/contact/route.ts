import { type NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { renderContactEmail } from "@/lib/render-contact-email";

// Regex for email validation
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      fullName,
      companyName,
      phone,
      dialCode,
      email,
      service,
      budget,
      projectDetails,
      acceptPrivacy,
    } = body;

    // Validate required fields
    if (!(fullName && email && projectDetails && acceptPrivacy)) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Validate email format
    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      );
    }

    // Check if email credentials are configured
    if (!process.env.EMAIL_PASS) {
      console.error("EMAIL_PASS environment variable is not set");
      return NextResponse.json(
        { error: "Email service not configured. Please contact support." },
        { status: 500 }
      );
    }

    // Create transporter with Hostinger SMTP settings
    const transporter = nodemailer.createTransport({
      auth: {
        pass: process.env.EMAIL_PASS,
        user: process.env.EMAIL_USER || "info@simphtech.com",
      },
      host: process.env.EMAIL_HOST || "smtp.hostinger.com",
      port: Number.parseInt(process.env.EMAIL_PORT || "465", 10),
      secure: true, // true for 465, false for other ports
    });

    // Verify transporter configuration
    try {
      await transporter.verify();
    } catch (error) {
      console.error("Email transporter verification failed:", error);
      return NextResponse.json(
        { error: "Email service configuration error" },
        { status: 500 }
      );
    }

    // Render email to HTML
    const emailHtml = await renderContactEmail({
      budget,
      companyName,
      dialCode,
      email,
      fullName,
      phone,
      projectDetails,
      service,
    });

    // Create email content
    const mailOptions = {
      from: process.env.EMAIL_FROM || "info@simphtech.com",
      html: emailHtml,
      subject: `New Contact Form Submission from ${fullName}`,
      text: `
New Contact Form Submission from ${fullName}

Contact Information:
- Name: ${fullName}
- Company: ${companyName || "Not provided"}
- Email: ${email}
- Phone: ${phone ? `${dialCode ?? ""} ${phone}`.trim() : "Not provided"}

Project Details:
- Service Needed: ${service || "Not specified"}
- Budget Range: ${budget || "Not specified"}

Project Description:
${projectDetails}

---
This message was sent from the SimphTech contact form.
Submitted on: ${new Date().toLocaleString()}
      `,
      to: process.env.EMAIL_TO || "info@simphtech.com",
    };

    // Send email
    const info = await transporter.sendMail(mailOptions);
    console.log("Email sent successfully:", info.messageId);

    return NextResponse.json(
      { message: "Email sent successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json(
      { error: "Failed to send email" },
      { status: 500 }
    );
  }
}
