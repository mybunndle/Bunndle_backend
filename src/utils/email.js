// import nodemailer from "nodemailer";
// import dotenv from "dotenv";

// dotenv.config();

// const transporter = nodemailer.createTransport({

//   host: process.env.EMAIL_HOST,

//   port: Number(process.env.EMAIL_PORT),

//   secure: false,

//   auth: {
//     user: process.env.EMAIL_USER,
//     pass: process.env.EMAIL_PASS,
//   },

//   tls: {
//     rejectUnauthorized: false,
//   },

// });

// transporter.verify((error, success) => {

//   if (error) {

//     console.log("❌ SMTP VERIFY ERROR:", error);

//   } else {

//     console.log("✅ BREVO SMTP READY");
//   }
// });

// const sendEmail = async ({
//   to,
//   subject,
//   html,
// }) => {

//   try {

//     const info = await transporter.sendMail({

//       from: `Bunndle <${process.env.EMAIL_FROM}>`,

//       to,

//       subject,

//       html,

//     });

//     console.log("✅ EMAIL SENT:", info.messageId);

//     return true;

//   } catch (error) {

//     console.log("❌ EMAIL ERROR:", error);

//     return false;
//   }
// };

// export default sendEmail;






import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,

  port: Number(process.env.EMAIL_PORT),

  secure: false,

  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },

  tls: {
    rejectUnauthorized: false,
  },
});

// ==========================================
// VERIFY SMTP CONNECTION
// ==========================================

transporter.verify((error, success) => {
  if (error) {
    console.log("❌ SMTP VERIFY ERROR:", error);
  } else {
    console.log("✅ BREVO SMTP READY");
  }
});

// ==========================================
// REUSABLE EMAIL FUNCTION
// ==========================================

const sendEmail = async ({
  to,
  subject,
  html,
  attachments = [],
}) => {
  try {
    const info = await transporter.sendMail({
      from: `Bunndle <${process.env.EMAIL_FROM}>`,

      to,

      subject,

      html,

      attachments,
    });

    console.log("✅ EMAIL SENT:", info.messageId);

    return true;
  } catch (error) {
    console.log("❌ EMAIL ERROR:", error);

    return false;
  }
};

export default sendEmail;