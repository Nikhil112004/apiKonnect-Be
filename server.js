import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { Resend } from "resend";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const resend = new Resend(process.env.RESEND_API_KEY);

app.post("/api/send-mail", async (req, res) => {
  const { name, companyName, designation, phoneNumber, description } = req.body;

  if (!name || !companyName || !designation || !phoneNumber) {
    return res.status(400).json({ ok: false, error: "All required fields must be filled." });
  }

  try {
    const data = await resend.emails.send({
      from: "onboarding@resend.dev", 
      to: process.env.TARGET_EMAIL,   
      subject: `New Demo Request from ${name}`,
      html: `
        <h2>New Demo Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Company Name:</strong> ${companyName}</p>
        <p><strong>Designation:</strong> ${designation}</p>
        <p><strong>Phone Number:</strong> ${phoneNumber}</p>
        <p><strong>Description:</strong> ${description || "N/A"}</p>
      `,
    });

    console.log("✅ Email sent successfully:", data);
    res.json({ ok: true, message: "Email sent successfully!" });
  } catch (error) {
    console.error("❌ Error sending email:", error);
    res.status(500).json({ ok: false, error: "Failed to send email." });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
