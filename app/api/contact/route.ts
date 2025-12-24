import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { hotel_name, city, email, phone, message } = body;

    // Minimal validation
    if (!hotel_name || !email || !phone) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Minimal sanitization
    const escape = (str: string = "") =>
      str.replace(/</g, "&lt;").replace(/>/g, "&gt;");

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"StayBookVoice Team" <${process.env.EMAIL_USER}>`,
      to: process.env.RECEIVER_EMAIL,
      subject: "New Inquiry Received - StayBookVoice",
      html: `
    <div style="font-family: Arial, Helvetica, sans-serif; color: #111;">
      <h2 style="margin-bottom: 8px;">New Inquiry Received</h2>
      <p style="margin-top: 0; color: #555;">
        A new inquiry has been submitted through the StayBookVoice website.
      </p>

      <hr style="margin: 16px 0;" />

      <p><strong>Hotel Name:</strong> ${escape(hotel_name)}</p>
      <p><strong>City:</strong> ${escape(city)}</p>
      <p><strong>Email Address:</strong> ${escape(email)}</p>
      <p><strong>Contact Number:</strong> ${escape(phone)}</p>

      ${
        message
          ? `<p><strong>Message:</strong><br />${escape(message)}</p>`
          : ""
      }

      <hr style="margin: 16px 0;" />

      <p style="font-size: 12px; color: #777;">
        This email was automatically generated from the StayBookVoice platform.
      </p>
    </div>
  `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Email failed" },
      { status: 500 }
    );
  }
}
