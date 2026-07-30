const nodemailer = require("nodemailer");

// Reuse a single transporter across calls
let transporter;

const getTransporter = () => {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
  }
  return transporter;
};

/**
 * Sends an email. Fails silently (logs only) so that email problems
 * never block the primary request (registration, order placement, etc).
 */
const sendEmail = async ({ to, subject, html }) => {
  try {
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.log(
        `✉️  Email skipped (no EMAIL_USER/EMAIL_PASS configured). Would send "${subject}" to ${to}`
      );
      return;
    }

    await getTransporter().sendMail({
      from: `"E-Commerce Store" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html,
    });

    console.log(`✅ Email sent to ${to}: ${subject}`);
  } catch (error) {
    console.error("❌ Email send failed:", error.message);
  }
};

// ==========================================
// Email templates
// ==========================================

const sendWelcomeEmail = (user) =>
  sendEmail({
    to: user.email,
    subject: "Welcome to our Store!",
    html: `<h2>Hi ${user.name},</h2>
      <p>Thanks for registering with us. Your account has been created successfully.</p>`,
  });

const sendPasswordResetEmail = (user, resetUrl) =>
  sendEmail({
    to: user.email,
    subject: "Password Reset Request",
    html: `<h2>Hi ${user.name},</h2>
      <p>You requested a password reset. Click the link below to reset your password:</p>
      <p><a href="${resetUrl}">${resetUrl}</a></p>
      <p>This link expires in 30 minutes. If you did not request this, ignore this email.</p>`,
  });

const sendOrderConfirmationEmail = (user, order) =>
  sendEmail({
    to: user.email,
    subject: `Order Confirmed - #${order._id}`,
    html: `<h2>Hi ${user.name},</h2>
      <p>Your order has been placed successfully.</p>
      <p><b>Order ID:</b> ${order._id}</p>
      <p><b>Total Amount:</b> ₹${order.totalAmount}</p>
      <p><b>Payment Method:</b> ${order.paymentMethod}</p>`,
  });

const sendOrderStatusEmail = (user, order) =>
  sendEmail({
    to: user.email,
    subject: `Order Update - #${order._id}`,
    html: `<h2>Hi ${user.name},</h2>
      <p>Your order status has been updated to: <b>${order.orderStatus}</b></p>
      <p><b>Order ID:</b> ${order._id}</p>`,
  });

module.exports = {
  sendEmail,
  sendWelcomeEmail,
  sendPasswordResetEmail,
  sendOrderConfirmationEmail,
  sendOrderStatusEmail,
};
