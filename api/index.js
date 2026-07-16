


// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";
// import nodemailer from "nodemailer";

// dotenv.config();

// const app = express();

// /* ==========================================================
//    CORS CONFIGURATION
// ========================================================== */

// const allowedOrigins = [
//   "http://localhost:5173",

//   // Production domains
//   "https://theprompt.co.uk",
//   "https://www.theprompt.co.uk",

//   // Replace this with your actual Vercel frontend URL
//   "https://theprompt-frontend.vercel.app",
// ];

// app.use(
//   cors({
//     origin(origin, callback) {
//       if (!origin || allowedOrigins.includes(origin)) {
//         return callback(null, true);
//       }

//       return callback(new Error("Not allowed by CORS"));
//     },
//     credentials: true,
//   })
// );

// app.use(express.json());

// app.get("/", (req, res) => {
//   res.send("The Prompt Pest Control Backend Server Running");
// });

// /* ==========================================================
//    BRAND CONFIGURATION
// ========================================================== */

// const BRAND_NAME = "The Prompt Pest Control";

// const BRAND_PRIMARY = "#F4E940";
// const BRAND_PRIMARY_DARK = "#031B38";
// const BRAND_SECONDARY = "#082A55";
// const BRAND_LIGHT = "#F7F9FC";
// const BRAND_WHITE = "#FFFFFF";
// const BRAND_TEXT = "#1F2937";
// const BRAND_MUTED = "#64748B";

// /* ==========================================================
//    HELPERS
// ========================================================== */

// const escapeHtml = (value = "") =>
//   String(value)
//     .replaceAll("&", "&amp;")
//     .replaceAll("<", "&lt;")
//     .replaceAll(">", "&gt;")
//     .replaceAll('"', "&quot;")
//     .replaceAll("'", "&#039;");

// const createTransporter = () => {
//   return nodemailer.createTransport({
//     service: "gmail",
//     auth: {
//       user: process.env.EMAIL_USER,
//       pass: process.env.EMAIL_PASS,
//     },
//   });
// };

// /* ==========================================================
//    CONTACT FORM
// ========================================================== */

// app.post("/api/contact", async (req, res) => {
//   try {
//     const {
//       name,
//       email,
//       phone,
//       postcode,
//       service,
//       message,
//     } = req.body;

//     if (!name || !email || !phone || !postcode || !message) {
//       return res.status(400).json({
//         success: false,
//         message:
//           "Name, email, phone number, postcode and message are required.",
//       });
//     }

//     const safeName = escapeHtml(name);
//     const safeEmail = escapeHtml(email);
//     const safePhone = escapeHtml(phone);
//     const safePostcode = escapeHtml(postcode);
//     const safeService = escapeHtml(service || "Not Selected");
//     const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");

//     const transporter = createTransporter();

//     const info = await transporter.sendMail({
//       from: `"${BRAND_NAME}" <${process.env.EMAIL_USER}>`,
//       to: process.env.RECEIVER_EMAIL,
//       replyTo: email,

//       subject: `${BRAND_NAME} | New Website Enquiry | ${name} | #${Date.now()}`,

//       text: `
// New Website Enquiry

// Business  : ${BRAND_NAME}

// Name      : ${name}
// Email     : ${email}
// Phone     : ${phone}
// Postcode  : ${postcode}
// Service   : ${service || "Not Selected"}

// Message

// ${message}
//       `,

//       html: `
// <div style="
//   margin:0;
//   padding:40px 20px;
//   background:${BRAND_LIGHT};
//   font-family:Arial,Helvetica,sans-serif;
// ">

//   <div style="
//     max-width:680px;
//     margin:0 auto;
//     overflow:hidden;
//     border-radius:24px;
//     background:${BRAND_WHITE};
//     box-shadow:0 18px 55px rgba(3,27,56,0.12);
//   ">

