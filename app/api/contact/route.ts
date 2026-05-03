import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const { name, email, company, message } = await request.json();

    if (!name || !email || !message) {
      return Response.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const { data, error } = await resend.emails.send({
      from: "SecureShield Website <onboarding@resend.dev>",
      to: "braviasony238@gmail.com",
      subject: "New SecureShield Consultation Request",
      replyTo: email,
      html: `
        <h2>New Consultation Request</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Company:</strong> ${company || "Not provided"}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return Response.json({ error }, { status: 500 });
    }

    if (message.length < 10) {
  return Response.json({ error: "Invalid message" }, { status: 400 });
}

    console.log("Resend success:", data);

    return Response.json({ success: true });
  } catch (err) {
    console.error("Server error:", err);
    return Response.json(
      { error: "Something went wrong." },
      { status: 500 }
    );
  }
}