/*
 * Contact-form emails in the site's palette: obsidian, champagne gold, ivory.
 * Email clients ignore web fonts and most modern CSS, so these use tables,
 * inline styles and system font stacks (Bodoni and Didot where installed, Georgia otherwise).
 */

const SITE_URL = "https://mohammadalhawamdeh.tech";
const CALENDLY = "https://calendly.com/websolarch/30min";
const LINKEDIN = "https://www.linkedin.com/in/mohammad-alhawamdeh/";
const GITHUB = "https://github.com/mohamadAlhawameda";

const C = {
  page: "#070708",
  card: "#0f0f11",
  panel: "#151517",
  line: "#26252a",
  ivory: "#eae3d4",
  ivory2: "#b6afa1",
  ivory3: "#7a756c",
  gold: "#c9a96e",
  gold2: "#e6cd98",
  ink: "#0a0a0b",
};

const SERIF =
  "'Bodoni 72', 'Bodoni MT', Didot, 'Didot LT STD', Georgia, 'Times New Roman', serif";
const SANS = "'Helvetica Neue', Helvetica, Arial, sans-serif";

export function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const paragraphs = (value) => escapeHtml(value).replace(/\r?\n/g, "<br />");

const label = (text) =>
  `<p style="margin:0 0 10px;font-family:${SANS};font-size:11px;letter-spacing:3px;text-transform:uppercase;color:${C.gold};">${text}</p>`;

const rule = (top = 36, bottom = 36) =>
  `<tr><td style="padding:${top}px 48px ${bottom}px;"><div style="height:1px;line-height:1px;background:${C.line};">&nbsp;</div></td></tr>`;

function button(href, text, primary = true) {
  const bg = primary ? C.ivory : "transparent";
  const fg = primary ? C.ink : C.ivory;
  const border = primary ? C.ivory : "#3a3934";
  return `<a href="${href}" style="display:inline-block;padding:14px 26px;margin:0 8px 10px 0;border:1px solid ${border};border-radius:999px;background:${bg};color:${fg};font-family:${SANS};font-size:14px;font-weight:600;text-decoration:none;">${text}</a>`;
}

function signature() {
  return `        <tr>
          <td style="padding:0 48px 40px;">
            <div style="height:1px;line-height:1px;background:${C.line};margin-bottom:28px;">&nbsp;</div>
            <p style="margin:0 0 6px;font-family:${SERIF};font-size:17px;color:${C.ivory};">Mohammad Alhawamdeh</p>
            <p style="margin:0 0 16px;font-family:${SANS};font-size:13px;color:${C.ivory3};">Software Engineer, Toronto</p>
            <p style="margin:0;font-family:${SANS};font-size:13px;line-height:22px;">
              <a href="${SITE_URL}" style="color:${C.gold2};text-decoration:none;">Website</a>
              <span style="color:${C.ivory3};">&nbsp;&middot;&nbsp;</span>
              <a href="${LINKEDIN}" style="color:${C.gold2};text-decoration:none;">LinkedIn</a>
              <span style="color:${C.ivory3};">&nbsp;&middot;&nbsp;</span>
              <a href="${GITHUB}" style="color:${C.gold2};text-decoration:none;">GitHub</a>
            </p>
          </td>
        </tr>`;
}

function layout({ preheader, body, footer = signature() }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="color-scheme" content="dark light" />
<meta name="supported-color-schemes" content="dark light" />
<title>Mohammad Alhawamdeh</title>
</head>
<body style="margin:0;padding:0;background:${C.page};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${C.page};">${escapeHtml(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.page}" style="background:${C.page};">
  <tr>
    <td align="center" style="padding:40px 16px;">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.card}" style="width:100%;max-width:600px;background:${C.card};border:1px solid ${C.line};border-radius:10px;">
        <tr>
          <td style="padding:36px 48px 0;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td width="46" valign="middle">
                  <div style="width:42px;height:42px;line-height:42px;border:1px solid ${C.gold};border-radius:50%;text-align:center;font-family:${SERIF};font-size:15px;letter-spacing:1px;color:${C.gold2};">MA</div>
                </td>
                <td valign="middle" style="padding-left:14px;">
                  <p style="margin:0;font-family:${SERIF};font-style:italic;font-size:19px;color:${C.ivory};">Alhawamdeh</p>
                  <p style="margin:2px 0 0;font-family:${SANS};font-size:10px;letter-spacing:2.5px;text-transform:uppercase;color:${C.ivory3};">Software Engineer</p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr><td style="padding:28px 48px 0;"><div style="height:1px;line-height:1px;background:${C.gold};width:56px;">&nbsp;</div></td></tr>
        ${body}
        ${footer}
      </table>
      <p style="margin:24px 0 0;font-family:${SANS};font-size:11px;letter-spacing:1px;color:${C.ivory3};">&copy; ${new Date().getFullYear()} Mohammad Alhawamdeh &middot; Toronto, Canada</p>
    </td>
  </tr>
</table>
</body>
</html>`;
}

function messageBlock({ subject, message }) {
  return `
        <tr>
          <td style="padding:0 48px;">
            ${label("Your message")}
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.panel}" style="background:${C.panel};border-left:2px solid ${C.gold};border-radius:0 6px 6px 0;">
              <tr>
                <td style="padding:22px 24px;">
                  ${subject ? `<p style="margin:0 0 10px;font-family:${SERIF};font-size:19px;line-height:26px;color:${C.ivory};">${escapeHtml(subject)}</p>` : ""}
                  <p style="margin:0;font-family:${SANS};font-size:15px;line-height:24px;color:${C.ivory2};">${paragraphs(message)}</p>
                </td>
              </tr>
            </table>
          </td>
        </tr>`;
}

/** Sent to the visitor to confirm their message arrived. */
export function confirmationEmail({ name, subject, message }) {
  const first = String(name).trim().split(/\s+/)[0] || "there";
  const body = `
        <tr>
          <td style="padding:40px 48px 0;">
            ${label("Message received")}
            <h1 style="margin:0;font-family:${SERIF};font-weight:400;font-size:40px;line-height:44px;letter-spacing:-0.5px;color:${C.ivory};">Thank you,<br /><em style="color:${C.gold2};">${escapeHtml(first)}.</em></h1>
            <p style="margin:24px 0 0;font-family:${SANS};font-size:16px;line-height:26px;color:${C.ivory2};">Your message reached me and I'll reply personally as soon as I can. If it's easier to talk it through, you're welcome to book a call.</p>
          </td>
        </tr>
        ${rule(36, 36)}
        ${messageBlock({ subject, message })}
        <tr>
          <td style="padding:36px 48px 40px;">
            ${button(CALENDLY, "Book a 30-minute call")}${button(`${SITE_URL}/#work`, "See my work", false)}
          </td>
        </tr>`;

  return {
    subject: "Thank you for your message",
    html: layout({
      preheader: "Your message reached me. I'll reply personally as soon as I can.",
      body,
    }),
    text: [
      `Thank you, ${first}.`,
      "",
      "Your message reached me and I'll reply personally as soon as I can.",
      `If it's easier to talk it through, you can book a call: ${CALENDLY}`,
      "",
      "Your message",
      subject ? `Subject: ${subject}` : "",
      message,
      "",
      "Mohammad Alhawamdeh",
      "Software Engineer, Toronto",
      SITE_URL,
    ]
      .join("\n"),
  };
}

