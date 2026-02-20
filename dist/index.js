// server/index.ts
import express2 from "express";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";

// server/routes/checkout.ts
import { Router } from "express";
import Stripe from "stripe";

// server/products.ts
var products = [
  // One-Time Purchase: Basic Guide
  {
    id: "basic-onetime",
    name: "Shoulder Exercises Guide",
    description: "Complete PDF guide with 10 illustrated shoulder exercises for seniors",
    category: "basic",
    type: "one-time",
    price: 4.99,
    currency: "usd",
    features: [
      "10 illustrated shoulder exercises",
      "Step-by-step instructions",
      "Safety precautions guide",
      "PDF download",
      "Print-ready format"
    ],
    targetAudience: "Individual seniors and budget-conscious users"
  },
  // Monthly Subscription: Basic Guide
  {
    id: "basic-monthly",
    name: "Shoulder Exercises Guide - Monthly",
    description: "Monthly subscription to the complete shoulder exercises guide with updates",
    category: "basic",
    type: "subscription",
    price: 2.99,
    currency: "usd",
    features: [
      "10 illustrated shoulder exercises",
      "Step-by-step instructions",
      "Safety precautions guide",
      "PDF download",
      "Print-ready format",
      "Monthly updates and tips"
    ],
    targetAudience: "Individual seniors seeking ongoing support"
  },
  // One-Time Purchase: Professional Guide
  {
    id: "professional-onetime",
    name: "Professional Edition - Shoulder Exercises",
    description: "Professional edition with institutional use rights for clinics and healthcare providers",
    category: "professional",
    type: "one-time",
    price: 14.99,
    currency: "usd",
    features: [
      "10 illustrated shoulder exercises",
      "Step-by-step instructions",
      "Safety precautions guide",
      "Professional-grade PDF",
      "Institutional use rights",
      "Bulk printing license",
      "Healthcare provider resources"
    ],
    targetAudience: "Physical therapy clinics, healthcare providers, and institutions"
  },
  // Monthly Subscription: Professional Guide
  {
    id: "professional-monthly",
    name: "Professional Edition - Monthly",
    description: "Monthly professional subscription with updates and institutional resources",
    category: "professional",
    type: "subscription",
    price: 7.99,
    currency: "usd",
    features: [
      "10 illustrated shoulder exercises",
      "Step-by-step instructions",
      "Safety precautions guide",
      "Professional-grade PDF",
      "Institutional use rights",
      "Bulk printing license",
      "Healthcare provider resources",
      "Monthly updates and new content"
    ],
    targetAudience: "Professional institutions with ongoing needs"
  },
  // One-Time Purchase: Premium Bundle
  {
    id: "bundle-onetime",
    name: "Premium Bundle - Complete Wellness Package",
    description: "Complete package with main guide, bonus exercises, workout logs, and email support",
    category: "bundle",
    type: "one-time",
    price: 19.99,
    currency: "usd",
    features: [
      "10 illustrated shoulder exercises",
      "Bonus exercises (neck, back, hip)",
      "Printable workout logs",
      "Progress tracking templates",
      "Step-by-step instructions",
      "Safety precautions guide",
      "Email support and tips",
      "PDF and printable formats",
      "Lifetime access"
    ],
    targetAudience: "Seniors seeking a comprehensive wellness program"
  },
  // Monthly Subscription: Premium Bundle
  {
    id: "bundle-monthly",
    name: "Premium Bundle - Monthly",
    description: "Monthly premium subscription with all guides, bonus content, and ongoing support",
    category: "bundle",
    type: "subscription",
    price: 9.99,
    currency: "usd",
    features: [
      "10 illustrated shoulder exercises",
      "Bonus exercises (neck, back, hip)",
      "Printable workout logs",
      "Progress tracking templates",
      "Step-by-step instructions",
      "Safety precautions guide",
      "Email support and tips",
      "PDF and printable formats",
      "Monthly new exercises and content",
      "Priority email support"
    ],
    targetAudience: "Seniors seeking comprehensive ongoing wellness support"
  }
];

