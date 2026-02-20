import { Router, Request, Response } from 'express';
import { EmailService } from '../services/emailService';

const router = Router();

/**
 * POST /api/emails/send-newsletter
 * Send newsletter to all customers
 */
router.post('/send-newsletter', async (req: Request, res: Response) => {
  try {
    const { month = new Date().toLocaleString('default', { month: 'long' }) } = req.body;

    // TODO: Fetch all customers from database
    const customers: Array<{ email: string; name: string }> = [
      // { email: 'customer@example.com', name: 'John Doe' }
    ];

    if (customers.length === 0) {
      return res.json({
        message: 'No customers to send newsletter to',
        sent: 0,
      });
    }

    const template = EmailService.generateNewsletterEmail('Customer', month);
    const sent = await EmailService.sendBatchEmails(customers, template);

    return res.json({
      message: 'Newsletter sent successfully',
      sent,
      total: customers.length,
    });
  } catch (error) {
    console.error('Newsletter send error:', error);
    return res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to send newsletter',
    });
  }
});

/**
 * POST /api/emails/send-offer
 * Send special offer email to customers
 */
router.post('/send-offer', async (req: Request, res: Response) => {
  try {
    const { offerTitle, discount = 20, targetAudience = 'all' } = req.body;

    if (!offerTitle) {
      return res.status(400).json({ error: 'offerTitle is required' });
    }

    // TODO: Fetch customers based on targetAudience
    const customers: Array<{ email: string; name: string }> = [
      // { email: 'customer@example.com', name: 'John Doe' }
    ];

    if (customers.length === 0) {
      return res.json({
        message: 'No customers to send offer to',
        sent: 0,
      });
    }

    const template = EmailService.generateOfferEmail('Customer', offerTitle, discount);
    const sent = await EmailService.sendBatchEmails(customers, template);

    return res.json({
      message: 'Offer email sent successfully',
      sent,
      total: customers.length,
      discount,
    });
  } catch (error) {
    console.error('Offer send error:', error);
    return res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to send offer',
    });
  }
});

/**
 * POST /api/emails/send-welcome
 * Send welcome email to new customer
 */
router.post('/send-welcome', async (req: Request, res: Response) => {
  try {
    const { email, name, productName, downloadLink } = req.body;

    if (!email || !name || !productName) {
      return res.status(400).json({
        error: 'email, name, and productName are required',
      });
    }

    const template = EmailService.generateWelcomeEmail(name, productName, downloadLink);
    const success = await EmailService.sendEmail(email, template);

    if (success) {
      return res.json({
        message: 'Welcome email sent successfully',
        email,
      });
    } else {
      return res.status(500).json({
        error: 'Failed to send welcome email',
      });
    }
  } catch (error) {
    console.error('Welcome email send error:', error);
    return res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to send welcome email',
    });
  }
});

/**
 * GET /api/emails/campaigns
 * Get all email campaigns
 */
router.get('/campaigns', async (req: Request, res: Response) => {
  try {
    // TODO: Fetch campaigns from database
    const campaigns: any[] = [];

    return res.json({
      campaigns,
      total: campaigns.length,
    });
  } catch (error) {
    console.error('Campaigns fetch error:', error);
    return res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to fetch campaigns',
    });
  }
});

export default router;
