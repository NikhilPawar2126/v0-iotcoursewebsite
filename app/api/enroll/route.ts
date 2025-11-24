import { type NextRequest, NextResponse } from "next/server"
import { Resend } from "resend"

const RESEND_API_KEY = process.env.RESEND_API_KEY
const ADMIN_EMAIL = "np876093@gmail.com"

const resend = new Resend(RESEND_API_KEY)

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { fullName, email, phone, experience, interest } = body

    if (!fullName || !email || !phone || !experience || !interest) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 })
    }

    const adminEmailResult = await resend.emails.send({
      from: "IoT Course <onboarding@resend.dev>",
      to: ADMIN_EMAIL,
      subject: `New Enrollment: ${fullName}`,
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; padding: 20px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 8px;">
          <div style="background: white; padding: 30px; border-radius: 12px; box-shadow: 0 10px 40px rgba(0,0,0,0.1);">
            <div style="border-left: 4px solid #667eea; padding-left: 20px; margin-bottom: 20px;">
              <h2 style="color: #667eea; margin: 0; font-size: 24px;">New Student Enrollment!</h2>
              <p style="color: #999; margin: 5px 0 0 0; font-size: 14px;">IoT Course Platform</p>
            </div>
            
            <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
              <table style="width: 100%; border-collapse: collapse;">
                <tr style="border-bottom: 1px solid #e0e0e0;">
                  <td style="padding: 12px 0; font-weight: 600; color: #333; width: 150px;">Full Name:</td>
                  <td style="padding: 12px 0; color: #555;">${fullName}</td>
                </tr>
                <tr style="border-bottom: 1px solid #e0e0e0;">
                  <td style="padding: 12px 0; font-weight: 600; color: #333;">Email:</td>
                  <td style="padding: 12px 0; color: #555;"><a href="mailto:${email}" style="color: #667eea; text-decoration: none;">${email}</a></td>
                </tr>
                <tr style="border-bottom: 1px solid #e0e0e0;">
                  <td style="padding: 12px 0; font-weight: 600; color: #333;">Phone:</td>
                  <td style="padding: 12px 0; color: #555;">${phone}</td>
                </tr>
                <tr style="border-bottom: 1px solid #e0e0e0;">
                  <td style="padding: 12px 0; font-weight: 600; color: #333;">Experience:</td>
                  <td style="padding: 12px 0; color: #555; text-transform: capitalize;">${experience}</td>
                </tr>
                <tr>
                  <td style="padding: 12px 0; font-weight: 600; color: #333;">Interest:</td>
                  <td style="padding: 12px 0; color: #555; text-transform: capitalize;">${interest}</td>
                </tr>
              </table>
            </div>
            
            <p style="color: #999; font-size: 12px; margin: 0;">Enrolled at: ${new Date().toLocaleString()}</p>
          </div>
        </div>
      `,
    })

    if (adminEmailResult.error) {
      console.error("[v0] Admin email error:", adminEmailResult.error.message)
      return NextResponse.json({ error: "Failed to process enrollment" }, { status: 500 })
    }

    console.log("[v0] Enrollment successful for:", fullName)
    return NextResponse.json({ success: true, message: "Enrollment successful! Check your email." }, { status: 200 })
  } catch (error) {
    console.error("[v0] Enrollment error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
