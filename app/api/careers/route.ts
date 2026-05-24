/// <reference types="nodemailer" />
import nodemailer, { type Transporter } from "nodemailer";

export const runtime = "nodejs";

const MAX_FILE_BYTES = 5 * 1024 * 1024;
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
        const formData = await request.formData();
        const name = String(formData.get("name") ?? "").trim();
        const email = String(formData.get("email") ?? "").trim();
        const phone = String(formData.get("phone") ?? "").trim();
        const role = String(formData.get("role") ?? "").trim();
        const experience = String(formData.get("experience") ?? "").trim();
        const message = String(formData.get("message") ?? "").trim();
        const resume = formData.get("resume") as File | null;

        if (!name || !email || !phone || !role || !experience || !resume) {
            return Response.json({ error: "Missing required fields." }, { status: 400 });
        }

        if (resume.size > MAX_FILE_BYTES) {
            return Response.json({ error: "Resume exceeds 5MB." }, { status: 413 });
        }

        const smtpHost = process.env.SMTP_HOST;
        const smtpPort = Number(process.env.SMTP_PORT ?? 587);
        const smtpUser = process.env.SMTP_USER;
        const smtpPass = process.env.SMTP_PASS;
        const toAddress = process.env.CAREERS_TO ?? "bugrifix@gmail.com";
        const fromAddress = process.env.CAREERS_FROM ?? smtpUser ?? toAddress;

        if (!smtpHost || !smtpUser || !smtpPass) {
            return Response.json({ error: "Email service not configured." }, { status: 500 });
        }

        const transporter = getTransporter(smtpHost, smtpPort, smtpUser, smtpPass);

        const buffer = Buffer.from(await resume.arrayBuffer());

        void transporter
            .sendMail({
                from: fromAddress,
                to: toAddress,
                subject: `[Bugrifix Careers] ${role} – ${name}`,
                text:
                    `Name: ${name}\n` +
                    `Email: ${email}\n` +
                    `Phone: ${phone}\n` +
                    `Position: ${role}\n` +
                    `Experience: ${experience}\n\n` +
                    `Message:\n${message || ""}`,
                replyTo: email,
                attachments: [
                    {
                        filename: resume.name,
                        content: buffer,
                        contentType: resume.type || "application/octet-stream",
                    },
                ],
            })
            .catch((error) => {
                console.error("Failed to send careers email", error);
            });

        return Response.json({ ok: true, queued: true });
    } catch (error) {
        return Response.json({ error: "Failed to send application." }, { status: 500 });
    }
}
