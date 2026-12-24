import nodemailer from "nodemailer";
import { logger } from "./logger";

const SMTP_HOST = process.env.SMTP_HOST?.trim() || "smtp.hostinger.com";
const SMTP_PORT = parseInt(process.env.SMTP_PORT?.trim() || "465", 10);
const SMTP_USER = process.env.SMTP_USER?.trim();
const SMTP_PASS = process.env.SMTP_PASS;
const EMAIL_FROM_RAW = process.env.EMAIL_FROM?.trim() || "admin@wbias.com";
const EMAIL_FROM = EMAIL_FROM_RAW.includes("<") ? EMAIL_FROM_RAW : `WBias <${EMAIL_FROM_RAW}>`;
const CONTACT_EMAIL = process.env.CONTACT_EMAIL?.trim() || "contact@wbias.com";
const SUPPORT_EMAIL = process.env.SUPPORT_EMAIL?.trim() || "support@wbias.com";
const DEFAULT_ADMIN_LEADS_URL = "https://wbias.com/admin/leads";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getSafeLeadUrl(leadId: number): string {
  const rawBase = process.env.ADMIN_DASHBOARD_URL?.trim();
  if (rawBase) {
    try {
      const parsed = new URL(rawBase);
      if (parsed.protocol === "http:" || parsed.protocol === "https:") {
        const clean = rawBase.replace(/\/+$/, "");
        return clean.endsWith("/leads")
          ? clean
          : `${clean}/leads?id=${encodeURIComponent(String(leadId))}`;
      }
    } catch {
      // Fall through to safe default
    }
  }
  return `${DEFAULT_ADMIN_LEADS_URL}?id=${encodeURIComponent(String(leadId))}`;
}

function createTransport() {
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    return null;
  }
  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: SMTP_PORT,
    secure: SMTP_PORT === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
}

function wrapHtmlDocument(title: string, innerHtml: string): string {
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
</head>
<body style="margin:0; padding:24px; background:#f8fafc; font-family: Arial, Tahoma, sans-serif; color:#0f172a;">
  <div style="max-width:600px; margin:0 auto; background:#ffffff; border:1px solid #e2e8f0; border-radius:12px; padding:28px;">
    ${innerHtml}
  </div>
</body>
</html>`;
}

export async function sendProjectRequestConfirmation(to: string, name: string, projectType: string) {
  const transport = createTransport();
  if (!transport) {
    logger.warn("SMTP not configured — skipping confirmation email");
    return;
  }
  const safeName = escapeHtml(name);
  const safeProjectType = escapeHtml(projectType);
  const safeSupport = escapeHtml(SUPPORT_EMAIL);
  const subject = "تم استلام طلبك | WBias";
  try {
    await transport.sendMail({
      from: EMAIL_FROM,
      to,
      replyTo: CONTACT_EMAIL,
      subject,
      text: [
        `شكراً ${name}!`,
        `تم استلام طلبك بخصوص "${projectType}" بنجاح.`,
        "سيتواصل معك فريقنا خلال 24 إلى 48 ساعة عمل.",
        `للمساعدة الفنية السريعة: ${SUPPORT_EMAIL}`,
        "فريق WBias - https://wbias.com",
      ].join("\n\n"),
      html: wrapHtmlDocument(
        subject,
        `
          <h2 style="color:#0284c7; margin:0 0 12px;">شكراً ${safeName}!</h2>
          <p style="line-height:1.8; margin:0 0 10px;">تم استلام طلبك بخصوص <strong>${safeProjectType}</strong> بنجاح.</p>
          <p style="line-height:1.8; margin:0 0 14px;">سيتواصل معك فريقنا خلال 24 إلى 48 ساعة عمل.</p>
          <p style="line-height:1.8; margin:0 0 18px;">للمساعدة الفنية السريعة يمكنك مراسلتنا على <a href="mailto:${safeSupport}" style="color:#0284c7;">${safeSupport}</a>.</p>
          <hr style="border:none; border-top:1px solid #e2e8f0; margin:18px 0;" />
          <p style="color:#64748b; font-size:12px; margin:0;">فريق WBias · <a href="https://wbias.com" style="color:#64748b;">wbias.com</a></p>
        `,
      ),
    });
    logger.info("Confirmation email sent");
  } catch (err) {
    logger.error(
      { errName: err instanceof Error ? err.name : typeof err },
      "Failed to send confirmation email",
    );
  }
}

export async function notifyAdminNewLead(leadId: number, name: string, email: string, projectType: string) {
  const transport = createTransport();
  if (!transport) return;
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeProjectType = escapeHtml(projectType);
  const leadUrl = getSafeLeadUrl(leadId);
  const safeUrl = escapeHtml(leadUrl);
  const subject = `طلب مشروع جديد #${leadId} - ${name}`;
  try {
    await transport.sendMail({
      from: EMAIL_FROM,
      to: CONTACT_EMAIL,
      replyTo: email,
      subject,
      headers: {
        "X-Auto-Response-Suppress": "All",
        "Auto-Submitted": "auto-generated",
      },
      text: [
        `طلب مشروع جديد #${leadId}`,
        `الاسم: ${name}`,
        `البريد الإلكتروني: ${email}`,
        `نوع المشروع: ${projectType}`,
        `عرض الطلب في لوحة التحكم: ${leadUrl}`,
      ].join("\n"),
      html: wrapHtmlDocument(
        subject,
        `
          <h2 style="color:#0f172a; margin:0 0 16px;">طلب مشروع جديد #${leadId}</h2>
          <table style="width:100%; border-collapse:collapse; margin-bottom:20px;">
            <tr>
              <td style="padding:8px 0; border-bottom:1px solid #f1f5f9; width:130px;"><strong>الاسم:</strong></td>
              <td style="padding:8px 0; border-bottom:1px solid #f1f5f9;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding:8px 0; border-bottom:1px solid #f1f5f9;"><strong>البريد الإلكتروني:</strong></td>
              <td style="padding:8px 0; border-bottom:1px solid #f1f5f9;" dir="ltr"><a href="mailto:${safeEmail}" style="color:#0284c7;">${safeEmail}</a></td>
            </tr>
            <tr>
              <td style="padding:8px 0;"><strong>نوع المشروع:</strong></td>
              <td style="padding:8px 0;">${safeProjectType}</td>
            </tr>
          </table>
          <a href="${safeUrl}"
             style="display:inline-block; padding:11px 22px; background:#0284c7; color:#ffffff; text-decoration:none; border-radius:8px; font-weight:bold;">
            عرض الطلب في لوحة التحكم
          </a>
          <p style="color:#64748b; font-size:12px; margin:18px 0 0;">إشعار تلقائي من نموذج التواصل في موقع WBias (wbias.com).</p>
        `,
      ),
    });
    logger.info({ leadId }, "Admin notification sent");
  } catch (err) {
    logger.error(
      { leadId, errName: err instanceof Error ? err.name : typeof err },
      "Failed to send admin notification",
    );
  }
}

