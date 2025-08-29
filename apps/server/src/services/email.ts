import nodemailer from "nodemailer";
import { logger } from "./logger";
import { env } from "../config/env";

export interface EmailOptions {
  to: string | string[];
  subject: string;
  text?: string;
  html?: string;
  attachments?: Array<{
    filename: string;
    path?: string;
    content?: Buffer | string;
    contentType?: string;
  }>;
}

export interface EmailTemplate {
  subject: string;
  html: string;
  text?: string;
}

export class EmailService {
  private transporter!: nodemailer.Transporter;
  private isConfigured: boolean = false;

  constructor() {
    this.initializeTransporter();
  }

  private initializeTransporter() {
    try {
      // For development, use Ethereal Email (fake SMTP service)
      if (env.NODE_ENV === "development") {
        this.createEtherealTransporter();
      } else {
        this.createProductionTransporter();
      }
    } catch (error) {
      logger.error("Failed to initialize email transporter", error);
      this.isConfigured = false;
    }
  }

  private async createEtherealTransporter() {
    try {
      // Create test account for development
      const testAccount = await nodemailer.createTestAccount();

      this.transporter = nodemailer.createTransport({
        host: "smtp.ethereal.email",
        port: 587,
        secure: false,
        auth: {
          user: testAccount.user,
          pass: testAccount.pass,
        },
      });

      this.isConfigured = true;
      logger.info("Ethereal email transporter configured for development");
    } catch (error) {
      logger.error("Failed to create Ethereal transporter", error);
      this.isConfigured = false;
    }
  }

  private createProductionTransporter() {
    // Configure for production email service (Gmail, SendGrid, etc.)
    const emailConfig = {
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: parseInt(process.env.SMTP_PORT || "587"),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    };

    if (!emailConfig.auth.user || !emailConfig.auth.pass) {
      logger.warn("SMTP credentials not configured, email service disabled");
      this.isConfigured = false;
      return;
    }

    this.transporter = nodemailer.createTransport(emailConfig);
    this.isConfigured = true;
    logger.info("Production email transporter configured");
  }

  async sendEmail(options: EmailOptions): Promise<boolean> {
    if (!this.isConfigured) {
      logger.warn("Email service not configured, skipping email send");
      return false;
    }

    try {
      const mailOptions = {
        from: process.env.SMTP_FROM || '"MERN App" <noreply@example.com>',
        to: Array.isArray(options.to) ? options.to.join(", ") : options.to,
        subject: options.subject,
        text: options.text,
        html: options.html,
        attachments: options.attachments,
      };

      const info = await this.transporter.sendMail(mailOptions);

      if (env.NODE_ENV === "development") {
        logger.info("Email sent (development)", {
          messageId: info.messageId,
          previewUrl: nodemailer.getTestMessageUrl(info),
        });
      } else {
        logger.info("Email sent", {
          messageId: info.messageId,
          to: options.to,
          subject: options.subject,
        });
      }

      return true;
    } catch (error) {
      logger.error("Failed to send email", error);
      return false;
    }
  }

  // Email templates
  generateWelcomeEmail(name: string, email: string): EmailTemplate {
    return {
      subject: "Welcome to MERN App!",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h1 style="color: #333;">Welcome to MERN App!</h1>
          <p>Hi ${name},</p>
          <p>Thank you for joining our platform. We're excited to have you on board!</p>
          <p>Your account has been successfully created with the email: <strong>${email}</strong></p>
          <div style="margin: 30px 0;">
            <a href="${process.env.FRONTEND_URL || "http://localhost:3000"}" 
               style="background-color: #007bff; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px;">
              Get Started
            </a>
          </div>
          <p>If you have any questions, feel free to reach out to our support team.</p>
          <p>Best regards,<br>The MERN App Team</p>
        </div>
      `,
      text: `Welcome to MERN App!\n\nHi ${name},\n\nThank you for joining our platform. We're excited to have you on board!\n\nYour account has been successfully created with the email: ${email}\n\nGet started: ${
        process.env.FRONTEND_URL || "http://localhost:3000"
      }\n\nIf you have any questions, feel free to reach out to our support team.\n\nBest regards,\nThe MERN App Team`,
    };
  }

  generatePasswordResetEmail(name: string, resetToken: string): EmailTemplate {
    const resetUrl = `${process.env.FRONTEND_URL || "http://localhost:3000"}/reset-password?token=${resetToken}`;

    return {
      subject: "Password Reset Request",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h1 style="color: #333;">Password Reset Request</h1>
          <p>Hi ${name},</p>
          <p>We received a request to reset your password. Click the button below to create a new password:</p>
          <div style="margin: 30px 0;">
            <a href="${resetUrl}" 
               style="background-color: #dc3545; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px;">
              Reset Password
            </a>
          </div>
          <p>This link will expire in 1 hour for security reasons.</p>
          <p>If you didn't request this password reset, please ignore this email.</p>
          <p>Best regards,<br>The MERN App Team</p>
        </div>
      `,
      text: `Password Reset Request\n\nHi ${name},\n\nWe received a request to reset your password. Visit the following link to create a new password:\n\n${resetUrl}\n\nThis link will expire in 1 hour for security reasons.\n\nIf you didn't request this password reset, please ignore this email.\n\nBest regards,\nThe MERN App Team`,
    };
  }

  generateNotificationEmail(name: string, title: string, message: string): EmailTemplate {
    return {
      subject: title,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h1 style="color: #333;">${title}</h1>
          <p>Hi ${name},</p>
          <div style="background-color: #f8f9fa; padding: 20px; border-radius: 4px; margin: 20px 0;">
            ${message}
          </div>
          <p>Best regards,<br>The MERN App Team</p>
        </div>
      `,
      text: `${title}\n\nHi ${name},\n\n${message.replace(/<[^>]*>/g, "")}\n\nBest regards,\nThe MERN App Team`,
    };
  }

  // Convenience methods
  async sendWelcomeEmail(name: string, email: string): Promise<boolean> {
    const template = this.generateWelcomeEmail(name, email);
    return this.sendEmail({
      to: email,
      subject: template.subject,
      html: template.html,
      text: template.text,
    });
  }

  async sendPasswordResetEmail(name: string, email: string, resetToken: string): Promise<boolean> {
    const template = this.generatePasswordResetEmail(name, resetToken);
    return this.sendEmail({
      to: email,
      subject: template.subject,
      html: template.html,
      text: template.text,
    });
  }

  async sendNotificationEmail(name: string, email: string, title: string, message: string): Promise<boolean> {
    const template = this.generateNotificationEmail(name, title, message);
    return this.sendEmail({
      to: email,
      subject: template.subject,
      html: template.html,
      text: template.text,
    });
  }

  // Health check
  async verifyConnection(): Promise<boolean> {
    if (!this.isConfigured) {
      return false;
    }

    try {
      await this.transporter.verify();
      logger.info("Email service connection verified");
      return true;
    } catch (error) {
      logger.error("Email service connection failed", error);
      return false;
    }
  }
}

// Export singleton instance
export const emailService = new EmailService();
