type Inquiry = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

// Visitor input belongs only in text nodes, never in markup or attributes.
function escapeText(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

export function formatInquiry({ name, email, subject, message }: Inquiry) {
  const body = escapeText(message).replace(/\r\n?|\n/g, "<br>");
  return {
    reply_to: email,
    subject: `Portfolio inquiry — ${subject}`,
    text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    html: `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;background:#fff;color:#2c2026;font:16px/1.55 Arial,sans-serif">
  <div style="max-width:580px;margin:0 auto;padding:20px;overflow-wrap:anywhere;word-wrap:break-word">
    <p style="margin:0 0 12px;color:#782846;font-size:13px;letter-spacing:1px;font-weight:bold">DJTURIN.DEV &nbsp; / &nbsp; CONTACT</p>
    <h1 dir="auto" style="margin:0 0 16px;font: bold 26px/1.25 Georgia,serif">${escapeText(subject)}</h1>
    <p style="margin:0 0 20px;padding:12px 16px;border-left:3px solid #782846;background:#f8f3f5">
      <strong>${escapeText(name)}</strong><br>${escapeText(email)}
    </p>
    <div dir="auto">${body}</div>
    <p style="margin:24px 0 0;padding-top:12px;border-top:1px solid #ded5da;color:#62545c;font-size:14px">Use Reply to respond to the address provided above.</p>
  </div>
</body>
</html>`,
  };
}
