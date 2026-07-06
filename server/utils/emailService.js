const nodemailer = require('nodemailer');

const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: parseInt(process.env.EMAIL_PORT),
    secure: false, // TLS
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
};

const sendPasswordResetEmail = async ({ to, name, resetToken }) => {
  // The frontend reset link
  const resetUrl = `${process.env.CLIENT_URL}/reset-password?token=${resetToken}`;

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <style>
        body { margin:0; padding:0; background:#f9fafb; font-family: 'Segoe UI', Arial, sans-serif; }
        .container { max-width: 520px; margin: 40px auto; background: #fff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.08); }
        .header { background: linear-gradient(135deg, #064e3b, #16a34a); padding: 36px 40px; text-align: center; }
        .header h1 { color: #fff; margin: 0; font-size: 24px; font-weight: 800; }
        .header p { color: #bbf7d0; margin: 6px 0 0; font-size: 14px; }
        .body { padding: 36px 40px; }
        .body p { color: #374151; line-height: 1.7; font-size: 15px; margin: 0 0 16px; }
        .btn { display: block; width: fit-content; margin: 28px auto; padding: 14px 40px; background: #16a34a; color: #fff !important; text-decoration: none; border-radius: 12px; font-weight: 700; font-size: 16px; text-align: center; }
        .token-box { background: #f0fdf4; border: 1px dashed #86efac; border-radius: 10px; padding: 14px 20px; text-align: center; font-size: 13px; color: #166534; margin: 20px 0; word-break: break-all; }
        .warning { background: #fef9c3; border-left: 4px solid #facc15; padding: 12px 16px; border-radius: 6px; font-size: 13px; color: #854d0e; }
        .footer { background: #f3f4f6; padding: 20px 40px; text-align: center; font-size: 12px; color: #9ca3af; }
        .logo { font-size: 20px; font-weight: 800; color: #fff; }
        .logo span { color: #bbf7d0; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo">Agri<span>Price</span></div>
          <p>AI Crop Price Prediction</p>
        </div>
        <div class="body">
          <p>Hi <strong>${name}</strong>,</p>
          <p>We received a request to reset the password for your AgriPrice account. Click the button below to set a new password:</p>
          <a href="${resetUrl}" class="btn">🔐 Reset My Password</a>
          <div class="token-box">
            Or copy this link:<br />
            <strong>${resetUrl}</strong>
          </div>
          <div class="warning">
            ⏰ This link expires in <strong>30 minutes</strong>. If you didn't request this, you can safely ignore this email — your account is secure.
          </div>
        </div>
        <div class="footer">
          © ${new Date().getFullYear()} AgriPrice · Built for Indian Farmers<br/>
          If you have trouble, contact us at support@agriprice.com
        </div>
      </div>
    </body>
    </html>
  `;

  const transporter = createTransporter();

  await transporter.sendMail({
    from: process.env.EMAIL_FROM || 'AgriPrice <noreply@agriprice.com>',
    to,
    subject: '🌱 Reset Your AgriPrice Password',
    html,
    text: `Hi ${name},\n\nReset your password by visiting:\n${resetUrl}\n\nThis link expires in 30 minutes.\n\nIf you didn't request this, ignore this email.`,
  });
};

module.exports = { sendPasswordResetEmail };