// server/routes/checkout.ts
var router = Router();
var stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "");
router.post("/checkout", async (req, res) => {
  try {
    const { productId, email, name } = req.body;
    if (!productId || !email || !name) {
      return res.status(400).json({
        error: "Missing required fields: productId, email, name"
      });
    }
    const product = products.find((p) => p.id === productId);
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }
    const isSubscription = product.type === "subscription";
    const lineItems = [];
    if (isSubscription) {
      lineItems.push({
        price_data: {
          currency: product.currency,
          product_data: {
            name: product.name,
            description: product.description
          },
          unit_amount: Math.round(product.price * 100),
          // Convert to cents
          recurring: {
            interval: "month",
            interval_count: 1
          }
        },
        quantity: 1
      });
    } else {
      lineItems.push({
        price_data: {
          currency: product.currency,
          product_data: {
            name: product.name,
            description: product.description
          },
          unit_amount: Math.round(product.price * 100)
          // Convert to cents
        },
        quantity: 1
      });
    }
    const session = await stripe.checkout.sessions.create({
      mode: isSubscription ? "subscription" : "payment",
      payment_method_types: ["card"],
      line_items: lineItems,
      customer_email: email,
      client_reference_id: `${productId}-${Date.now()}`,
      metadata: {
        product_id: productId,
        product_name: product.name,
        customer_email: email,
        customer_name: name,
        product_type: product.type
      },
      success_url: `${req.headers.origin}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${req.headers.origin}/pricing`,
      allow_promotion_codes: true
    });
    return res.json({
      checkoutUrl: session.url,
      sessionId: session.id
    });
  } catch (error) {
    console.error("Checkout error:", error);
    return res.status(500).json({
      error: error instanceof Error ? error.message : "Checkout failed"
    });
  }
});
router.get("/session/:sessionId", async (req, res) => {
  try {
    const { sessionId } = req.params;
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    return res.json({
      id: session.id,
      status: session.payment_status,
      customer_email: session.customer_email,
      amount_total: session.amount_total,
      currency: session.currency,
      metadata: session.metadata
    });
  } catch (error) {
    console.error("Session retrieval error:", error);
    return res.status(500).json({
      error: error instanceof Error ? error.message : "Failed to retrieve session"
    });
  }
});
var checkout_default = router;

// server/routes/webhook.ts
import { Router as Router2 } from "express";
import Stripe2 from "stripe";
import express from "express";
var router2 = Router2();
var stripe2 = new Stripe2(process.env.STRIPE_SECRET_KEY || "");
var webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || "";
router2.post(
  "/webhook",
  express.raw({ type: "application/json" }),
  async (req, res) => {
    const sig = req.headers["stripe-signature"];
    let event;
    try {
      event = stripe2.webhooks.constructEvent(
        req.body,
        sig,
        webhookSecret
      );
    } catch (error) {
      console.error("Webhook signature verification failed:", error);
      return res.status(400).send(`Webhook Error: ${error instanceof Error ? error.message : "Unknown error"}`);
    }
    if (event.id.startsWith("evt_test_")) {
      console.log("[Webhook] Test event detected, returning verification response");
      return res.json({ verified: true });
    }
    try {
      switch (event.type) {
        case "checkout.session.completed": {
          const session = event.data.object;
          console.log(`[Webhook] Checkout session completed: ${session.id}`);
          const customerEmail = session.customer_email;
          const metadata = session.metadata;
          console.log(`[Webhook] Customer: ${customerEmail}, Product: ${metadata?.product_id}`);
          break;
        }
        case "payment_intent.succeeded": {
          const paymentIntent = event.data.object;
          console.log(`[Webhook] Payment succeeded: ${paymentIntent.id}`);
          break;
        }
        case "payment_intent.payment_failed": {
          const paymentIntent = event.data.object;
          console.log(`[Webhook] Payment failed: ${paymentIntent.id}`);
          break;
        }
        case "customer.subscription.created": {
          const subscription = event.data.object;
          console.log(`[Webhook] Subscription created: ${subscription.id}`);
          break;
        }
        case "customer.subscription.updated": {
          const subscription = event.data.object;
          console.log(`[Webhook] Subscription updated: ${subscription.id}`);
          break;
        }
        case "customer.subscription.deleted": {
          const subscription = event.data.object;
          console.log(`[Webhook] Subscription canceled: ${subscription.id}`);
          break;
        }
        case "invoice.paid": {
          const invoice = event.data.object;
          console.log(`[Webhook] Invoice paid: ${invoice.id}`);
          break;
        }
        case "invoice.payment_failed": {
          const invoice = event.data.object;
          console.log(`[Webhook] Invoice payment failed: ${invoice.id}`);
          break;
        }
        default:
          console.log(`[Webhook] Unhandled event type: ${event.type}`);
      }
      return res.json({ received: true });
    } catch (error) {
      console.error("Webhook processing error:", error);
      return res.status(500).json({
        error: error instanceof Error ? error.message : "Webhook processing failed"
      });
    }
  }
);
var webhook_default = router2;