export async function sendFollowUpEmail(to: string, name: string, leadId: number): Promise<boolean> {
  const transport = createTransport();
  if (!transport) {
    logger.warn({ leadId }, "SMTP not configured — skipping follow-up email");
    return false;
  }
  const safeName = escapeHtml(name);
  const safeSupport = escapeHtml(SUPPORT_EMAIL);
  const subject = "متابعة طلبك | WBias";
  try {
    await transport.sendMail({
      from: EMAIL_FROM,
      to,
      replyTo: CONTACT_EMAIL,
      subject,
      text: [
        `مرحباً ${name}`,
        `لاحظنا أنك تقدمت بطلب مشروع (#${leadId}) قبل يومين ولم نتمكن من التواصل معك بعد.`,
        `نعتذر عن التأخير، يمكنك التواصل معنا مباشرة على ${SUPPORT_EMAIL} أو عبر الموقع https://wbias.com.`,
        "فريق WBias",
      ].join("\n\n"),
      html: wrapHtmlDocument(
        subject,
        `
          <h2 style="color:#0284c7; margin:0 0 12px;">مرحباً ${safeName}</h2>
          <p style="line-height:1.8; margin:0 0 10px;">لاحظنا أنك تقدمت بطلب مشروع قبل يومين ولم نتواصل معك بعد.</p>
          <p style="line-height:1.8; margin:0 0 18px;">نعتذر عن التأخير! يمكنك التواصل معنا مباشرة على <a href="mailto:${safeSupport}" style="color:#0284c7;">${safeSupport}</a> أو من خلال الموقع.</p>
          <hr style="border:none; border-top:1px solid #e2e8f0; margin:18px 0;" />
          <p style="color:#64748b; font-size:12px; margin:0;">فريق WBias · رقم الطلب #${leadId}</p>
        `,
      ),
    });
    logger.info({ leadId }, "Follow-up email sent");
    return true;
  } catch (err) {
    logger.error(
      { leadId, errName: err instanceof Error ? err.name : typeof err },
      "Failed to send follow-up email",
    );
    return false;
  }
}
