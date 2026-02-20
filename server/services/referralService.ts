/**
 * Referral Program Service
 * Manages referral codes, tracking, and rewards
 */

export interface ReferralCode {
  code: string;
  referrerId: string;
  referrerName: string;
  referrerEmail: string;
  discountPercentage: number;
  createdAt: Date;
  expiresAt?: Date;
  usageCount: number;
  maxUses?: number;
  isActive: boolean;
}

export interface ReferralReward {
  referrerId: string;
  referredEmail: string;
  referredName: string;
  rewardAmount: number;
  rewardType: 'discount' | 'credit' | 'cash';
  status: 'pending' | 'completed' | 'paid';
  createdAt: Date;
  completedAt?: Date;
}

export class ReferralService {
  /**
   * Generate unique referral code for a customer
   */
  static generateReferralCode(customerId: string, customerName: string, customerEmail: string): ReferralCode {
    // Generate unique code: FIRST3LETTERS + RANDOM6CHARS
    const prefix = customerName.substring(0, 3).toUpperCase();
    const random = Math.random().toString(36).substring(2, 8).toUpperCase();
    const code = `${prefix}${random}`;

    return {
      code,
      referrerId: customerId,
      referrerName: customerName,
      referrerEmail: customerEmail,
      discountPercentage: 20, // 20% discount for referred customers
      createdAt: new Date(),
      usageCount: 0,
      isActive: true,
    };
  }

  /**
   * Validate referral code
   */
  static validateReferralCode(code: ReferralCode): { valid: boolean; reason?: string } {
    if (!code.isActive) {
      return { valid: false, reason: 'Referral code is no longer active' };
    }

    if (code.expiresAt && new Date() > code.expiresAt) {
      return { valid: false, reason: 'Referral code has expired' };
    }

    if (code.maxUses && code.usageCount >= code.maxUses) {
      return { valid: false, reason: 'Referral code has reached maximum uses' };
    }

    return { valid: true };
  }

  /**
   * Apply referral code to purchase
   */
  static applyReferralCode(
    originalPrice: number,
    discountPercentage: number
  ): { discountAmount: number; finalPrice: number } {
    const discountAmount = (originalPrice * discountPercentage) / 100;
    const finalPrice = originalPrice - discountAmount;

    return {
      discountAmount: Math.round(discountAmount * 100) / 100,
      finalPrice: Math.round(finalPrice * 100) / 100,
    };
  }

  /**
   * Record successful referral
   */
  static recordReferral(
    referrerId: string,
    referredEmail: string,
    referredName: string,
    purchaseAmount: number
  ): ReferralReward {
    // Calculate reward: 20% of purchase amount
    const rewardAmount = (purchaseAmount * 0.2);

    return {
      referrerId,
      referredEmail,
      referredName,
      rewardAmount: Math.round(rewardAmount * 100) / 100,
      rewardType: 'credit',
      status: 'pending',
      createdAt: new Date(),
    };
  }

  /**
   * Get referral stats for a customer
   */
  static async getReferralStats(referrerId: string): Promise<{
    totalReferrals: number;
    successfulReferrals: number;
    totalRewards: number;
    pendingRewards: number;
    paidRewards: number;
  }> {
    // TODO: Query database for referral stats
    return {
      totalReferrals: 0,
      successfulReferrals: 0,
      totalRewards: 0,
      pendingRewards: 0,
      paidRewards: 0,
    };
  }

