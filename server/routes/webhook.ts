import { Router, Request, Response } from 'express';
import Stripe from 'stripe';
import express from 'express';

const router = Router();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '');

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || '';

/**
 * POST /api/stripe/webhook
 * Handle Stripe webhook events
 * 
 * IMPORTANT: This route must be registered BEFORE express.json()
 * to access the raw body for signature verification
 */
router.post(
  '/webhook',
  express.raw({ type: 'application/json' }),
  async (req: Request, res: Response) => {
    const sig = req.headers['stripe-signature'] as string;
    let event: Stripe.Event;

    try {
      event = stripe.webhooks.constructEvent(
        req.body,
        sig,
        webhookSecret
      );
    } catch (error) {
      console.error('Webhook signature verification failed:', error);
      return res.status(400).send(`Webhook Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }

    // Handle test events for webhook verification
    if (event.id.startsWith('evt_test_')) {
      console.log('[Webhook] Test event detected, returning verification response');
      return res.json({ verified: true });
    }

    try {
      // Handle different event types
      switch (event.type) {
        case 'checkout.session.completed': {
          const session = event.data.object as Stripe.Checkout.Session;
          console.log(`[Webhook] Checkout session completed: ${session.id}`);
          
          // Extract customer info from session
          const customerEmail = session.customer_email;
          const metadata = session.metadata;
          
          console.log(`[Webhook] Customer: ${customerEmail}, Product: ${metadata?.product_id}`);
          
          // TODO: Save order to database
          // TODO: Send thank you email
          break;
        }

        case 'payment_intent.succeeded': {
          const paymentIntent = event.data.object as Stripe.PaymentIntent;
          console.log(`[Webhook] Payment succeeded: ${paymentIntent.id}`);
          
          // TODO: Update order status to completed
          break;
        }

        case 'payment_intent.payment_failed': {
          const paymentIntent = event.data.object as Stripe.PaymentIntent;
          console.log(`[Webhook] Payment failed: ${paymentIntent.id}`);
          
          // TODO: Update order status to failed
          break;
        }

        case 'customer.subscription.created': {
          const subscription = event.data.object as Stripe.Subscription;
          console.log(`[Webhook] Subscription created: ${subscription.id}`);
          
          // TODO: Save subscription to database
          break;
        }

        case 'customer.subscription.updated': {
          const subscription = event.data.object as Stripe.Subscription;
          console.log(`[Webhook] Subscription updated: ${subscription.id}`);
          
          // TODO: Update subscription status in database
          break;
        }

        case 'customer.subscription.deleted': {
          const subscription = event.data.object as Stripe.Subscription;
          console.log(`[Webhook] Subscription canceled: ${subscription.id}`);
          
          // TODO: Update subscription status to canceled
          break;
        }

        case 'invoice.paid': {
          const invoice = event.data.object as Stripe.Invoice;
          console.log(`[Webhook] Invoice paid: ${invoice.id}`);
          
          // TODO: Update subscription status if needed
          break;
        }

        case 'invoice.payment_failed': {
          const invoice = event.data.object as Stripe.Invoice;
          console.log(`[Webhook] Invoice payment failed: ${invoice.id}`);
          
          // TODO: Notify customer of payment failure
          break;
        }

        default:
          console.log(`[Webhook] Unhandled event type: ${event.type}`);
      }

      // Acknowledge receipt of the event
      return res.json({ received: true });
    } catch (error) {
      console.error('Webhook processing error:', error);
      return res.status(500).json({
        error: error instanceof Error ? error.message : 'Webhook processing failed',
      });
    }
  }
);

export default router;
