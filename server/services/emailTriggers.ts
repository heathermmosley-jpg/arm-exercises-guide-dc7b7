/**
 * Email Trigger Service
 * Handles automated email sending based on customer events
 */

import { EmailService } from './emailService';

export class EmailTriggers {
  /**
   * Trigger welcome email on successful purchase
   */
  static async onPurchaseComplete(
    customerEmail: string,
    customerName: string,
    productName: string,
    downloadLink?: string
  ): Promise<boolean> {
    try {
      console.log(`[Email Trigger] Purchase complete for ${customerEmail}`);
      
      const template = EmailService.generateWelcomeEmail(customerName, productName, downloadLink);
      const success = await EmailService.sendEmail(customerEmail, template);
      
      if (success) {
        console.log(`[Email Trigger] Welcome email sent to ${customerEmail}`);
      }
      
      return success;
    } catch (error) {
      console.error('[Email Trigger] Failed to send welcome email:', error);
      return false;
    }
  }

  /**
   * Trigger monthly newsletter on specific date
   * Should be called by a cron job on the 1st of each month
   */
  static async sendMonthlyNewsletter(customerEmails: string[]): Promise<number> {
    try {
      console.log(`[Email Trigger] Sending monthly newsletter to ${customerEmails.length} customers`);
      
      const month = new Date().toLocaleString('default', { month: 'long' });
      const customers = customerEmails.map(email => ({
        email,
        name: 'Valued Member'
      }));
      
      const template = EmailService.generateNewsletterEmail('Member', month);
      const sent = await EmailService.sendBatchEmails(customers, template);
      
      console.log(`[Email Trigger] Monthly newsletter sent: ${sent}/${customerEmails.length}`);
      return sent;
    } catch (error) {
      console.error('[Email Trigger] Failed to send monthly newsletter:', error);
      return 0;
    }
  }

  /**
   * Trigger special offer email
   * Called when admin creates a new promotion
   */
  static async sendSpecialOffer(
    customerEmails: string[],
    offerTitle: string,
    discount: number
  ): Promise<number> {
    try {
      console.log(`[Email Trigger] Sending special offer to ${customerEmails.length} customers`);
      
      const customers = customerEmails.map(email => ({
        email,
        name: 'Valued Member'
      }));
      
      const template = EmailService.generateOfferEmail('Member', offerTitle, discount);
      const sent = await EmailService.sendBatchEmails(customers, template);
      
      console.log(`[Email Trigger] Special offer sent: ${sent}/${customerEmails.length}`);
      return sent;
    } catch (error) {
      console.error('[Email Trigger] Failed to send special offer:', error);
      return 0;
    }
  }