//     <div style="
//       padding:38px 32px;
//       text-align:center;
//       background:${BRAND_PRIMARY_DARK};
//       border-bottom:6px solid ${BRAND_PRIMARY};
//     ">
//       <div style="
//         display:inline-block;
//         margin-bottom:14px;
//         padding:8px 16px;
//         border-radius:999px;
//         background:${BRAND_PRIMARY};
//         color:${BRAND_PRIMARY_DARK};
//         font-size:12px;
//         font-weight:800;
//         letter-spacing:1.5px;
//         text-transform:uppercase;
//       ">
//         Website Enquiry
//       </div>

//       <h1 style="
//         margin:0;
//         color:${BRAND_WHITE};
//         font-size:30px;
//         line-height:1.2;
//         font-weight:800;
//       ">
//         New Pest Control Enquiry
//       </h1>

//       <p style="
//         margin:12px 0 0;
//         color:rgba(255,255,255,0.72);
//         font-size:15px;
//         font-weight:600;
//       ">
//         ${BRAND_NAME}
//       </p>
//     </div>

//     <div style="
//       padding:34px;
//       color:${BRAND_TEXT};
//     ">

//       <div style="
//         margin-bottom:14px;
//         padding:18px;
//         border-radius:16px;
//         background:${BRAND_LIGHT};
//         border:1px solid #E5E7EB;
//       ">
//         <div style="
//           color:${BRAND_MUTED};
//           font-size:12px;
//           font-weight:800;
//           letter-spacing:0.8px;
//           text-transform:uppercase;
//         ">
//           Customer Name
//         </div>

//         <div style="
//           margin-top:6px;
//           color:${BRAND_TEXT};
//           font-size:18px;
//           font-weight:800;
//         ">
//           ${safeName}
//         </div>
//       </div>

//       <div style="
//         margin-bottom:14px;
//         padding:18px;
//         border-radius:16px;
//         background:${BRAND_LIGHT};
//         border:1px solid #E5E7EB;
//       ">
//         <div style="
//           color:${BRAND_MUTED};
//           font-size:12px;
//           font-weight:800;
//           letter-spacing:0.8px;
//           text-transform:uppercase;
//         ">
//           Email Address
//         </div>

//         <div style="
//           margin-top:6px;
//           font-size:17px;
//           font-weight:700;
//         ">
//           <a
//             href="mailto:${safeEmail}"
//             style="
//               color:${BRAND_SECONDARY};
//               text-decoration:none;
//             "
//           >
//             ${safeEmail}
//           </a>
//         </div>
//       </div>

//       <div style="
//         margin-bottom:14px;
//         padding:18px;
//         border-radius:16px;
//         background:${BRAND_LIGHT};
//         border:1px solid #E5E7EB;
//       ">
//         <div style="
//           color:${BRAND_MUTED};
//           font-size:12px;
//           font-weight:800;
//           letter-spacing:0.8px;
//           text-transform:uppercase;
//         ">
//           Phone Number
//         </div>

//         <div style="
//           margin-top:6px;
//           font-size:17px;
//           font-weight:800;
//         ">
//           <a
//             href="tel:${safePhone}"
//             style="
//               color:${BRAND_SECONDARY};
//               text-decoration:none;
//             "
//           >
//             ${safePhone}
//           </a>
//         </div>
//       </div>

//       <div style="
//         margin-bottom:14px;
//         padding:18px;
//         border-radius:16px;
//         background:${BRAND_LIGHT};
//         border:1px solid #E5E7EB;
//       ">
//         <div style="
//           color:${BRAND_MUTED};
//           font-size:12px;
//           font-weight:800;
//           letter-spacing:0.8px;
//           text-transform:uppercase;
//         ">
//           Postcode
//         </div>

//         <div style="
//           margin-top:6px;
//           color:${BRAND_TEXT};
//           font-size:17px;
//           font-weight:800;
//         ">
//           ${safePostcode}
//         </div>
//       </div>

