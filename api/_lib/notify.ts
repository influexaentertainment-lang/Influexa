import escapeHtml from "escape-html";

const IS_LOCAL_DEV = process.env.LOCAL_DEV === "true";
const NOTIFY_EMAIL = "info@influexaentertainment.com";

interface EmailMessage {
  to: string;
  replyTo: string;
  subject: string;
  html: string;
}

// No email provider is wired up. In local dev this just logs; wire a real
// provider (Resend, Postmark, SES, ...) here before relying on this for
// real notifications.
async function sendEmail(msg: EmailMessage): Promise<void> {
  if (IS_LOCAL_DEV) {
    console.log(`[local-dev email] to=${msg.to} subject="${msg.subject}"\n${msg.html}`);
    return;
  }
  throw new Error("No email provider configured. Wire one up in api/_lib/notify.ts for production use.");
}

export async function notifyNewLead(args: {
  companyName: string;
  contactPerson: string;
  email: string;
  phone?: string | null;
  budget?: string | null;
  requirement?: string | null;
}): Promise<void> {
  await sendEmail({
    to: NOTIFY_EMAIL,
    replyTo: args.email,
    subject: `New Lead from ${escapeHtml(args.companyName)}`,
    html: `
      <div style="font-family:sans-serif;max-width:600px;margin:0 auto;">
        <h2 style="color:#7c3aed;">New Lead — Influexa</h2>
        <table style="width:100%;border-collapse:collapse;">
          <tr><td style="padding:8px 0;color:#6b7280;width:140px;">Company</td><td style="padding:8px 0;font-weight:bold;">${escapeHtml(args.companyName)}</td></tr>
          <tr><td style="padding:8px 0;color:#6b7280;">Contact</td><td style="padding:8px 0;">${escapeHtml(args.contactPerson)}</td></tr>
          <tr><td style="padding:8px 0;color:#6b7280;">Email</td><td style="padding:8px 0;"><a href="mailto:${escapeHtml(args.email)}">${escapeHtml(args.email)}</a></td></tr>
          ${args.phone ? `<tr><td style="padding:8px 0;color:#6b7280;">Phone</td><td style="padding:8px 0;">${escapeHtml(args.phone)}</td></tr>` : ""}
          ${args.budget ? `<tr><td style="padding:8px 0;color:#6b7280;">Budget</td><td style="padding:8px 0;">${escapeHtml(args.budget)}</td></tr>` : ""}
        </table>
        ${args.requirement ? `
        <div style="margin-top:16px;">
          <p style="color:#6b7280;margin-bottom:6px;">Campaign Requirement:</p>
          <div style="background:#f3f4f6;padding:16px;border-radius:8px;">${escapeHtml(args.requirement)}</div>
        </div>` : ""}
        <p style="margin-top:24px;color:#9ca3af;font-size:12px;">Reply directly to this email to respond to the lead.</p>
      </div>
    `,
  });
}

export async function notifyInfluencerApplication(args: {
  name: string;
  email: string;
  phone?: string | null;
  instagram?: string | null;
  youtube?: string | null;
  niche?: string | null;
  followers?: string | null;
  message?: string | null;
}): Promise<void> {
  await sendEmail({
    to: NOTIFY_EMAIL,
    replyTo: args.email,
    subject: `New Influencer Application from ${escapeHtml(args.name)}`,
    html: `
      <div style="font-family:sans-serif;max-width:600px;margin:0 auto;">
        <h2 style="color:#7c3aed;">New Influencer Application — Influexa</h2>
        <table style="width:100%;border-collapse:collapse;">
          <tr><td style="padding:8px 0;color:#6b7280;width:140px;">Name</td><td style="padding:8px 0;font-weight:bold;">${escapeHtml(args.name)}</td></tr>
          <tr><td style="padding:8px 0;color:#6b7280;">Email</td><td style="padding:8px 0;"><a href="mailto:${escapeHtml(args.email)}">${escapeHtml(args.email)}</a></td></tr>
          ${args.phone ? `<tr><td style="padding:8px 0;color:#6b7280;">Phone</td><td style="padding:8px 0;">${escapeHtml(args.phone)}</td></tr>` : ""}
          ${args.instagram ? `<tr><td style="padding:8px 0;color:#6b7280;">Instagram</td><td style="padding:8px 0;">${escapeHtml(args.instagram)}</td></tr>` : ""}
          ${args.youtube ? `<tr><td style="padding:8px 0;color:#6b7280;">YouTube</td><td style="padding:8px 0;">${escapeHtml(args.youtube)}</td></tr>` : ""}
          ${args.niche ? `<tr><td style="padding:8px 0;color:#6b7280;">Niche</td><td style="padding:8px 0;">${escapeHtml(args.niche)}</td></tr>` : ""}
          ${args.followers ? `<tr><td style="padding:8px 0;color:#6b7280;">Followers</td><td style="padding:8px 0;">${escapeHtml(args.followers)}</td></tr>` : ""}
        </table>
        ${args.message ? `
        <div style="margin-top:16px;">
          <p style="color:#6b7280;margin-bottom:6px;">About themselves:</p>
          <div style="background:#f3f4f6;padding:16px;border-radius:8px;">${escapeHtml(args.message)}</div>
        </div>` : ""}
        <p style="margin-top:24px;color:#9ca3af;font-size:12px;">Reply directly to this email to respond to the application.</p>
      </div>
    `,
  });
}
