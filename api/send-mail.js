import { Resend } from "resend";
import { z } from "zod";
import dotenv from "dotenv";

dotenv.config({
    path: ".env.local"
});

const MAX_FILE_SIZE = 2 * 1024 * 1024;
const MAX_FILES = 5;

// Server-side validation
const enquirySchema = z.object({

    fullName: z.string().trim().min(1).max(120),

    company: z.string().trim().min(1).max(120),

    email: z.string().trim().email().max(255),

    phone: z.string().trim().max(30).optional(),

    country: z.string().trim().max(80).optional(),

    projectType: z.string().trim().min(1).max(100),

    service: z.string().trim().min(1).max(100),

    projectSize: z.string().trim().min(1).max(100),

    timeline: z.string().trim().min(1).max(100),

    requirements: z.string().trim().min(10).max(2000),

    consent: z.literal(true),

    files: z.array(
        z.object({

            filename: z.string()
                .min(1)
                .max(200)
                .regex(/\.(pdf|dwg|dxf|zip|jpg|jpeg|png)$/i),

            content: z.string()
                .min(1)
                .max(2800000)
                .regex(/^[A-Za-z0-9+/]+={0,2}$/)

        })
    ).max(MAX_FILES).optional().default([])

});

// Prevent HTML injection
const escapeHtml = (value) => {

    return String(value).replace(/[&<>"']/g, (char) => ({

        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"

    })[char]);

};