  /**
   * Generate referral invitation email template
   */
  static generateReferralInviteEmail(
    referrerName: string,
    referralCode: string,
    discountPercentage: number
  ): { subject: string; html: string } {
    return {
      subject: `${referrerName} invited you to Shoulder Exercises for Seniors - ${discountPercentage}% OFF! 🎁`,
      html: `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #333;">
          <div style="background: linear-gradient(135deg, #A8C5A8 0%, #E8F0E8 100%); padding: 30px; border-radius: 12px; text-align: center; margin-bottom: 30px;">
            <h1 style="color: #2D5016; margin: 0; font-size: 28px;">You're Invited! 🎉</h1>
            <p style="color: #4A6741; margin: 10px 0 0 0; font-size: 18px;">${referrerName} thinks you'll love our shoulder exercises guide</p>
          </div>

          <div style="margin-bottom: 30px;">
            <p style="color: #555; line-height: 1.6; font-size: 16px;">
              Hi there! ${referrerName} has invited you to join our community of seniors improving their shoulder health with safe, effective exercises.
            </p>
          </div>

          <div style="background-color: #F5F9F5; padding: 30px; border-radius: 12px; text-align: center; margin-bottom: 30px; border: 2px solid #A8C5A8;">
            <p style="color: #2D5016; margin: 0 0 10px 0; font-size: 14px; text-transform: uppercase; letter-spacing: 1px;">Your Exclusive Discount Code</p>
            <p style="color: #A8C5A8; margin: 0; font-size: 36px; font-weight: bold; font-family: 'Courier New', monospace;">${referralCode}</p>
            <p style="color: #555; margin: 15px 0 0 0; font-size: 14px;">Get ${discountPercentage}% off your first purchase!</p>
          </div>

          <div style="background-color: #FFF8DC; padding: 20px; border-radius: 8px; margin-bottom: 30px;">
            <h3 style="color: #2D5016; margin-top: 0;">What You'll Get:</h3>
            <ul style="color: #555; line-height: 1.8; margin: 0; padding-left: 20px;">
              <li>10 illustrated shoulder exercises</li>
              <li>Step-by-step instructions for seniors</li>
              <li>Safety precautions and modifications</li>
              <li>Printable guides and workout logs</li>
              <li>Lifetime access to all materials</li>
            </ul>
          </div>

          <div style="text-align: center; margin: 30px 0;">
            <a href="https://shoulder-exercises.manus.space/pricing?ref=${referralCode}" style="background-color: #A8C5A8; color: white; padding: 15px 40px; text-decoration: none; border-radius: 25px; display: inline-block; font-weight: bold; font-size: 18px;">
              Claim Your ${discountPercentage}% Discount
            </a>
          </div>

          <p style="color: #999; font-size: 12px; text-align: center;">
            This offer is valid for 30 days. Don't miss out on improving your shoulder health!
          </p>

          <div style="text-align: center; color: #999; font-size: 12px; border-top: 1px solid #ddd; padding-top: 20px; margin-top: 30px;">
            <p>© 2026 Shoulder Exercises for Seniors. All rights reserved.</p>
          </div>
        </div>
      `,
    };
  }

  /**
   * Generate referral rewards email
   */
  static generateRewardsEmail(
    referrerName: string,
    totalRewards: number,
    recentReferrals: number
  ): { subject: string; html: string } {
    return {
      subject: `You've earned $${totalRewards}! Your referral rewards 🎁`,
      html: `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #333;">
          <div style="background: linear-gradient(135deg, #A8C5A8 0%, #E8F0E8 100%); padding: 30px; border-radius: 12px; text-align: center; margin-bottom: 30px;">
            <h1 style="color: #2D5016; margin: 0; font-size: 28px;">Great News, ${referrerName}! 🎉</h1>
            <p style="color: #4A6741; margin: 10px 0 0 0; font-size: 18px;">Your referral rewards are ready</p>
          </div>

          <div style="background-color: #F5F9F5; padding: 30px; border-radius: 12px; text-align: center; margin-bottom: 30px; border: 2px solid #A8C5A8;">
            <p style="color: #2D5016; margin: 0 0 10px 0; font-size: 14px; text-transform: uppercase; letter-spacing: 1px;">Total Rewards Earned</p>
            <p style="color: #A8C5A8; margin: 0; font-size: 48px; font-weight: bold;">$${totalRewards}</p>
            <p style="color: #555; margin: 15px 0 0 0; font-size: 14px;">From ${recentReferrals} successful referrals</p>
          </div>

          <div style="margin-bottom: 30px;">
            <h3 style="color: #2D5016;">How to Use Your Rewards:</h3>
            <ul style="color: #555; line-height: 1.8;">
              <li>✓ Apply credits to your next purchase</li>
              <li>✓ Upgrade to a premium plan</li>
              <li>✓ Request a payout to your account</li>
            </ul>
          </div>

          <div style="text-align: center; margin: 30px 0;">
            <a href="https://shoulder-exercises.manus.space/dashboard" style="background-color: #A8C5A8; color: white; padding: 15px 40px; text-decoration: none; border-radius: 25px; display: inline-block; font-weight: bold; font-size: 18px;">
              View Your Rewards
            </a>
          </div>

          <div style="text-align: center; color: #999; font-size: 12px; border-top: 1px solid #ddd; padding-top: 20px; margin-top: 30px;">
            <p>© 2026 Shoulder Exercises for Seniors. All rights reserved.</p>
          </div>
        </div>
      `,
    };
  }
}
