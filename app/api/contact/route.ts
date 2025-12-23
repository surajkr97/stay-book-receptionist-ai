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
      from: `"StayBookVoice" <${process.env.EMAIL_USER}>`,
      to: process.env.RECEIVER_EMAIL,
      subject: "🚀 New Demo Request - StayBookVoice",
      html: `
        <h3>New Demo Request</h3>
        <p><strong>Hotel:</strong> ${escape(hotel_name)}</p>
        <p><strong>City:</strong> ${escape(city)}</p>
        <p><strong>Email:</strong> ${escape(email)}</p>
        <p><strong>Phone:</strong> ${escape(phone)}</p>
        <p><strong>Message:</strong><br/>${escape(message)}</p>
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