//       <div style="
//         margin-bottom:22px;
//         padding:18px;
//         border-radius:16px;
//         background:${BRAND_LIGHT};
//         border:1px solid #E5E7EB;
//       ">
//         <div style="
//           color:${BRAND_MUTED};
//           font-size:12px;
//           font-weight:800;
//           letter-spacing:0.8px;
//           text-transform:uppercase;
//         ">
//           Requested Service
//         </div>

//         <div style="
//           margin-top:6px;
//           color:${BRAND_TEXT};
//           font-size:17px;
//           font-weight:800;
//         ">
//           ${safeService}
//         </div>
//       </div>

//       <h2 style="
//         margin:28px 0 12px;
//         color:${BRAND_PRIMARY_DARK};
//         font-size:20px;
//         font-weight:800;
//       ">
//         Customer Message
//       </h2>

//       <div style="
//         padding:24px;
//         border-left:6px solid ${BRAND_PRIMARY};
//         border-radius:16px;
//         background:#FFFDEB;
//         color:${BRAND_TEXT};
//         font-size:15px;
//         line-height:1.8;
//       ">
//         ${safeMessage}
//       </div>
//     </div>

//     <div style="
//       padding:24px 30px;
//       text-align:center;
//       background:${BRAND_PRIMARY_DARK};
//       border-top:1px solid rgba(255,255,255,0.08);
//     ">
//       <p style="
//         margin:0;
//         color:rgba(255,255,255,0.78);
//         font-size:13px;
//         font-weight:600;
//         line-height:1.6;
//       ">
//         This enquiry was submitted from the official
//         <strong style="color:${BRAND_PRIMARY};">
//           ${BRAND_NAME}
//         </strong>
//         website.
//       </p>
//     </div>

//   </div>
// </div>
//       `,
//     });

//     // console.log("CONTACT MAIL SENT:", info.messageId);
//     // console.log("CONTACT ACCEPTED:", info.accepted);
//     // console.log("CONTACT REJECTED:", info.rejected);

//     return res.status(200).json({
//       success: true,
//       message: "Your enquiry has been sent successfully.",
//       messageId: info.messageId,
//       accepted: info.accepted,
//       rejected: info.rejected,
//     });
//   } catch (error) {
//     console.error("Contact Email Error:", error);

//     return res.status(500).json({
//       success: false,
//       message: "Email sending failed.",
//       error: error.message,
//     });
//   }
// });

// /* ==========================================================
//    CALLBACK FORM
// ========================================================== */

// app.post("/api/callback", async (req, res) => {
//   try {
//     const {
//       name,
//       postcode,
//       phone,
//     } = req.body;

//     if (!name || !postcode || !phone) {
//       return res.status(400).json({
//         success: false,
//         message: "Name, postcode and phone number are required.",
//       });
//     }

//     const safeName = escapeHtml(name);
//     const safePostcode = escapeHtml(postcode);
//     const safePhone = escapeHtml(phone);

//     const transporter = createTransporter();

//     const info = await transporter.sendMail({
//       from: `"${BRAND_NAME}" <${process.env.EMAIL_USER}>`,
//       to: process.env.RECEIVER_EMAIL,

//       subject: `${BRAND_NAME} | Callback Request | ${name} | #${Date.now()}`,

//       text: `
// New Callback Request

// Business : ${BRAND_NAME}

// Name     : ${name}
// Postcode : ${postcode}
// Phone    : ${phone}
//       `,

//       html: `
// <div style="
//   margin:0;
//   padding:40px 20px;
//   background:${BRAND_LIGHT};
//   font-family:Arial,Helvetica,sans-serif;
// ">

//   <div style="
//     max-width:680px;
//     margin:0 auto;
//     overflow:hidden;
//     border-radius:24px;
//     background:${BRAND_WHITE};
//     box-shadow:0 18px 55px rgba(3,27,56,0.12);
//   ">

