import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate request body
    const validatedData = contactSchema.parse(body);

    // Save contact submission to database
    const contact = await prisma.contact.create({
      data: {
        name: validatedData.name,
        email: validatedData.email,
        message: validatedData.message,
      },
    });

    // Send email notification via Resend
    const resendApiKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.RESEND_FROM_EMAIL;
    const notificationEmail = process.env.CONTACT_NOTIFICATION_EMAIL;

    if (!resendApiKey || !fromEmail || !notificationEmail) {
      console.error("Missing Resend configuration");
      // Still return success since the contact was saved
      return NextResponse.json(
        { 
          success: true, 
          message: "Contact saved successfully. Email notification may be delayed due to missing configuration." 
        },
        { status: 201 }
      );
    }

    try {
      const resend = new Resend(resendApiKey);

      const emailHtml = `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <style>
              body {
                font-family: Arial, sans-serif;
                line-height: 1.6;
                color: #333;
                max-width: 600px;
                margin: 0 auto;
                padding: 20px;
              }
              .header {
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                padding: 30px;
                text-align: center;
                border-radius: 10px 10px 0 0;
              }
              .content {
                background: #f9f9f9;
                padding: 30px;
                border-radius: 0 0 10px 10px;
              }
              .field {
                margin-bottom: 20px;
              }
              .label {
                font-weight: bold;
                color: #666;
                margin-bottom: 5px;
              }
              .value {
                background: white;
                padding: 10px;
                border-left: 4px solid #667eea;
                margin-top: 5px;
              }
              .footer {
                text-align: center;
                margin-top: 30px;
                color: #999;
                font-size: 12px;
              }
            </style>
          </head>
          <body>
            <div class="header">
              <h1>QRHub</h1>
              <p>New Contact Form Submission</p>
            </div>
            <div class="content">
              <div class="field">
                <div class="label">From:</div>
                <div class="value">${contact.name} &lt;${contact.email}&gt;</div>
              </div>
              <div class="field">
                <div class="label">Message:</div>
                <div class="value">${contact.message.replace(/\n/g, '<br>')}</div>
              </div>
              <div class="field">
                <div class="label">Submitted:</div>
                <div class="value">${new Date(contact.createdAt).toLocaleString()}</div>
              </div>
            </div>
            <div class="footer">
              <p>This message was sent from the QRHub contact form.</p>
            </div>
          </body>
        </html>
      `;

      await resend.emails.send({
        from: fromEmail,
        to: notificationEmail,
        replyTo: contact.email,
        subject: `New Contact Form Submission from ${contact.name}`,
        html: emailHtml,
      });
    } catch (emailError) {
      // Log the error but don't fail the request
      console.error("Failed to send email notification:", emailError);
      // Contact was already saved, so return success
      return NextResponse.json(
        { 
          success: true, 
          message: "Contact saved successfully. Email notification failed but your message has been recorded." 
        },
        { status: 201 }
      );
    }

    return NextResponse.json(
      { success: true, message: "Contact submitted successfully" },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.issues[0].message },
        { status: 400 }
      );
    }

    console.error("Contact submission error:", error);
    return NextResponse.json(
      { error: "Failed to submit contact form" },
      { status: 500 }
    );
  }
}
