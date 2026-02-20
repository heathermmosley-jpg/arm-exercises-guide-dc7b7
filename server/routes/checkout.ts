import { Router, Request, Response } from 'express';
import Stripe from 'stripe';
import { products } from '../products';

const router = Router();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '');

interface CheckoutRequest {
  productId: string;
  email: string;
  name: string;
}

/**
 * POST /api/checkout
 * Create a Stripe Checkout Session for a product
 */
router.post('/checkout', async (req: Request, res: Response) => {
  try {
    const { productId, email, name } = req.body as CheckoutRequest;

    // Validate input
    if (!productId || !email || !name) {
      return res.status(400).json({
        error: 'Missing required fields: productId, email, name',
      });
    }

    // Find product
    const product = products.find((p) => p.id === productId);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Determine if one-time or subscription
    const isSubscription = product.type === 'subscription';

    // Build line items
    const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = [];

    if (isSubscription) {
      // For subscriptions, we need to create a price in Stripe first
      // For now, we'll use a simple approach with a fixed price
      lineItems.push({
        price_data: {
          currency: product.currency,
          product_data: {
            name: product.name,
            description: product.description,
          },
          unit_amount: Math.round(product.price * 100), // Convert to cents
          recurring: {
            interval: 'month',
            interval_count: 1,
          },
        },
        quantity: 1,
      });
    } else {
      // For one-time purchases
      lineItems.push({
        price_data: {
          currency: product.currency,
          product_data: {
            name: product.name,
            description: product.description,
          },
          unit_amount: Math.round(product.price * 100), // Convert to cents
        },
        quantity: 1,
      });
    }

    // Create checkout session
    const session = await stripe.checkout.sessions.create({
      mode: isSubscription ? 'subscription' : 'payment',
      payment_method_types: ['card'],
      line_items: lineItems,
      customer_email: email,
      client_reference_id: `${productId}-${Date.now()}`,
      metadata: {
        product_id: productId,
        product_name: product.name,
        customer_email: email,
        customer_name: name,
        product_type: product.type,
      },
      success_url: `${req.headers.origin}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${req.headers.origin}/pricing`,
      allow_promotion_codes: true,
    });

    return res.json({
      checkoutUrl: session.url,
      sessionId: session.id,
    });
  } catch (error) {
    console.error('Checkout error:', error);
    return res.status(500).json({
      error: error instanceof Error ? error.message : 'Checkout failed',
    });
  }
});

/**
 * GET /api/checkout/session/:sessionId
 * Retrieve checkout session details
 */
router.get('/session/:sessionId', async (req: Request, res: Response) => {
  try {
    const { sessionId } = req.params;

    const session = await stripe.checkout.sessions.retrieve(sessionId);

    return res.json({
      id: session.id,
      status: session.payment_status,
      customer_email: session.customer_email,
      amount_total: session.amount_total,
      currency: session.currency,
      metadata: session.metadata,
    });
  } catch (error) {
    console.error('Session retrieval error:', error);
    return res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to retrieve session',
    });
  }
});

export default router;
