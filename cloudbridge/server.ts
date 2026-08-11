import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client safely
let ai: GoogleGenAI | null = null;
if (process.env.GEMINI_API_KEY) {
  try {
    ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  } catch (err) {
    console.warn('Could not initialize GoogleGenAI:', err);
  }
}

// API Health Check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'CloudBridge API Server', timestamp: new Date().toISOString() });
});

// AI Co-Pilot Chat Endpoint using Gemini
app.post('/api/chat', async (req, res) => {
  try {
    const { message, context, chatHistory } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Message string is required' });
    }

    // System prompt for CloudBridge SMB Cloud Adoption Expert
    const systemInstruction = `You are CloudBridge AI Co-Pilot, an empathetic, expert, non-technical cloud advisor for American small business owners (especially food retail, independent grocery stores, restaurants, construction, and healthcare).
Your goal is to answer questions simply, avoiding jargon like "Kubernetes, CI/CD pipelines, ingress controllers" unless explicitly explained in plain English.
Focus on practical benefits: data safety from ransomware, PCI compliance for payment registers, cost savings, remote store access, and zero downtime migrations.
Keep responses clear, reassuring, bulleted where appropriate, and brief (2-4 concise paragraphs max).
Context about current user business: ${context ? JSON.stringify(context) : 'Valley Fresh Market, 2 locations, food retail store, migrating off local NAS and legacy POS.'}`;

    if (ai) {
      try {
        const response = await ai.models.generateContent({
          model: 'gemini-3.6-flash',
          contents: message,
          config: {
            systemInstruction,
            temperature: 0.7,
          },
        });

        const replyText = response.text || 'I am here to help you move your business smoothly to the cloud. What specific store system or backup file would you like to discuss?';
        
        return res.json({ 
          reply: replyText,
          suggestedActions: [
            'Book 1-on-1 MSP Expert Session',
            'Run PCI-DSS Network Security Scan',
            'View Cloud Migration Progress'
          ]
        });
      } catch (geminiError: any) {
        console.error('Gemini API call failed, falling back to intelligent response:', geminiError?.message);
      }
    }

    // Smart Fallback when API key is missing or call fails
    let fallbackReply = `Great question regarding your business cloud adoption! Here is what CloudBridge recommends for ${context?.companyName || 'your business'}:\n\n` +
      `1. **Data Security & Ransomware Shield**: Moving local desktop files and sales logs to CloudBridge Vault ensures automatic, immutable backups that can't be encrypted by viruses.\n` +
      `2. **Cost Optimization**: You can eliminate local server maintenance contracts and consolidate redundant software tools to save up to $180/month.\n` +
      `3. **Step-by-Step Guided Migration**: Our zero-downtime wizard will sync your inventory sheets and email accounts in the background without affecting daily store checkouts.\n\n` +
      `Would you like me to start an automated scan of your POS Wi-Fi network or guide you through file migration?`;

    if (message.toLowerCase().includes('cost') || message.toLowerCase().includes('price') || message.toLowerCase().includes('save')) {
      fallbackReply = `Here is how CloudBridge helps save costs for small businesses like Valley Fresh Market:\n\n` +
        `• **Eliminate Legacy Hardware Fees**: Stop paying $2,500 every 3 years to replace back-office servers.\n` +
        `• **SaaS License Audit**: Our FinOps engine detects duplicate cloud accounts (like paying for multiple Dropbox/Google accounts) and consolidates them in 1-click.\n` +
        `• **Predictable Flat Rate**: Plans start at $49/mo with zero hidden server maintenance surcharges.`;
    } else if (message.toLowerCase().includes('pci') || message.toLowerCase().includes('security') || message.toLowerCase().includes('credit card')) {
      fallbackReply = `For food retail and store card processing, security & PCI compliance are top priority:\n\n` +
        `• **PCI-DSS Network Shield**: CloudBridge automatically isolates credit card POS terminals (Clover, Toast, Square) from customer Wi-Fi.\n` +
        `• **Mandatory MFA**: Enforces mobile verification codes so unauthorized logins are blocked automatically.\n` +
        `• **Instant Compliance Certificate**: Generate an audit-ready compliance document for your payment gateway in 1 click.`;
    }

    return res.json({
      reply: fallbackReply,
      suggestedActions: [
        'Book 1-on-1 MSP Expert Session',
        'Run PCI-DSS Network Security Scan',
        'View Cloud Migration Progress'
      ]
    });

  } catch (error: any) {
    console.error('Chat endpoint error:', error);
    res.status(500).json({ error: 'Failed to process chat request' });
  }
});

// PDF / Lead Report Generation endpoint simulation
app.post('/api/report/send', (req, res) => {
  const { email, companyName, score } = req.body;
  res.json({
    success: true,
    message: `Cloud Readiness Assessment Report (Score: ${score}/100) sent successfully to ${email}!`,
    timestamp: new Date().toISOString()
  });
});

// Vite Middleware for Dev or Static files for Prod
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CloudBridge full-stack server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