  /**
   * Trigger re-engagement email for inactive customers
   * Called for customers who haven't logged in for 30 days
   */
  static async sendReEngagementEmail(customerEmail: string, customerName: string): Promise<boolean> {
    try {
      console.log(`[Email Trigger] Sending re-engagement email to ${customerEmail}`);
      
      const template = {
        type: 'newsletter' as const,
        subject: `We miss you! Come back for new exercises 💚`,
        html: `
          <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #333;">
            <div style="background: linear-gradient(135deg, #A8C5A8 0%, #E8F0E8 100%); padding: 30px; border-radius: 12px; text-align: center; margin-bottom: 30px;">
              <h1 style="color: #2D5016; margin: 0; font-size: 24px;">We Miss You, ${customerName}! 👋</h1>
            </div>

            <div style="margin-bottom: 30px;">
              <p style="color: #555; line-height: 1.6; font-size: 16px;">
                It's been a while since we've seen you. We've added new exercises and features to help you continue your wellness journey!
              </p>
            </div>

            <div style="background-color: #F5F9F5; padding: 20px; border-radius: 8px; margin-bottom: 30px;">
              <h3 style="color: #2D5016; margin-top: 0;">What's New:</h3>
              <ul style="color: #555; line-height: 1.8;">
                <li>✨ 5 new bonus exercises for neck and back</li>
                <li>📊 Enhanced progress tracking dashboard</li>
                <li>🎁 Special comeback offer: 30% off any upgrade</li>
                <li>💬 Direct support from our wellness team</li>
              </ul>
            </div>

            <div style="text-align: center; margin: 30px 0;">
              <a href="https://shoulder-exercises.manus.space/dashboard" style="background-color: #A8C5A8; color: white; padding: 12px 30px; text-decoration: none; border-radius: 25px; display: inline-block; font-weight: bold; font-size: 16px;">
                Return to Your Dashboard
              </a>
            </div>

            <div style="background-color: #FFF8DC; padding: 20px; border-radius: 8px; border-left: 4px solid #A8C5A8;">
              <p style="color: #555; margin: 0;">
                <strong>Use code: WELCOME30</strong> for 30% off when you upgrade your plan!
              </p>
            </div>

            <div style="text-align: center; color: #999; font-size: 12px; border-top: 1px solid #ddd; padding-top: 20px; margin-top: 30px;">
              <p>© 2026 Shoulder Exercises for Seniors. All rights reserved.</p>
            </div>
          </div>
        `,
      };
      
      const success = await EmailService.sendEmail(customerEmail, template);
      
      if (success) {
        console.log(`[Email Trigger] Re-engagement email sent to ${customerEmail}`);
      }
      
      return success;
    } catch (error) {
      console.error('[Email Trigger] Failed to send re-engagement email:', error);
      return false;
    }
  }

  /**
   * Trigger subscription renewal reminder
   * Sent 3 days before renewal date
   */
  static async sendRenewalReminder(
    customerEmail: string,
    customerName: string,
    renewalDate: string,
    amount: number
  ): Promise<boolean> {
    try {
      console.log(`[Email Trigger] Sending renewal reminder to ${customerEmail}`);
      
      const template = {
        type: 'newsletter' as const,
        subject: `Your subscription renews soon! 🔄`,
        html: `
          <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #333;">
            <div style="background: linear-gradient(135deg, #A8C5A8 0%, #E8F0E8 100%); padding: 30px; border-radius: 12px; text-align: center; margin-bottom: 30px;">
              <h1 style="color: #2D5016; margin: 0; font-size: 24px;">Subscription Renewal Reminder</h1>
            </div>

            <div style="margin-bottom: 30px;">
              <p style="color: #555; line-height: 1.6; font-size: 16px;">
                Hi ${customerName},
              </p>
              <p style="color: #555; line-height: 1.6; font-size: 16px;">
                Your subscription will renew on <strong>${renewalDate}</strong> for <strong>$${amount}</strong>.
              </p>
            </div>

            <div style="background-color: #F5F9F5; padding: 20px; border-radius: 8px; margin-bottom: 30px;">
              <p style="color: #555; margin: 0;">
                Your subscription includes unlimited access to all exercises, new content monthly, and priority support.
              </p>
            </div>

            <div style="text-align: center; margin: 30px 0;">
              <a href="https://shoulder-exercises.manus.space/dashboard" style="background-color: #A8C5A8; color: white; padding: 12px 30px; text-decoration: none; border-radius: 25px; display: inline-block; font-weight: bold; font-size: 16px;">
                Manage Subscription
              </a>
            </div>

            <p style="color: #999; font-size: 12px; text-align: center;">
              If you have any questions, reply to this email or contact our support team.
            </p>

            <div style="text-align: center; color: #999; font-size: 12px; border-top: 1px solid #ddd; padding-top: 20px; margin-top: 30px;">
              <p>© 2026 Shoulder Exercises for Seniors. All rights reserved.</p>
            </div>
          </div>
        `,
      };
      
      const success = await EmailService.sendEmail(customerEmail, template);
      
      if (success) {
        console.log(`[Email Trigger] Renewal reminder sent to ${customerEmail}`);
      }
      
      return success;
    } catch (error) {
      console.error('[Email Trigger] Failed to send renewal reminder:', error);
      return false;
    }
  }
}