export default async function handler(req, res) {

    const isLocal =
        process.env.VERCEL_ENV === "development" ||
        process.env.NODE_ENV === "development";

    // GET request for API testing
    if (req.method === "GET") {

        return res.status(200).json({
            status: true,
            message: "Archvello Design API is working"
        });

    }

    // Allow only POST requests for email sending
    if (req.method !== "POST") {

        res.setHeader("Allow", "GET, POST");

        return res.status(405).json({
            status: false,
            message: "Method not allowed"
        });

    }

    try {

        // 1. Receive request data
        let body;

        try {

            body = typeof req.body === "string"
                ? JSON.parse(req.body)
                : req.body;

        } catch {

            return res.status(400).json({
                status: false,
                message: "Invalid JSON request"
            });

        }

        if (!body || typeof body !== "object") {

            return res.status(400).json({
                status: false,
                message: "Invalid request data"
            });

        }

        // 2. Validate request data
        const result = enquirySchema.safeParse(body);

        if (!result.success) {

            console.error(
                "Validation Error:",
                result.error.issues
            );

            return res.status(422).json({
                status: false,
                message: "Please provide valid enquiry details",
                errors: result.error.issues
            });

        }

        // 3. Get validated request fields
        const {
            fullName,
            company,
            email,
            phone,
            country,
            projectType,
            service,
            projectSize,
            timeline,
            requirements,
            consent,
            files
        } = result.data;

        // 4. Validate attachment size
        const totalFileSize = files.reduce(
            (total, file) =>
                total + Buffer.from(
                    file.content,
                    "base64"
                ).length,
            0
        );

        if (totalFileSize > MAX_FILE_SIZE) {

            return res.status(422).json({
                status: false,
                message: "Total attachment size must not exceed 2 MB"
            });

        }

        // 5. Get environment variables
        const apiKey = process.env.RESEND_API_KEY;
        const emailFrom = process.env.EMAIL_FROM;
        const emailTo = process.env.EMAIL_TO;

        // Debug environment configuration
        console.log("========== EMAIL CONFIGURATION ==========");

        console.log("API Key Available:", Boolean(apiKey));
        console.log("EMAIL_FROM:", emailFrom);
        console.log("EMAIL_TO:", emailTo);
        console.log("VERCEL_ENV:", process.env.VERCEL_ENV);
        console.log("Total Attachments:", files.length);

        console.log("=========================================");

        // 6. Check email configuration
        if (!apiKey || !emailFrom || !emailTo) {

            return res.status(500).json({
                status: false,
                message: "Email service is not configured"
            });

        }

        // 7. Initialize Resend
        const resend = new Resend(apiKey);

        // 8. Prepare email fields
        const fields = [

            ["Full Name", fullName],

            ["Company", company],

            ["Business Email", email],

            ["Phone / WhatsApp", phone || "Not provided"],

            ["Country", country || "Not provided"],

            ["Project Type", projectType],

            ["Service Required", service],

            ["Project Size", projectSize],

            ["Required Timeline", timeline],

            ["Project Requirements", requirements],

            ["Consent", consent ? "Accepted" : "Not accepted"],

            [
                "Attachments",
                files.length > 0
                    ? files.map((file) => file.filename).join(", ")
                    : "No attachments"
            ]

        ];

        // 9. Generate HTML table rows
        const tableRows = fields.map(([label, value]) => `

            <tr>

                <td style="
                    padding: 12px;
                    background: #f5f5f5;
                    border: 1px solid #ddd;
                    width: 35%;
                    font-weight: bold;
                ">
                    ${escapeHtml(label)}
                </td>

                <td style="
                    padding: 12px;
                    border: 1px solid #ddd;
                    white-space: pre-wrap;
                    overflow-wrap: anywhere;
                ">
                    ${escapeHtml(value)}
                </td>

            </tr>

        `).join("");

        // 10. Send email using Resend
        const { data, error } = await resend.emails.send({

            from: emailFrom,

            to: [emailTo],

            replyTo: email,

            subject: "New Project Enquiry | Archvello Design",

            text: fields.map(
                ([label, value]) => `${label}: ${value}`
            ).join("\n\n"),

            html: `

                <div style="
                    font-family: Arial, sans-serif;
                    max-width: 700px;
                    margin: auto;
                    border: 1px solid #ddd;
                    color: #222;
                ">

                    <div style="
                        background: #202020;
                        color: #ffffff;
                        padding: 25px;
                    ">

                        <h2 style="margin: 0;">
                            ARCHVELLO DESIGN
                        </h2>

                        <p>New Project Enquiry</p>

                    </div>

                    <div style="padding: 25px;">

                        <p>Dear Archvello Design Team,</p>

                        <p>
                            You have received a new project
                            enquiry from your website.
                        </p>

                        <table style="
                            width: 100%;
                            border-collapse: collapse;
                            font-size: 14px;
                        ">

                            ${tableRows}

                        </table>

                        <p>
                            Please contact the customer
                            regarding their project requirements.
                        </p>

                        <p>
                            Regards,<br/>
                            Archvello Design Website
                        </p>

                    </div>

                    <div style="
                        background: #f5f5f5;
                        padding: 15px;
                        text-align: center;
                        font-size: 12px;
                    ">

                        This email was generated automatically
                        from the Archvello Design website.

                    </div>

                </div>

            `,

            attachments: files.map((file) => ({

                filename: file.filename,

                content: file.content

            }))

        });

        // 11. Handle Resend API error
        if (error) {

            console.error("========== RESEND ERROR ==========");

            console.error("Error Name:", error.name);

            console.error("Error Message:", error.message);

            console.error("Status Code:", error.statusCode);

            console.error("==================================");

            return res.status(502).json({

                status: false,

                message: isLocal
                    ? error.message
                    : "Unable to send email. Please try again.",

                ...(isLocal && {
                    error_name: error.name,
                    error_code: error.statusCode
                })

            });

        }

        // 12. Successful response
        console.log("========== EMAIL SUCCESS ==========");

        console.log("Email ID:", data?.id);

        console.log("===================================");

        return res.status(200).json({

            status: true,

            message: "Your enquiry has been submitted successfully.",

            email_id: data?.id

        });

    } catch (error) {

        console.error("========== SERVER ERROR ==========");

        console.error("Error Name:", error.name);

        console.error("Error Message:", error.message);

        console.error("Error Stack:", error.stack);

        console.error("==================================");

        return res.status(500).json({

            status: false,

            message: isLocal
                ? error.message
                : "Something went wrong. Please try again."

        });

    }

}