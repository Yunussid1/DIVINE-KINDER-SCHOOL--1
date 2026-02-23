/**
 * Email Configuration using Nodemailer
 * 
 * Handles sending email notifications for:
 * - New admission enquiries
 * - Contact form submissions
 * - Admin notifications
 */

import nodemailer from 'nodemailer';

/**
 * Email configuration from environment variables
 */
const EMAIL_HOST = process.env.EMAIL_HOST || 'smtp.gmail.com';
const EMAIL_PORT = parseInt(process.env.EMAIL_PORT || '587');
const EMAIL_USER = process.env.EMAIL_USER || '';
const EMAIL_PASS = process.env.EMAIL_PASS || '';
const EMAIL_FROM = process.env.EMAIL_FROM || 'Divine Kinder School <noreply@divinekinder.com>';

/**
 * Create and configure Nodemailer transporter
 * 
 * Uses TLS for secure email transmission
 * Supports Gmail, Outlook, and other SMTP providers
 */
export const createTransporter = () => {
  return nodemailer.createTransport({
    host: EMAIL_HOST,
    port: EMAIL_PORT,
    secure: EMAIL_PORT === 465, // true for 465, false for other ports
    auth: EMAIL_USER && EMAIL_PASS ? {
      user: EMAIL_USER,
      pass: EMAIL_PASS,
    } : undefined,
    tls: {
      rejectUnauthorized: false, // Allow self-signed certificates in development
    },
  });
};

/**
 * Check if email is configured
 */
export const isEmailConfigured = (): boolean => {
  return !!(EMAIL_USER && EMAIL_PASS);
};

/**
 * Send admission enquiry notification email
 */
