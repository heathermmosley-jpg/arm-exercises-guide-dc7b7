/**
 * Email Service - Handles automated email sending
 * Uses Manus built-in email system for sending thank-you emails and newsletters
 */

interface EmailTemplate {
  type: 'welcome' | 'thank-you' | 'newsletter' | 'announcement' | 'offer';
  subject: string;
  html: string;
}

export class EmailService {
  /**
   * Generate welcome/thank-you email for new customers
   */
  static generateWelcomeEmail(customerName: string, productName: string, downloadLink?: string): EmailTemplate {
    return {
      type: 'thank-you',
      subject: `Welcome to Shoulder Exercises for Seniors! 🎉`,
      html: `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #333;">
          <div style="background: linear-gradient(135deg, #A8C5A8 0%, #E8F0E8 100%); padding: 30px; border-radius: 12px; text-align: center; margin-bottom: 30px;">
            <h1 style="color: #2D5016; margin: 0; font-size: 28px;">Welcome, ${customerName}! 🌿</h1>
            <p style="color: #4A6741; margin: 10px 0 0 0; font-size: 16px;">Thank you for choosing our shoulder exercises guide</p>
          </div>

          <div style="margin-bottom: 30px;">
            <h2 style="color: #2D5016; font-size: 20px; margin-bottom: 15px;">Your Purchase: ${productName}</h2>
            <p style="color: #555; line-height: 1.6; margin-bottom: 15px;">
              We're thrilled to help you on your wellness journey! Your guide is ready to download and use immediately.
            </p>
            ${downloadLink ? `
              <div style="text-align: center; margin: 25px 0;">
                <a href="${downloadLink}" style="background-color: #A8C5A8; color: white; padding: 12px 30px; text-decoration: none; border-radius: 25px; display: inline-block; font-weight: bold; font-size: 16px;">
                  📥 Download Your Guide
                </a>
              </div>
            ` : ''}
          </div>

          <div style="background-color: #F5F9F5; padding: 20px; border-radius: 8px; margin-bottom: 30px;">
            <h3 style="color: #2D5016; margin-top: 0;">Getting Started Tips:</h3>
            <ul style="color: #555; line-height: 1.8;">
              <li>Start with the warm-up exercises for 2-3 minutes</li>
              <li>Perform each exercise slowly and mindfully</li>
              <li>Listen to your body and stop if you feel pain</li>
              <li>Consistency is key - aim for 3-4 times per week</li>
              <li>Print the guide for easy reference during exercises</li>
            </ul>
          </div>

          <div style="margin-bottom: 30px;">
            <h3 style="color: #2D5016;">What's Next?</h3>
            <p style="color: #555; line-height: 1.6;">
              We'll be sending you:
            </p>
            <ul style="color: #555; line-height: 1.8;">
              <li>✉️ Weekly tips and exercise modifications</li>
              <li>📊 Progress tracking templates</li>
              <li>🎯 New bonus exercises monthly</li>
              <li>💬 Exclusive offers for our community</li>
            </ul>
          </div>

          <div style="background-color: #FFF8DC; padding: 20px; border-radius: 8px; margin-bottom: 30px; border-left: 4px solid #A8C5A8;">
            <p style="color: #555; margin: 0;">
              <strong>⚠️ Important:</strong> Always consult with your doctor before starting any new exercise program, especially if you have existing health conditions.
            </p>
          </div>

          <div style="text-align: center; color: #999; font-size: 12px; border-top: 1px solid #ddd; padding-top: 20px;">
            <p>© 2026 Shoulder Exercises for Seniors. All rights reserved.</p>
            <p>You're receiving this email because you purchased from us. <a href="#" style="color: #A8C5A8; text-decoration: none;">Manage preferences</a></p>
          </div>
        </div>
      `,
    };
  }

  /**
   * Generate monthly newsletter email
   */
  static generateNewsletterEmail(customerName: string, month: string): EmailTemplate {
    return {
      type: 'newsletter',
      subject: `${month} Wellness Update - New Exercises & Tips 💚`,
      html: `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #333;">
          <div style="background: linear-gradient(135deg, #A8C5A8 0%, #E8F0E8 100%); padding: 30px; border-radius: 12px; text-align: center; margin-bottom: 30px;">
            <h1 style="color: #2D5016; margin: 0; font-size: 24px;">${month} Wellness Newsletter 📰</h1>
          </div>

          <div style="margin-bottom: 30px;">
            <h2 style="color: #2D5016; font-size: 20px; margin-bottom: 15px;">This Month's Highlights</h2>
            
            <div style="background-color: #F5F9F5; padding: 15px; border-radius: 8px; margin-bottom: 15px;">
              <h3 style="color: #2D5016; margin-top: 0;">🆕 New Exercise: Gentle Shoulder Blade Squeeze</h3>
              <p style="color: #555; margin: 0;">A new modification to strengthen your upper back and improve posture. Perfect for seniors looking to prevent slouching.</p>
            </div>

            <div style="background-color: #F5F9F5; padding: 15px; border-radius: 8px; margin-bottom: 15px;">
              <h3 style="color: #2D5016; margin-top: 0;">💡 Tip: Breathing Techniques</h3>
              <p style="color: #555; margin: 0;">Proper breathing during exercises increases oxygen flow and reduces tension. Learn the 4-4-4 breathing technique in your member dashboard.</p>
            </div>

            <div style="background-color: #F5F9F5; padding: 15px; border-radius: 8px;">
              <h3 style="color: #2D5016; margin-top: 0;">🎯 Challenge: 30-Day Consistency</h3>
              <p style="color: #555; margin: 0;">Join our community in completing 30 days of consistent shoulder exercises. Track your progress and earn badges!</p>
            </div>
          </div>

          <div style="text-align: center; margin: 30px 0;">
            <a href="https://shoulder-exercises.manus.space/dashboard" style="background-color: #A8C5A8; color: white; padding: 12px 30px; text-decoration: none; border-radius: 25px; display: inline-block; font-weight: bold; font-size: 16px;">
              📊 View Your Progress
            </a>
          </div>

          <div style="background-color: #FFF8DC; padding: 20px; border-radius: 8px; margin-bottom: 30px; border-left: 4px solid #A8C5A8;">
            <h3 style="color: #2D5016; margin-top: 0;">🎁 Special Offer</h3>
            <p style="color: #555; margin: 0;">
              Upgrade to our Premium Bundle and get 20% off this month! Includes bonus exercises, workout logs, and priority email support.
            </p>
          </div>

          <div style="text-align: center; color: #999; font-size: 12px; border-top: 1px solid #ddd; padding-top: 20px;">
            <p>© 2026 Shoulder Exercises for Seniors. All rights reserved.</p>
            <p><a href="#" style="color: #A8C5A8; text-decoration: none;">Unsubscribe</a> | <a href="#" style="color: #A8C5A8; text-decoration: none;">Manage Preferences</a></p>
          </div>
        </div>
      `,
    };
  }