//     <div style="
//       padding:38px 32px;
//       text-align:center;
//       background:${BRAND_PRIMARY_DARK};
//       border-bottom:6px solid ${BRAND_PRIMARY};
//     ">
//       <div style="
//         display:inline-block;
//         margin-bottom:14px;
//         padding:8px 16px;
//         border-radius:999px;
//         background:${BRAND_PRIMARY};
//         color:${BRAND_PRIMARY_DARK};
//         font-size:12px;
//         font-weight:800;
//         letter-spacing:1.5px;
//         text-transform:uppercase;
//       ">
//         Callback Request
//       </div>

//       <h1 style="
//         margin:0;
//         color:${BRAND_WHITE};
//         font-size:30px;
//         line-height:1.2;
//         font-weight:800;
//       ">
//         New Callback Request
//       </h1>

//       <p style="
//         margin:12px 0 0;
//         color:rgba(255,255,255,0.72);
//         font-size:15px;
//         font-weight:600;
//       ">
//         ${BRAND_NAME}
//       </p>
//     </div>

//     <div style="
//       padding:34px;
//       color:${BRAND_TEXT};
//     ">

//       <div style="
//         margin-bottom:14px;
//         padding:18px;
//         border-radius:16px;
//         background:${BRAND_LIGHT};
//         border:1px solid #E5E7EB;
//       ">
//         <div style="
//           color:${BRAND_MUTED};
//           font-size:12px;
//           font-weight:800;
//           letter-spacing:0.8px;
//           text-transform:uppercase;
//         ">
//           Customer Name
//         </div>

//         <div style="
//           margin-top:6px;
//           color:${BRAND_TEXT};
//           font-size:18px;
//           font-weight:800;
//         ">
//           ${safeName}
//         </div>
//       </div>

//       <div style="
//         margin-bottom:14px;
//         padding:18px;
//         border-radius:16px;
//         background:${BRAND_LIGHT};
//         border:1px solid #E5E7EB;
//       ">
//         <div style="
//           color:${BRAND_MUTED};
//           font-size:12px;
//           font-weight:800;
//           letter-spacing:0.8px;
//           text-transform:uppercase;
//         ">
//           Postcode
//         </div>

//         <div style="
//           margin-top:6px;
//           color:${BRAND_TEXT};
//           font-size:18px;
//           font-weight:800;
//         ">
//           ${safePostcode}
//         </div>
//       </div>

//       <div style="
//         margin-bottom:14px;
//         padding:18px;
//         border-radius:16px;
//         background:${BRAND_LIGHT};
//         border:1px solid #E5E7EB;
//       ">
//         <div style="
//           color:${BRAND_MUTED};
//           font-size:12px;
//           font-weight:800;
//           letter-spacing:0.8px;
//           text-transform:uppercase;
//         ">
//           Phone Number
//         </div>

//         <div style="
//           margin-top:6px;
//           font-size:18px;
//           font-weight:800;
//         ">
//           <a
//             href="tel:${safePhone}"
//             style="
//               color:${BRAND_SECONDARY};
//               text-decoration:none;
//             "
//           >
//             ${safePhone}
//           </a>
//         </div>
//       </div>

//     </div>

//     <div style="
//       padding:24px 30px;
//       text-align:center;
//       background:${BRAND_PRIMARY_DARK};
//       border-top:1px solid rgba(255,255,255,0.08);
//     ">
//       <p style="
//         margin:0;
//         color:rgba(255,255,255,0.78);
//         font-size:13px;
//         font-weight:600;
//         line-height:1.6;
//       ">
//         Automated callback notification from
//         <strong style="color:${BRAND_PRIMARY};">
//           ${BRAND_NAME}
//         </strong>.
//       </p>
//     </div>

//   </div>
// </div>
//       `,
//     });

//     // console.log("CALLBACK MAIL SENT:", info.messageId);
//     // console.log("CALLBACK ACCEPTED:", info.accepted);
//     // console.log("CALLBACK REJECTED:", info.rejected);

//     return res.status(200).json({
//       success: true,
//       message: "Your callback request has been submitted successfully.",
//       messageId: info.messageId,
//       accepted: info.accepted,
//       rejected: info.rejected,
//     });
//   } catch (error) {
//     console.error("Callback Email Error:", error);

