import nodemailer from 'nodemailer';
import { confirmationEmail, notificationEmail } from '@/lib/emailTemplates.mjs';

export async function POST(request) {
  try {
    const { name, email, subject, message } = await request.json();

    if (!name || !email || !message) {
      return Response.json({ error: 'All fields are required.' }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const sender = { name: 'Mohammad Alhawamdeh', address: process.env.EMAIL_USER };
    const notification = notificationEmail({ name, email, subject, message });
    const confirmation = confirmationEmail({ name, subject, message });

    await transporter.sendMail({
      from: { name: 'Portfolio enquiry', address: process.env.EMAIL_USER },
      to: process.env.CONTACT_RECEIVER,
      replyTo: { name, address: email },
      ...notification,
    });
    await transporter.sendMail({
      from: sender,
      to: email,
      ...confirmation,
    });

    return Response.json({ success: true, message: 'Emails sent successfully.' });
  } catch (err) {
    console.error('Email sending failed:', err);
    return Response.json({ error: 'Something went wrong while sending the emails.' }, { status: 500 });
  }
}