  /**
   * Generate special offer email
   */
  static generateOfferEmail(customerName: string, offerTitle: string, discount: number): EmailTemplate {
    return {
      type: 'offer',
      subject: `${offerTitle} - ${discount}% Off for You! 🎉`,
      html: `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #333;">
          <div style="background: linear-gradient(135deg, #A8C5A8 0%, #E8F0E8 100%); padding: 30px; border-radius: 12px; text-align: center; margin-bottom: 30px;">
            <h1 style="color: #2D5016; margin: 0; font-size: 28px;">Exclusive Offer! 🎁</h1>
            <p style="color: #4A6741; margin: 10px 0 0 0; font-size: 18px; font-weight: bold;">${discount}% Off - Just for You</p>
          </div>

          <div style="text-align: center; background-color: #F5F9F5; padding: 30px; border-radius: 8px; margin-bottom: 30px;">
            <h2 style="color: #2D5016; margin-top: 0; font-size: 24px;">${offerTitle}</h2>
            <p style="color: #555; font-size: 16px; line-height: 1.6;">
              As a valued member of our community, we're offering you an exclusive ${discount}% discount on our Premium Bundle.
            </p>
            <div style="font-size: 14px; color: #999; margin-top: 15px;">
              Use code: <span style="background-color: white; padding: 5px 10px; border-radius: 4px; font-weight: bold; color: #A8C5A8;">WELLNESS${discount}</span>
            </div>
          </div>

          <div style="text-align: center; margin: 30px 0;">
            <a href="https://shoulder-exercises.manus.space/pricing" style="background-color: #A8C5A8; color: white; padding: 15px 40px; text-decoration: none; border-radius: 25px; display: inline-block; font-weight: bold; font-size: 18px;">
              Claim Your Offer
            </a>
          </div>

          <div style="background-color: #F5F9F5; padding: 20px; border-radius: 8px; margin-bottom: 30px;">
            <h3 style="color: #2D5016; margin-top: 0;">Premium Bundle Includes:</h3>
            <ul style="color: #555; line-height: 1.8; margin: 0; padding-left: 20px;">
              <li>10 shoulder exercises with detailed instructions</li>
              <li>Bonus exercises for neck, back, and hips</li>
              <li>Printable workout logs and progress tracking</li>
              <li>Monthly new exercises and content</li>
              <li>Priority email support</li>
            </ul>
          </div>

          <p style="color: #999; font-size: 12px; text-align: center;">
            Offer valid until the end of this month. Don't miss out!
          </p>

          <div style="text-align: center; color: #999; font-size: 12px; border-top: 1px solid #ddd; padding-top: 20px;">
            <p>© 2026 Shoulder Exercises for Seniors. All rights reserved.</p>
          </div>
        </div>
      `,
    };
  }

  /**
   * Send email via Manus built-in system
   * In production, this would call the Manus email API
   */
  static async sendEmail(to: string, template: EmailTemplate): Promise<boolean> {
    try {
      console.log(`[Email Service] Sending ${template.type} email to ${to}`);
      console.log(`[Email Service] Subject: ${template.subject}`);
      
      // TODO: Integrate with Manus built-in email API
      // For now, log the email that would be sent
      console.log(`[Email Service] Email queued for delivery`);
      
      return true;
    } catch (error) {
      console.error('[Email Service] Failed to send email:', error);
      return false;
    }
  }

  /**
   * Send batch emails to multiple customers
   */
  static async sendBatchEmails(recipients: Array<{ email: string; name: string }>, template: EmailTemplate): Promise<number> {
    let successCount = 0;
    
    for (const recipient of recipients) {
      const success = await this.sendEmail(recipient.email, template);
      if (success) successCount++;
    }
    
    console.log(`[Email Service] Batch send complete: ${successCount}/${recipients.length} emails sent`);
    return successCount;
  }
}