//     return res.status(500).json({
//       success: false,
//       message: "Email sending failed.",
//       error: error.message,
//     });
//   }
// });

// /* ==========================================================
//    LOCAL SERVER
// ========================================================== */

// const PORT = process.env.PORT || 5000;

// // Keep this commented when deploying on Vercel.
// // Uncomment it only when running the backend locally without Vercel.

// app.listen(PORT, () => {
//   console.log(`${BRAND_NAME} backend running on port ${PORT}`);
// });

// export default app;













import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import nodemailer from "nodemailer";

dotenv.config();

const app = express();

/* ==========================================================
   APP / SECURITY CONFIGURATION
========================================================== */

const allowedOrigins = [
  "http://localhost:5173",

  // Production mein apne domains yahan add karna:
  // "https://blueoakgeneralsupplies.co.uk",
  // "https://www.blueoakgeneralsupplies.co.uk",
  // "https://your-frontend.vercel.app",
];

app.use(
  cors({
    origin(origin, callback) {
      /*
        Postman, server health checks aur direct API requests mein
        kabhi Origin header nahi hota, isliye !origin allow hai.
      */
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },

    credentials: true,
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
  })
);

app.use(express.json({ limit: "100kb" }));
app.use(express.urlencoded({ extended: true, limit: "100kb" }));

/* ==========================================================
   BRAND CONFIGURATION
========================================================== */

const BRAND_NAME = "Blueoak General Supplies";

const BRAND_PRIMARY = "#568227";
const BRAND_PRIMARY_LIGHT = "#A1C96A";
const BRAND_PRIMARY_DARK = "#001C43";
const BRAND_SECONDARY = "#0E365F";
const BRAND_LIGHT = "#F3F6F0";
const BRAND_WHITE = "#FFFFFF";
const BRAND_TEXT = "#1F2937";
const BRAND_MUTED = "#64748B";
const BRAND_BORDER = "#DDE5D8";

const BUSINESS_ADDRESS =
  "23 Donnybrook Road, London SW16 5AY";

/* ==========================================================
   BASIC ROUTES
========================================================== */

app.get("/", (req, res) => {
  res
    .status(200)
    .send(`${BRAND_NAME} Backend Server Running`);
});

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    service: BRAND_NAME,
    status: "running",
    timestamp: new Date().toISOString(),
  });
});

/* ==========================================================
   HELPERS
========================================================== */

const escapeHtml = (value = "") =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

const cleanText = (value = "") =>
  String(value).trim();

const isValidEmail = (email = "") =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
    String(email).trim()
  );