// server/routes/emails.ts
import { Router as Router3 } from "express";

// server/services/emailService.ts
var EmailService = class {
  /**
   * Generate welcome/thank-you email for new customers
   */
  static generateWelcomeEmail(customerName, productName, downloadLink) {
    return {
      type: "thank-you",
      subject: `Welcome to Shoulder Exercises for Seniors! \u{1F389}`,
      html: `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #333;">
          <div style="background: linear-gradient(135deg, #A8C5A8 0%, #E8F0E8 100%); padding: 30px; border-radius: 12px; text-align: center; margin-bottom: 30px;">
            <h1 style="color: #2D5016; margin: 0; font-size: 28px;">Welcome, ${customerName}! \u{1F33F}</h1>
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
                  \u{1F4E5} Download Your Guide
                </a>
              </div>
            ` : ""}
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
              <li>\u2709\uFE0F Weekly tips and exercise modifications</li>
              <li>\u{1F4CA} Progress tracking templates</li>
              <li>\u{1F3AF} New bonus exercises monthly</li>
              <li>\u{1F4AC} Exclusive offers for our community</li>
            </ul>
          </div>

          <div style="background-color: #FFF8DC; padding: 20px; border-radius: 8px; margin-bottom: 30px; border-left: 4px solid #A8C5A8;">
            <p style="color: #555; margin: 0;">
              <strong>\u26A0\uFE0F Important:</strong> Always consult with your doctor before starting any new exercise program, especially if you have existing health conditions.
            </p>
          </div>

          <div style="text-align: center; color: #999; font-size: 12px; border-top: 1px solid #ddd; padding-top: 20px;">
            <p>\xA9 2026 Shoulder Exercises for Seniors. All rights reserved.</p>
            <p>You're receiving this email because you purchased from us. <a href="#" style="color: #A8C5A8; text-decoration: none;">Manage preferences</a></p>
          </div>
        </div>
      `
    };
  }
  /**
   * Generate monthly newsletter email
   */
  static generateNewsletterEmail(customerName, month) {
    return {
      type: "newsletter",
      subject: `${month} Wellness Update - New Exercises & Tips \u{1F49A}`,
      html: `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #333;">
          <div style="background: linear-gradient(135deg, #A8C5A8 0%, #E8F0E8 100%); padding: 30px; border-radius: 12px; text-align: center; margin-bottom: 30px;">
            <h1 style="color: #2D5016; margin: 0; font-size: 24px;">${month} Wellness Newsletter \u{1F4F0}</h1>
          </div>

          <div style="margin-bottom: 30px;">
            <h2 style="color: #2D5016; font-size: 20px; margin-bottom: 15px;">This Month's Highlights</h2>
            
            <div style="background-color: #F5F9F5; padding: 15px; border-radius: 8px; margin-bottom: 15px;">
              <h3 style="color: #2D5016; margin-top: 0;">\u{1F195} New Exercise: Gentle Shoulder Blade Squeeze</h3>
              <p style="color: #555; margin: 0;">A new modification to strengthen your upper back and improve posture. Perfect for seniors looking to prevent slouching.</p>
            </div>

            <div style="background-color: #F5F9F5; padding: 15px; border-radius: 8px; margin-bottom: 15px;">
              <h3 style="color: #2D5016; margin-top: 0;">\u{1F4A1} Tip: Breathing Techniques</h3>
              <p style="color: #555; margin: 0;">Proper breathing during exercises increases oxygen flow and reduces tension. Learn the 4-4-4 breathing technique in your member dashboard.</p>
            </div>

            <div style="background-color: #F5F9F5; padding: 15px; border-radius: 8px;">
              <h3 style="color: #2D5016; margin-top: 0;">\u{1F3AF} Challenge: 30-Day Consistency</h3>
              <p style="color: #555; margin: 0;">Join our community in completing 30 days of consistent shoulder exercises. Track your progress and earn badges!</p>
            </div>
          </div>

          <div style="text-align: center; margin: 30px 0;">
            <a href="https://shoulder-exercises.manus.space/dashboard" style="background-color: #A8C5A8; color: white; padding: 12px 30px; text-decoration: none; border-radius: 25px; display: inline-block; font-weight: bold; font-size: 16px;">
              \u{1F4CA} View Your Progress
            </a>
          </div>

          <div style="background-color: #FFF8DC; padding: 20px; border-radius: 8px; margin-bottom: 30px; border-left: 4px solid #A8C5A8;">
            <h3 style="color: #2D5016; margin-top: 0;">\u{1F381} Special Offer</h3>
            <p style="color: #555; margin: 0;">
              Upgrade to our Premium Bundle and get 20% off this month! Includes bonus exercises, workout logs, and priority email support.
            </p>
          </div>

          <div style="text-align: center; color: #999; font-size: 12px; border-top: 1px solid #ddd; padding-top: 20px;">
            <p>\xA9 2026 Shoulder Exercises for Seniors. All rights reserved.</p>
            <p><a href="#" style="color: #A8C5A8; text-decoration: none;">Unsubscribe</a> | <a href="#" style="color: #A8C5A8; text-decoration: none;">Manage Preferences</a></p>
          </div>
        </div>
      `
    };
  }
  /**
   * Generate special offer email
   */
  static generateOfferEmail(customerName, offerTitle, discount) {
    return {
      type: "offer",
      subject: `${offerTitle} - ${discount}% Off for You! \u{1F389}`,
      html: `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #333;">
          <div style="background: linear-gradient(135deg, #A8C5A8 0%, #E8F0E8 100%); padding: 30px; border-radius: 12px; text-align: center; margin-bottom: 30px;">
            <h1 style="color: #2D5016; margin: 0; font-size: 28px;">Exclusive Offer! \u{1F381}</h1>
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
            <p>\xA9 2026 Shoulder Exercises for Seniors. All rights reserved.</p>
          </div>
        </div>
      `
    };
  }
  /**
   * Send email via Manus built-in system
   * In production, this would call the Manus email API
   */
  static async sendEmail(to, template) {
    try {
      console.log(`[Email Service] Sending ${template.type} email to ${to}`);
      console.log(`[Email Service] Subject: ${template.subject}`);
      console.log(`[Email Service] Email queued for delivery`);
      return true;
    } catch (error) {
      console.error("[Email Service] Failed to send email:", error);
      return false;
    }
  }
  /**
   * Send batch emails to multiple customers
   */
  static async sendBatchEmails(recipients, template) {
    let successCount = 0;
    for (const recipient of recipients) {
      const success = await this.sendEmail(recipient.email, template);
      if (success) successCount++;
    }
    console.log(`[Email Service] Batch send complete: ${successCount}/${recipients.length} emails sent`);
    return successCount;
  }
};

// server/routes/emails.ts
var router3 = Router3();
router3.post("/send-newsletter", async (req, res) => {
  try {
    const { month = (/* @__PURE__ */ new Date()).toLocaleString("default", { month: "long" }) } = req.body;
    const customers = [
      // { email: 'customer@example.com', name: 'John Doe' }
    ];
    if (customers.length === 0) {
      return res.json({
        message: "No customers to send newsletter to",
        sent: 0
      });
    }
    const template = EmailService.generateNewsletterEmail("Customer", month);
    const sent = await EmailService.sendBatchEmails(customers, template);
    return res.json({
      message: "Newsletter sent successfully",
      sent,
      total: customers.length
    });
  } catch (error) {
    console.error("Newsletter send error:", error);
    return res.status(500).json({
      error: error instanceof Error ? error.message : "Failed to send newsletter"
    });
  }
});
router3.post("/send-offer", async (req, res) => {
  try {
    const { offerTitle, discount = 20, targetAudience = "all" } = req.body;
    if (!offerTitle) {
      return res.status(400).json({ error: "offerTitle is required" });
    }
    const customers = [
      // { email: 'customer@example.com', name: 'John Doe' }
    ];
    if (customers.length === 0) {
      return res.json({
        message: "No customers to send offer to",
        sent: 0
      });
    }
    const template = EmailService.generateOfferEmail("Customer", offerTitle, discount);
    const sent = await EmailService.sendBatchEmails(customers, template);
    return res.json({
      message: "Offer email sent successfully",
      sent,
      total: customers.length,
      discount
    });
  } catch (error) {
    console.error("Offer send error:", error);
    return res.status(500).json({
      error: error instanceof Error ? error.message : "Failed to send offer"
    });
  }
});
router3.post("/send-welcome", async (req, res) => {
  try {
    const { email, name, productName, downloadLink } = req.body;
    if (!email || !name || !productName) {
      return res.status(400).json({
        error: "email, name, and productName are required"
      });
    }
    const template = EmailService.generateWelcomeEmail(name, productName, downloadLink);
    const success = await EmailService.sendEmail(email, template);
    if (success) {
      return res.json({
        message: "Welcome email sent successfully",
        email
      });
    } else {
      return res.status(500).json({
        error: "Failed to send welcome email"
      });
    }
  } catch (error) {
    console.error("Welcome email send error:", error);
    return res.status(500).json({
      error: error instanceof Error ? error.message : "Failed to send welcome email"
    });
  }
});
router3.get("/campaigns", async (req, res) => {
  try {
    const campaigns = [];
    return res.json({
      campaigns,
      total: campaigns.length
    });
  } catch (error) {
    console.error("Campaigns fetch error:", error);
    return res.status(500).json({
      error: error instanceof Error ? error.message : "Failed to fetch campaigns"
    });
  }
});
var emails_default = router3;

// server/index.ts
var __filename = fileURLToPath(import.meta.url);
var __dirname = path.dirname(__filename);
async function startServer() {
  const app = express2();
  const server = createServer(app);
  app.use("/api/stripe", webhook_default);
  app.use(express2.json());
  app.use("/api", checkout_default);
  app.use("/api", emails_default);
  const staticPath = process.env.NODE_ENV === "production" ? path.resolve(__dirname, "public") : path.resolve(__dirname, "..", "dist", "public");
  app.use(express2.static(staticPath));
  app.get("*", (_req, res) => {
    res.sendFile(path.join(staticPath, "index.html"));
  });
  const port = process.env.PORT || 3e3;
  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}
startServer().catch(console.error);
