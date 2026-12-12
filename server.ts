import express from 'express';
import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';
import dotenv from 'dotenv';

dotenv.config();

const PORT = 3000;
const DATA_DIR = path.resolve(process.cwd(), 'data');
const INQUIRIES_FILE = path.resolve(DATA_DIR, 'inquiries.json');

interface InquiryPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface StoredInquiry extends InquiryPayload {
  id: string;
  receivedAt: string;
  deliveredVia: 'email' | 'inbox';
}

function escapePdfText(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/[^\x20-\x7E]/g, '-');
}

function buildCvPdfBuffer(): Buffer {
  const lines: Array<{ text: string; size: number; bold?: boolean; gapAfter?: number }> = [
    { text: 'ISTIAK AHMED ALIN', size: 20, bold: true, gapAfter: 6 },
    { text: 'Software Engineer  |  Frontend Developer  |  AI & ML  |  IEEE Researcher', size: 10.5, gapAfter: 4 },
    { text: 'Dhaka, Bangladesh  |  istiakahmedalin@gmail.com  |  github.com/IstiakAlin', size: 9, gapAfter: 3 },
    { text: 'LinkedIn: linkedin.com/in/istiak-ahmed-alin-041b19230  |  IEEE: ieeexplore.ieee.org/document/10940339', size: 8.5, gapAfter: 12 },

    { text: 'PROFILE', size: 11, bold: true, gapAfter: 5 },
    { text: 'Analytical and adaptable professional with hands-on experience developing Front-End web applications and', size: 9.5, gapAfter: 3 },
    { text: 'supporting research-led product development and strategic planning. Skilled in market and industry research,', size: 9.5, gapAfter: 3 },
    { text: 'analyzing data and emerging trends, and translating findings into practical recommendations.', size: 9.5, gapAfter: 10 },

    { text: 'EDUCATION', size: 11, bold: true, gapAfter: 5 },
    { text: 'B.Sc. in Computer Science & Engineering - BRAC University (Graduation: 2025)', size: 9.5, bold: true, gapAfter: 10 },

    { text: 'PUBLISHED RESEARCH (IEEE)', size: 11, bold: true, gapAfter: 5 },
    { text: 'Refining Crop Pest Recognition Performance through Dynamically Adaptable Activation Patterns', size: 9.5, bold: true, gapAfter: 3 },
    { text: 'of Kolmogorov Arnold Networks (VGG19-KAN on IP102)', size: 9.5, bold: true, gapAfter: 3 },
    { text: 'IEEE Xplore Document 10940339  |  github.com/IstiakAlin/Crop-Pest-Recognition-Using-Image-Processing', size: 8.5, gapAfter: 10 },

    { text: 'LIVE DEPLOYED WEBSITES', size: 11, bold: true, gapAfter: 5 },
    { text: '1. Bhumi-Satu (Digital Land Platform) - bhumi-satu-landbd.vercel.app', size: 9, gapAfter: 3 },
    { text: '2. South Korea E-7-1 Recruitment (Marwa Overseas) - e-7-1-koreabilingualpages.vercel.app', size: 9, gapAfter: 3 },
    { text: '3. Churi\'s Delight (Traditional Bangles Storefront) - churi-s-delight.vercel.app', size: 9, gapAfter: 3 },
    { text: '4. Planto (Botanical Storefront) - planto-ochre.vercel.app', size: 9, gapAfter: 3 },
    { text: '5. Xtreme Trade International (Real Estate Dhaka) - real-estate-xtreme-treader-internat.vercel.app', size: 9, gapAfter: 10 },

    { text: 'ADDITIONAL GITHUB & ENGINEERING PROJECTS', size: 11, bold: true, gapAfter: 5 },
    { text: '- Sentinel Satellite Pattern Recognition (CNN)  |  The Planthub (PHP & MySQL)  |  4-Bit ALU (Verilog HDL)', size: 9, gapAfter: 10 },

    { text: 'EXPERIENCE', size: 11, bold: true, gapAfter: 5 },
    { text: 'Software & Frontend Developer (2025 - 2026) - Production Web Platforms on Vercel & GitHub', size: 9, gapAfter: 3 },
    { text: 'Support Engineer - Technical Support, Systems Troubleshooting & Customer Assistance', size: 9, gapAfter: 3 },
    { text: 'Undergraduate Researcher - Deep Learning & Computer Vision (BRAC University, 2024 - 2025)', size: 9, gapAfter: 10 },

    { text: 'TECHNICAL STACK', size: 11, bold: true, gapAfter: 5 },
    { text: 'Languages: Python, TypeScript, JavaScript, PHP, C, Java   |   Frontend: React, Next.js, Vue.js, HTML5, CSS3', size: 9, gapAfter: 3 },
    { text: 'Backend & DB: Node.js, FastAPI, Django, Flask, Laravel, MySQL, MongoDB', size: 9, gapAfter: 3 },
    { text: 'AI & Tools: PyTorch, TensorFlow, Keras, NumPy, Pandas, OpenCV, Git, GitHub, Docker, Postman', size: 9, gapAfter: 4 },
  ];

  const streamOps: string[] = ['BT'];
  let currentY = 752;
  const leftMargin = 48;

  for (const line of lines) {
    const fontKey = line.bold ? '/F2' : '/F1';
    streamOps.push(`${fontKey} ${line.size} Tf`);
    streamOps.push(`1 0 0 1 ${leftMargin} ${currentY} Tm`);
    streamOps.push(`(${escapePdfText(line.text)}) Tj`);
    currentY -= line.size + (line.gapAfter ?? 4);
  }
  streamOps.push('ET');

  const contentStream = streamOps.join('\n');
  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${Buffer.byteLength(contentStream, 'utf8')} >>\nstream\n${contentStream}\nendstream\nendobj\n`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, 'utf8'));
    pdf += obj;
  }

  const xrefOffset = Buffer.byteLength(pdf, 'utf8');
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  return Buffer.from(pdf, 'utf8');
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function saveInquiry(inquiry: StoredInquiry): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const resolvedTarget = path.resolve(INQUIRIES_FILE);
  if (!resolvedTarget.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path');
  }

  let existing: StoredInquiry[] = [];
  try {
    const raw = await fs.readFile(resolvedTarget, 'utf8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      existing = parsed;
    }
  } catch {
    existing = [];
  }

  existing.push(inquiry);
  await fs.writeFile(resolvedTarget, JSON.stringify(existing, null, 2), 'utf8');
}

async function forwardEmailViaResend(payload: InquiryPayload): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const recipient = process.env.CONTACT_RECIPIENT_EMAIL?.trim() || 'istiakahmedalin@gmail.com';
  if (!apiKey) {
    return false;
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'Portfolio Contact <onboarding@resend.dev>',
      to: [recipient],
      reply_to: payload.email,
      subject: `[Portfolio Inquiry] ${payload.subject}`,
      text: `From: ${payload.name} <${payload.email}>\nSubject: ${payload.subject}\n\n${payload.message}`,
    }),
  });

  if (!response.ok) {
    throw new Error(`Email service returned status ${response.status}`);
  }
  return true;
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({ limit: '32kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.get('/api/cv', (_req, res) => {
    const pdfBuffer = buildCvPdfBuffer();
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename="Istiak_Ahmed_Alin_CV.pdf"');
    res.setHeader('Content-Length', String(pdfBuffer.length));
    res.send(pdfBuffer);
  });

  app.post('/api/contact', async (req, res) => {
    try {
      const body = req.body as Record<string, unknown> | undefined;
      const name = typeof body?.name === 'string' ? body.name.trim() : '';
      const email = typeof body?.email === 'string' ? body.email.trim() : '';
      const subject = typeof body?.subject === 'string' ? body.subject.trim() : '';
      const message = typeof body?.message === 'string' ? body.message.trim() : '';

      if (name.length < 2 || name.length > 120) {
        res.status(400).json({ ok: false, error: 'Please enter your full name (2-120 characters).' });
        return;
      }
      if (!isValidEmail(email) || email.length > 160) {
        res.status(400).json({ ok: false, error: 'Please provide a valid email address.' });
        return;
      }
      if (subject.length < 3 || subject.length > 180) {
        res.status(400).json({ ok: false, error: 'Please enter a subject (3-180 characters).' });
        return;
      }
      if (message.length < 10 || message.length > 4000) {
        res.status(400).json({ ok: false, error: 'Please enter a message (at least 10 characters).' });
        return;
      }

      const payload: InquiryPayload = { name, email, subject, message };
      let deliveredVia: 'email' | 'inbox' = 'inbox';

      if (process.env.RESEND_API_KEY?.trim()) {
        const sent = await forwardEmailViaResend(payload);
        if (sent) {
          deliveredVia = 'email';
        }
      }

      const record: StoredInquiry = {
        ...payload,
        id: crypto.randomUUID(),
        receivedAt: new Date().toISOString(),
        deliveredVia,
      };
      await saveInquiry(record);

      res.status(200).json({
        ok: true,
        id: record.id,
        deliveredVia,
        message:
          deliveredVia === 'email'
            ? 'Your message has been delivered via email and recorded.'
            : 'Your inquiry has been received and stored securely.',
      });
    } catch (error) {
      console.error('Contact submission error:', error);
      res.status(500).json({
        ok: false,
        error: 'Unable to process your inquiry right now. Please email istiakahmedalin@gmail.com directly.',
      });
    }
  });

  const isProduction = process.env.NODE_ENV === 'production';

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