const createTransporter = () => {
  if (
    !process.env.EMAIL_USER ||
    !process.env.EMAIL_PASS
  ) {
    throw new Error(
      "EMAIL_USER and EMAIL_PASS must be configured in environment variables."
    );
  }

  return nodemailer.createTransport({
    service: "gmail",

    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
};

const getReceiverEmail = () => {
  if (!process.env.RECEIVER_EMAIL) {
    throw new Error(
      "RECEIVER_EMAIL must be configured in environment variables."
    );
  }

  return process.env.RECEIVER_EMAIL;
};

/* ==========================================================
   SHARED EMAIL TEMPLATE
========================================================== */

const createEmailShell = ({
  badge,
  title,
  subtitle,
  content,
  footerText,
}) => `
<!doctype html>

<html lang="en">
  <head>
    <meta charset="utf-8" />

    <meta
      name="viewport"
      content="width=device-width, initial-scale=1"
    />

    <title>${escapeHtml(title)}</title>
  </head>

  <body
    style="
      margin:0;
      padding:0;
      background:${BRAND_LIGHT};
      font-family:Arial,Helvetica,sans-serif;
      color:${BRAND_TEXT};
    "
  >
    <div
      style="
        padding:40px 18px;
      "
    >
      <div
        style="
          max-width:700px;
          margin:0 auto;
          overflow:hidden;
          border-radius:24px;
          background:${BRAND_WHITE};
          border:1px solid ${BRAND_BORDER};
          box-shadow:0 18px 55px rgba(0,28,67,0.12);
        "
      >
        <!-- Email Header -->

        <div
          style="
            padding:38px 30px;
            text-align:center;
            background:${BRAND_PRIMARY_DARK};
            border-bottom:6px solid ${BRAND_PRIMARY};
          "
        >
          <div
            style="
              display:inline-block;
              margin-bottom:14px;
              padding:8px 16px;
              border-radius:999px;
              background:${BRAND_PRIMARY};
              color:${BRAND_WHITE};
              font-size:12px;
              font-weight:800;
              letter-spacing:1.4px;
              text-transform:uppercase;
            "
          >
            ${escapeHtml(badge)}
          </div>

          <h1
            style="
              margin:0;
              color:${BRAND_WHITE};
              font-size:30px;
              line-height:1.2;
              font-weight:800;
            "
          >
            ${escapeHtml(title)}
          </h1>

          <p
            style="
              margin:12px 0 0;
              color:rgba(255,255,255,0.72);
              font-size:15px;
              font-weight:600;
            "
          >
            ${escapeHtml(subtitle)}
          </p>
        </div>

        <!-- Email Content -->

        <div
          style="
            padding:34px;
          "
        >
          ${content}
        </div>

        <!-- Email Footer -->

        <div
          style="
            padding:24px 30px;
            text-align:center;
            background:${BRAND_PRIMARY_DARK};
            border-top:1px solid rgba(255,255,255,0.08);
          "
        >
          <p
            style="
              margin:0;
              color:rgba(255,255,255,0.78);
              font-size:13px;
              font-weight:600;
              line-height:1.6;
            "
          >
            ${footerText}
          </p>

          <p
            style="
              margin:8px 0 0;
              color:${BRAND_PRIMARY_LIGHT};
              font-size:12px;
              font-weight:700;
            "
          >
            ${escapeHtml(BUSINESS_ADDRESS)}
          </p>
        </div>
      </div>
    </div>
  </body>
</html>
`;

/* ==========================================================
   EMAIL INFORMATION CARD
========================================================== */

const createInfoCard = ({
  label,
  value,
  href = "",
}) => {
  const safeLabel = escapeHtml(label);

  /*
    Value yahan already clean text hoti hai.
    Is helper ke andar escape karke email ko secure rakha gaya hai.
  */
  const safeValue = escapeHtml(
    value || "Not provided"
  );

  const valueMarkup = href
    ? `
      <a
        href="${escapeHtml(href)}"
        style="
          color:${BRAND_SECONDARY};
          text-decoration:none;
          font-size:17px;
          font-weight:800;
          word-break:break-word;
        "
      >
        ${safeValue}
      </a>
    `
    : `
      <div
        style="
          color:${BRAND_TEXT};
          font-size:17px;
          line-height:1.6;
          font-weight:800;
          word-break:break-word;
        "
      >
        ${safeValue}
      </div>
    `;

  return `
    <div
      style="
        margin-bottom:14px;
        padding:18px;
        border-radius:16px;
        background:${BRAND_LIGHT};
        border:1px solid ${BRAND_BORDER};
      "
    >
      <div
        style="
          margin-bottom:6px;
          color:${BRAND_MUTED};
          font-size:12px;
          font-weight:800;
          letter-spacing:0.8px;
          text-transform:uppercase;
        "
      >
        ${safeLabel}
      </div>

      ${valueMarkup}
    </div>
  `;
};

/* ==========================================================
   CONTACT FORM API
========================================================== */

app.post("/api/contact", async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      postcode,
      service,
      message,
    } = req.body ?? {};

    const cleanName = cleanText(name);
    const cleanEmail = cleanText(email);
    const cleanPhone = cleanText(phone);
    const cleanPostcode = cleanText(postcode);
    const cleanService = cleanText(service);
    const cleanMessage = cleanText(message);

    /*
      Contact form mein ye fields required hain:

      name
      email
      phone
      postcode
      service
      message
    */

    if (
      !cleanName ||
      !cleanEmail ||
      !cleanPhone ||
      !cleanPostcode ||
      !cleanService ||
      !cleanMessage
    ) {
      return res.status(400).json({
        success: false,

        message:
          "Name, email, phone number, postcode, required service or product, and message are required.",
      });
    }

    if (!isValidEmail(cleanEmail)) {
      return res.status(400).json({
        success: false,
        message:
          "Please provide a valid email address.",
      });
    }

    if (cleanMessage.length < 15) {
      return res.status(400).json({
        success: false,

        message:
          "Please provide a little more information about your requirement.",
      });
    }

    const transporter = createTransporter();
    const receiverEmail = getReceiverEmail();

    /*
      HTML email ke liye message ko escape karke
      line breaks preserve kar rahe hain.
    */

    const safeMessage = escapeHtml(
      cleanMessage
    ).replaceAll("\n", "<br />");

    const content = `
      ${createInfoCard({
        label: "Customer Name",
        value: cleanName,
      })}

      ${createInfoCard({
        label: "Email Address",
        value: cleanEmail,
        href: `mailto:${cleanEmail}`,
      })}

      ${createInfoCard({
        label: "Phone Number",
        value: cleanPhone,
        href: `tel:${cleanPhone}`,
      })}

      ${createInfoCard({
        label: "Postcode",
        value: cleanPostcode,
      })}

      ${createInfoCard({
        label: "Required Service / Product",
        value: cleanService,
      })}

      <h2
        style="
          margin:28px 0 12px;
          color:${BRAND_PRIMARY_DARK};
          font-size:20px;
          font-weight:800;
        "
      >
        Customer Requirement
      </h2>

      <div
        style="
          padding:24px;
          border-left:6px solid ${BRAND_PRIMARY};
          border-radius:16px;
          background:#F6FAF2;
          color:${BRAND_TEXT};
          font-size:15px;
          line-height:1.8;
          word-break:break-word;
        "
      >
        ${safeMessage}
      </div>
    `;

    const info = await transporter.sendMail({
      from: `"${BRAND_NAME}" <${process.env.EMAIL_USER}>`,

      to: receiverEmail,

      /*
        User ke email ko replyTo banane se
        Gmail mein direct Reply press karke customer ko
        response bhej sakte ho.
      */

      replyTo: cleanEmail,

      subject:
        `${BRAND_NAME} | New Website Enquiry | ` +
        `${cleanName} | #${Date.now()}`,

      text: `
New Website Enquiry

Business           : ${BRAND_NAME}

Name               : ${cleanName}
Email              : ${cleanEmail}
Phone              : ${cleanPhone}
Postcode           : ${cleanPostcode}
Service / Product  : ${cleanService}

Customer Requirement

${cleanMessage}
      `.trim(),

      html: createEmailShell({
        badge: "Website Enquiry",

        title: "New Customer Enquiry",

        subtitle: BRAND_NAME,

        content,

        footerText: `
          This enquiry was submitted from the official
          <strong style="color:${BRAND_PRIMARY_LIGHT};">
            ${BRAND_NAME}
          </strong>
          website.
        `,
      }),
    });

    return res.status(200).json({
      success: true,

      message:
        "Your enquiry has been sent successfully.",

      messageId: info.messageId,
      accepted: info.accepted,
      rejected: info.rejected,
    });
  } catch (error) {
    console.error(
      "Contact Email Error:",
      error
    );

    return res.status(500).json({
      success: false,

      message:
        "Your enquiry could not be sent. Please try again shortly.",

      /*
        Production mein original error browser ko expose nahi hoga.
      */

      error:
        process.env.NODE_ENV === "development"
          ? error.message
          : undefined,
    });
  }
});

