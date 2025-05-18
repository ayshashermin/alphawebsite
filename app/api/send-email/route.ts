import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const name = formData.get("name") as string
    const email = formData.get("email") as string
    const company = formData.get("company") as string
    const message = formData.get("message") as string

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json({ error: "Name, email, and message are required" }, { status: 400 })
    }

    // Prepare email content
    const emailContent = {
      to: "sntechbusinesssolutions@gmail.com",
      from: email,
      subject: `Contact Form Submission from ${name}`,
      text: `
        Name: ${name}
        Email: ${email}
        Company: ${company || "Not provided"}
        
        Message:
        ${message}
      `,
      html: `
        <h3>New Contact Form Submission</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Company:</strong> ${company || "Not provided"}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, "<br>")}</p>
      `,
    }

    // In a real implementation, you would use an email service like SendGrid, Mailgun, etc.
    // For this example, we'll simulate a successful email send

    // For production, you would use code like this:
    // const response = await fetch('https://api.sendgrid.com/v3/mail/send', {
    //   method: 'POST',
    //   headers: {
    //     'Authorization': `Bearer ${process.env.SENDGRID_API_KEY}`,
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify({
    //     personalizations: [{ to: [{ email: 'sntechbusinesssolutions@gmail.com' }] }],
    //     from: { email: 'noreply@yourdomain.com', name: name },
    //     subject: `Contact Form Submission from ${name}`,
    //     content: [{ type: 'text/html', value: emailContent.html }],
    //     reply_to: { email: email, name: name },
    //   }),
    // });

    console.log("Email would be sent to:", emailContent.to)
    console.log("Email content:", emailContent)

    // Return success response
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error in send-email route:", error)
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 })
  }
}