export const sendAdmissionNotification = async (data: {
  childName: string;
  parentName: string;
  email: string;
  phone: string;
  grade: string;
}): Promise<boolean> => {
  if (!isEmailConfigured()) {
    console.log('⚠️  Email not configured. Skipping notification.');
    return false;
  }

  try {
    const transporter = createTransporter();
    
    const mailOptions = {
      from: EMAIL_FROM,
      to: EMAIL_USER, // Send to admin
      subject: `🎓 New Admission Enquiry - ${data.childName}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 20px; border-radius: 10px 10px 0 0;">
            <h1 style="color: white; margin: 0;">🎓 New Admission Enquiry</h1>
            <p style="color: #e0e0e0; margin: 5px 0 0 0;">Divine Kinder Play School</p>
          </div>
          
          <div style="padding: 30px; background: #f9f9f9; border: 1px solid #e0e0e0; border-top: none;">
            <h2 style="color: #333; margin-top: 0;">Parent Details</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #e0e0e0;"><strong>Child Name:</strong></td>
                <td style="padding: 10px 0; border-bottom: 1px solid #e0e0e0;">${data.childName}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #e0e0e0;"><strong>Parent Name:</strong></td>
                <td style="padding: 10px 0; border-bottom: 1px solid #e0e0e0;">${data.parentName}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #e0e0e0;"><strong>Email:</strong></td>
                <td style="padding: 10px 0; border-bottom: 1px solid #e0e0e0;">${data.email}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #e0e0e0;"><strong>Phone:</strong></td>
                <td style="padding: 10px 0; border-bottom: 1px solid #e0e0e0;">${data.phone}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0;"><strong>Interested Grade:</strong></td>
                <td style="padding: 10px 0;">${data.grade}</td>
              </tr>
            </table>
            
            <p style="margin-top: 20px; color: #666; font-size: 14px;">
              Please follow up with the parent at your earliest convenience.
            </p>
          </div>
          
          <div style="padding: 15px; text-align: center; background: #f0f0f0; border-radius: 0 0 10px 10px; font-size: 12px; color: #666;">
            <p>This is an automated notification from Divine Kinder School</p>
          </div>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log('✅ Admission notification email sent');
    return true;
  } catch (error) {
    console.error('❌ Failed to send admission notification:', error);
    return false;
  }
};

/**
 * Send contact form notification email
 */
export const sendContactNotification = async (data: {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}): Promise<boolean> => {
  if (!isEmailConfigured()) {
    console.log('⚠️  Email not configured. Skipping notification.');
    return false;
  }

  try {
    const transporter = createTransporter();
    
    const mailOptions = {
      from: EMAIL_FROM,
      to: EMAIL_USER,
      subject: `📩 New Contact Message - ${data.subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 20px; border-radius: 10px 10px 0 0;">
            <h1 style="color: white; margin: 0;">📩 New Contact Message</h1>
            <p style="color: #e0e0e0; margin: 5px 0 0 0;">Divine Kinder Play School</p>
          </div>
          
          <div style="padding: 30px; background: #f9f9f9; border: 1px solid #e0e0e0; border-top: none;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #e0e0e0;"><strong>Name:</strong></td>
                <td style="padding: 10px 0; border-bottom: 1px solid #e0e0e0;">${data.name}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #e0e0e0;"><strong>Email:</strong></td>
                <td style="padding: 10px 0; border-bottom: 1px solid #e0e0e0;">${data.email}</td>
              </tr>
              ${data.phone ? `
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #e0e0e0;"><strong>Phone:</strong></td>
                <td style="padding: 10px 0; border-bottom: 1px solid #e0e0e0;">${data.phone}</td>
              </tr>
              ` : ''}
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #e0e0e0;"><strong>Subject:</strong></td>
                <td style="padding: 10px 0; border-bottom: 1px solid #e0e0e0;">${data.subject}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; vertical-align: top;"><strong>Message:</strong></td>
                <td style="padding: 10px 0;">${data.message.replace(/\n/g, '<br>')}</td>
              </tr>
            </table>
          </div>
          
          <div style="padding: 15px; text-align: center; background: #f0f0f0; border-radius: 0 0 10px 10px; font-size: 12px; color: #666;">
            <p>This is an automated notification from Divine Kinder School</p>
          </div>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log('✅ Contact notification email sent');
    return true;
  } catch (error) {
    console.error('❌ Failed to send contact notification:', error);
    return false;
  }
};

/**
 * Send auto-reply to contact form submitter
 */
export const sendContactAutoReply = async (data: {
  to: string;
  name: string;
}): Promise<boolean> => {
  if (!isEmailConfigured()) {
    return false;
  }

  try {
    const transporter = createTransporter();
    
    const mailOptions = {
      from: EMAIL_FROM,
      to: data.to,
      subject: 'Thank you for contacting Divine Kinder Play School! 🎓',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 20px; border-radius: 10px 10px 0 0;">
            <h1 style="color: white; margin: 0;">Thank You! 🎉</h1>
          </div>
          
          <div style="padding: 30px; background: #ffffff; border: 1px solid #e0e0e0; border-top: none;">
            <p style="font-size: 16px; color: #333;">Dear ${data.name},</p>
            
            <p style="font-size: 16px; color: #333; line-height: 1.6;">
              Thank you for reaching out to Divine Kinder Play School! We have received your message 
              and our team will get back to you within 24-48 hours.
            </p>
            
            <p style="font-size: 16px; color: #333; line-height: 1.6;">
              In the meantime, feel free to explore our website or visit us at our campus in Lucknow.
            </p>
            
            <div style="margin-top: 30px; padding: 20px; background: #f9f9f9; border-radius: 8px;">
              <p style="margin: 0; color: #666; font-size: 14px;"><strong>📍 Address:</strong><br>
              Divine Kinder Play School<br>
              Lucknow, Uttar Pradesh</p>
              
              <p style="margin: 15px 0 0 0; color: #666; font-size: 14px;"><strong>📞 Phone:</strong><br>
              +91 XXXXX XXXXX</p>
            </div>
          </div>
          
          <div style="padding: 15px; text-align: center; background: #f0f0f0; border-radius: 0 0 10px 10px; font-size: 12px; color: #666;">
            <p>Divine Kinder Play School - Nurturing Young Minds Since 2019</p>
          </div>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log('✅ Contact auto-reply sent');
    return true;
  } catch (error) {
    console.error('❌ Failed to send contact auto-reply:', error);
    return false;
  }
};
