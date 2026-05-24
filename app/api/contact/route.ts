import nodemailer, { type Transporter } from "nodemailer";

export const runtime = "nodejs";

let cachedTransporter: Transporter | null = null;

const getTransporter = (
    smtpHost: string,
    smtpPort: number,
    smtpUser: string,
    smtpPass: string
) => {
    if (cachedTransporter) return cachedTransporter;
    cachedTransporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
            user: smtpUser,
            pass: smtpPass,
        },
        pool: true,
        maxConnections: 1,
        maxMessages: 100,
    });
    return cachedTransporter;
};

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const firstName = String(body?.firstName ?? "").trim();
        const lastName = String(body?.lastName ?? "").trim();
        const email = String(body?.email ?? "").trim();
        const company = String(body?.company ?? "").trim();
        const message = String(body?.message ?? "").trim();

        if (!firstName || !lastName || !email || !message) {
            return Response.json({ error: "Missing required fields." }, { status: 400 });
        }

        const smtpHost = process.env.SMTP_HOST;
        const smtpPort = Number(process.env.SMTP_PORT ?? 587);
        const smtpUser = process.env.SMTP_USER;
        const smtpPass = process.env.SMTP_PASS;
        const toAddress = process.env.CONTACT_TO ?? "bugrifix@gmail.com";
        const fromAddress = process.env.CONTACT_FROM ?? smtpUser ?? toAddress;

        if (!smtpHost || !smtpUser || !smtpPass) {
            return Response.json({ error: "Email service not configured." }, { status: 500 });
        }

        const transporter = getTransporter(smtpHost, smtpPort, smtpUser, smtpPass);

        void transporter
            .sendMail({
                from: fromAddress,
                to: toAddress,
                subject: `[Bugrifix] Contact – ${firstName} ${lastName}`,
                text:
                    `Name: ${firstName} ${lastName}\n` +
                    `Email: ${email}\n` +
                    `Company: ${company || "-"}\n\n` +
                    `Message:\n${message}`,
                replyTo: email,
            })
            .catch((error) => {
                console.error("Failed to send contact email", error);
            });

        return Response.json({ ok: true, queued: true });
    } catch (error) {
        return Response.json({ error: "Failed to send message." }, { status: 500 });
    }
}