/** Sent to Mohammad when someone submits the contact form. */
export function notificationEmail({ name, email, subject, message, receivedAt = new Date() }) {
  const when = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Toronto",
    dateStyle: "long",
    timeStyle: "short",
  }).format(receivedAt);
  const replySubject = encodeURIComponent(`Re: ${subject || "Your message"}`);
  const replyHref = `mailto:${encodeURIComponent(email)}?subject=${replySubject}`;

  const row = (key, value) => `
              <tr>
                <td width="96" valign="top" style="padding:12px 0;border-bottom:1px solid ${C.line};font-family:${SANS};font-size:11px;letter-spacing:2px;text-transform:uppercase;color:${C.ivory3};">${key}</td>
                <td valign="top" style="padding:12px 0;border-bottom:1px solid ${C.line};font-family:${SANS};font-size:15px;color:${C.ivory};">${value}</td>
              </tr>`;

  const body = `
        <tr>
          <td style="padding:40px 48px 0;">
            ${label("New enquiry")}
            <h1 style="margin:0;font-family:${SERIF};font-weight:400;font-size:38px;line-height:42px;letter-spacing:-0.5px;color:${C.ivory};">${escapeHtml(name)}</h1>
            <p style="margin:12px 0 0;font-family:${SANS};font-size:13px;color:${C.ivory3};">${escapeHtml(when)} &middot; Toronto time</p>
          </td>
        </tr>
        <tr>
          <td style="padding:28px 48px 0;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:1px solid ${C.line};">
              ${row("From", escapeHtml(name))}
              ${row("Email", `<a href="mailto:${escapeHtml(email)}" style="color:${C.gold2};text-decoration:none;">${escapeHtml(email)}</a>`)}
              ${row("Subject", escapeHtml(subject || "(none)"))}
            </table>
          </td>
        </tr>
        <tr><td style="padding:32px 48px 0;"></td></tr>
        ${messageBlock({ subject: "", message }).replace("Your message", "Message")}
        <tr>
          <td style="padding:32px 48px 40px;">
            ${button(replyHref, `Reply to ${escapeHtml(String(name).trim().split(/\s+/)[0] || "sender")}`)}
          </td>
        </tr>`;

  return {
    subject: `New enquiry from ${name}${subject ? `: ${subject}` : ""}`,
    html: layout({
      preheader: `${name} wrote: ${String(message).slice(0, 90)}`,
      body,
      footer: `
        <tr>
          <td style="padding:0 48px 36px;">
            <div style="height:1px;line-height:1px;background:${C.line};margin-bottom:22px;">&nbsp;</div>
            <p style="margin:0;font-family:${SANS};font-size:12px;line-height:20px;color:${C.ivory3};">Sent from the contact form on <a href="${SITE_URL}" style="color:${C.gold2};text-decoration:none;">mohammadalhawamdeh.tech</a>. Replying to this email goes straight to ${escapeHtml(name)}.</p>
          </td>
        </tr>`,
    }),
    text: [
      `New enquiry from ${name}`,
      `Received ${when} (Toronto time)`,
      "",
      `Email: ${email}`,
      `Subject: ${subject || "(none)"}`,
      "",
      message,
      "",
      `Sent from the contact form at ${SITE_URL}`,
    ].join("\n"),
  };
}

