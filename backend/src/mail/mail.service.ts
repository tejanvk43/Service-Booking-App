import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import type { Transporter } from 'nodemailer';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private transporter: Transporter;
  private isDev: boolean;

  constructor(private config: ConfigService) {
    this.isDev = config.get('NODE_ENV') !== 'production';

    this.transporter = nodemailer.createTransport({
      host: config.get('SMTP_HOST', 'smtp.gmail.com'),
      port: config.get<number>('SMTP_PORT', 587),
      secure: false,
      auth: {
        user: config.get('SMTP_USER', ''),
        pass: config.get('SMTP_PASS', ''),
      },
    });
  }

  private get fromAddress(): string {
    return this.config.get('SMTP_FROM', 'ByteShop <noreply@byteshop.com>');
  }

  async sendOtp(email: string, otp: string): Promise<void> {
    const subject = 'Your ByteShop Verification Code';
    const html = `
      <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 480px; margin: 0 auto; padding: 32px; background: #f8f9fa; border-radius: 12px;">
        <div style="text-align: center; margin-bottom: 24px;">
          <h1 style="color: #1a1a2e; font-size: 24px; margin: 0;">🖥️ ByteShop</h1>
          <p style="color: #666; font-size: 14px; margin-top: 4px;">Computer Solutions</p>
        </div>
        <div style="background: white; padding: 32px; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.06);">
          <p style="color: #333; font-size: 16px; margin-top: 0;">Your verification code is:</p>
          <div style="text-align: center; margin: 24px 0;">
            <span style="font-size: 36px; font-weight: bold; letter-spacing: 8px; color: #e94560; background: #fff0f3; padding: 12px 24px; border-radius: 8px; display: inline-block;">${otp}</span>
          </div>
          <p style="color: #666; font-size: 14px;">This code expires in <strong>5 minutes</strong>. Don't share it with anyone.</p>
        </div>
        <p style="color: #999; font-size: 12px; text-align: center; margin-top: 16px;">
          If you didn't request this code, please ignore this email.
        </p>
      </div>
    `;

    await this.send(email, subject, html, otp);
  }

  async sendBookingConfirmation(
    email: string,
    details: {
      serviceName: string;
      date: string;
      timeSlot: string;
      type: string;
      bookingId: string;
    },
  ): Promise<void> {
    const subject = `Booking Confirmed — ${details.serviceName}`;
    const html = `
      <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 480px; margin: 0 auto; padding: 32px; background: #f8f9fa; border-radius: 12px;">
        <div style="text-align: center; margin-bottom: 24px;">
          <h1 style="color: #1a1a2e; font-size: 24px; margin: 0;">🖥️ ByteShop</h1>
          <p style="color: #666; font-size: 14px; margin-top: 4px;">Booking Confirmation</p>
        </div>
        <div style="background: white; padding: 32px; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.06);">
          <div style="text-align: center; margin-bottom: 20px;">
            <span style="font-size: 48px;">✅</span>
          </div>
          <h2 style="color: #1a1a2e; text-align: center; margin: 0 0 20px;">Booking Confirmed!</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 8px 0; color: #666; border-bottom: 1px solid #eee;">Service</td><td style="padding: 8px 0; color: #333; font-weight: 600; border-bottom: 1px solid #eee; text-align: right;">${details.serviceName}</td></tr>
            <tr><td style="padding: 8px 0; color: #666; border-bottom: 1px solid #eee;">Date</td><td style="padding: 8px 0; color: #333; font-weight: 600; border-bottom: 1px solid #eee; text-align: right;">${details.date}</td></tr>
            <tr><td style="padding: 8px 0; color: #666; border-bottom: 1px solid #eee;">Time</td><td style="padding: 8px 0; color: #333; font-weight: 600; border-bottom: 1px solid #eee; text-align: right;">${details.timeSlot}</td></tr>
            <tr><td style="padding: 8px 0; color: #666;">Type</td><td style="padding: 8px 0; color: #333; font-weight: 600; text-align: right;">${details.type.replace('_', ' ')}</td></tr>
          </table>
          <p style="color: #666; font-size: 13px; margin-top: 20px; text-align: center;">Booking ID: <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 4px;">${details.bookingId}</code></p>
        </div>
      </div>
    `;

    await this.send(email, subject, html);
  }

  async sendBookingStatusUpdate(
    email: string,
    details: {
      serviceName: string;
      status: string;
      bookingId: string;
    },
  ): Promise<void> {
    const statusColors: Record<string, string> = {
      CONFIRMED: '#28a745',
      IN_PROGRESS: '#ffc107',
      COMPLETED: '#17a2b8',
      CANCELLED: '#dc3545',
    };
    const color = statusColors[details.status] ?? '#666';

    const subject = `Booking ${details.status.replace('_', ' ')} — ${details.serviceName}`;
    const html = `
      <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 480px; margin: 0 auto; padding: 32px; background: #f8f9fa; border-radius: 12px;">
        <div style="text-align: center; margin-bottom: 24px;">
          <h1 style="color: #1a1a2e; font-size: 24px; margin: 0;">🖥️ ByteShop</h1>
          <p style="color: #666; font-size: 14px; margin-top: 4px;">Booking Update</p>
        </div>
        <div style="background: white; padding: 32px; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.06); text-align: center;">
          <p style="color: #333; font-size: 16px;">Your booking for <strong>${details.serviceName}</strong> has been updated:</p>
          <div style="margin: 20px 0;">
            <span style="background: ${color}; color: white; padding: 8px 20px; border-radius: 20px; font-weight: 600; font-size: 14px; text-transform: uppercase; letter-spacing: 1px;">${details.status.replace('_', ' ')}</span>
          </div>
          <p style="color: #666; font-size: 13px;">Booking ID: <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 4px;">${details.bookingId}</code></p>
        </div>
      </div>
    `;

    await this.send(email, subject, html);
  }

  private async send(
    to: string,
    subject: string,
    html: string,
    otp?: string,
  ): Promise<void> {
    if (this.isDev) {
      this.logger.log(`📧 [DEV] Email to ${to}: ${subject}`);
      if (otp) {
        this.logger.log(`🔑 [DEV] OTP: ${otp}`);
      }
      return;
    }

    try {
      await this.transporter.sendMail({
        from: this.fromAddress,
        to,
        subject,
        html,
      });
      this.logger.log(`📧 Email sent to ${to}: ${subject}`);
    } catch (error) {
      this.logger.error(`❌ Failed to send email to ${to}`, error);
    }
  }
}