/* ==========================================================
   CALLBACK FORM API
========================================================== */

app.post("/api/callback", async (req, res) => {
  try {
    const {
      name,
      postcode,
      phone,
      requirement,
    } = req.body ?? {};

    const cleanName = cleanText(name);
    const cleanPostcode = cleanText(postcode);
    const cleanPhone = cleanText(phone);

    /*
      Callback dropdown ki selected value
      requirement field mein frontend se aati hai.
    */

    const cleanRequirement =
      cleanText(requirement);

    if (
      !cleanName ||
      !cleanPostcode ||
      !cleanPhone ||
      !cleanRequirement
    ) {
      return res.status(400).json({
        success: false,

        message:
          "Name, postcode, phone number and requirement are required.",
      });
    }

    const transporter = createTransporter();
    const receiverEmail = getReceiverEmail();

    const content = `
      ${createInfoCard({
        label: "Customer Name",
        value: cleanName,
      })}

      ${createInfoCard({
        label: "Phone Number",
        value: cleanPhone,
        href: `tel:${cleanPhone}`,
      })}

      ${createInfoCard({
        label: "Postcode",
        value: cleanPostcode,
      })}

      ${createInfoCard({
        label: "Customer Requirement",
        value: cleanRequirement,
      })}

      <div
        style="
          margin-top:22px;
          padding:20px;
          border-left:6px solid ${BRAND_PRIMARY};
          border-radius:16px;
          background:#F6FAF2;
        "
      >
        <div
          style="
            color:${BRAND_PRIMARY_DARK};
            font-size:16px;
            font-weight:800;
            line-height:1.6;
          "
        >
          Please contact this customer to discuss their selected
          requirement.
        </div>
      </div>
    `;

    const info = await transporter.sendMail({
      from: `"${BRAND_NAME}" <${process.env.EMAIL_USER}>`,

      to: receiverEmail,

      subject:
        `${BRAND_NAME} | Callback Request | ` +
        `${cleanRequirement} | ${cleanName} | ` +
        `#${Date.now()}`,

      text: `
New Callback Request

Business     : ${BRAND_NAME}

Name         : ${cleanName}
Phone        : ${cleanPhone}
Postcode     : ${cleanPostcode}
Requirement  : ${cleanRequirement}
      `.trim(),

      html: createEmailShell({
        badge: "Callback Request",

        title: "New Callback Request",

        subtitle: BRAND_NAME,

        content,

        footerText: `
          Automated callback notification from
          <strong style="color:${BRAND_PRIMARY_LIGHT};">
            ${BRAND_NAME}
          </strong>.
        `,
      }),
    });

    return res.status(200).json({
      success: true,

      message:
        "Your callback request has been submitted successfully.",

      messageId: info.messageId,
      accepted: info.accepted,
      rejected: info.rejected,
    });
  } catch (error) {
    console.error(
      "Callback Email Error:",
      error
    );

    return res.status(500).json({
      success: false,

      message:
        "Your callback request could not be sent. Please try again shortly.",

      error:
        process.env.NODE_ENV === "development"
          ? error.message
          : undefined,
    });
  }
});

/* ==========================================================
   GLOBAL ERROR HANDLING
========================================================== */

app.use((error, req, res, next) => {
  if (
    error?.message === "Not allowed by CORS"
  ) {
    return res.status(403).json({
      success: false,

      message:
        "This website origin is not allowed to access the API.",
    });
  }

  console.error(
    "Unhandled Server Error:",
    error
  );

  return res.status(500).json({
    success: false,

    message:
      "An unexpected server error occurred.",
  });
});

/* ==========================================================
   LOCAL SERVER / VERCEL EXPORT
========================================================== */

const PORT = process.env.PORT || 5000;

/*
  Local development mein app.listen chalega.

  Vercel par process.env.VERCEL available hota hai,
  isliye Vercel deployment par manual listener start nahi hoga.
*/

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(
      `${BRAND_NAME} backend running on port ${PORT}`
    );
  });
}

export default app;