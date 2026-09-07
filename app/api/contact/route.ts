import { Resend } from "resend"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, company, phone, email, description } = body

    // 验证必填字段
    if (!name || !company || !phone || !email) {
      return Response.json(
        { error: "请填写所有必填字段" },
        { status: 400 }
      )
    }

    const resendApiKey = process.env.RESEND_API_KEY
    if (!resendApiKey) {
      return Response.json(
        { error: "邮件服务未配置，请联系管理员" },
        { status: 500 }
      )
    }

    const resend = new Resend(resendApiKey)

    // 发送邮件通知
    const { data, error } = await resend.emails.send({
      from: "OpenIM 官网 <onboarding@resend.dev>",
      to: process.env.NOTIFICATION_EMAIL || "sales@example.com",
      subject: `【新申请】${company} - ${name} 申请试用商业版`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #3B82F6;">新的商业版试用申请</h2>
          <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>姓名：</strong>${name}</p>
            <p><strong>公司：</strong>${company}</p>
            <p><strong>电话：</strong>${phone}</p>
            <p><strong>邮箱：</strong>${email}</p>
            ${description ? `<p><strong>需求描述：</strong>${description}</p>` : ""}
          </div>
          <p style="color: #666; font-size: 14px;">
            此邮件由 OpenIM 官网自动发送
          </p>
        </div>
      `,
    })

    if (error) {
      console.error("Resend error:", error)
      return Response.json(
        { error: "邮件发送失败，请稍后重试" },
        { status: 500 }
      )
    }

    return Response.json({ success: true, messageId: data?.id })
  } catch (error) {
    console.error("API error:", error)
    return Response.json(
      { error: "服务器错误，请稍后重试" },
      { status: 500 }
    )
  }
}
