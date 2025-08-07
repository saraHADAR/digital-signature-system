const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs-extra');
const { v4: uuidv4 } = require('uuid');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, 'uploads');
fs.ensureDirSync(uploadsDir);

// Multer configuration for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueId = uuidv4();
    const extension = path.extname(file.originalname);
    cb(null, `${uniqueId}${extension}`);
  }
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = [
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/msword',
      'application/pdf'
    ];
    
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only Word documents and PDF files are allowed!'), false);
    }
  }
});

// Email transporter setup
const createTransporter = () => {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });
};

// Store for document sessions
const documentSessions = new Map();

// Routes

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Server is running',
    emailConfigured: !!(process.env.EMAIL_USER && process.env.EMAIL_PASS && process.env.EMAIL_TO)
  });
});

// Email configuration test
app.get('/api/test-email', async (req, res) => {
  try {
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS || !process.env.EMAIL_TO) {
      return res.status(400).json({ 
        error: 'Email not configured',
        missing: {
          EMAIL_USER: !process.env.EMAIL_USER,
          EMAIL_PASS: !process.env.EMAIL_PASS,
          EMAIL_TO: !process.env.EMAIL_TO
        }
      });
    }

    const transporter = createTransporter();
    await transporter.verify();
    
    res.json({ 
      status: 'OK', 
      message: 'Email configuration is valid',
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_TO
    });
  } catch (error) {
    res.status(500).json({ 
      error: 'Email configuration invalid',
      details: error.message 
    });
  }
});

// Upload document
app.post('/api/upload', upload.single('document'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const sessionId = uuidv4();
    const documentInfo = {
      sessionId,
      originalName: req.file.originalname,
      filename: req.file.filename,
      path: req.file.path,
      mimetype: req.file.mimetype,
      size: req.file.size,
      uploadedAt: new Date(),
      signed: false
    };

    documentSessions.set(sessionId, documentInfo);

    // Clean up old sessions (older than 24 hours)
    const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
    for (const [id, session] of documentSessions.entries()) {
      if (session.uploadedAt < oneDayAgo) {
        try {
          await fs.remove(session.path);
          documentSessions.delete(id);
        } catch (error) {
          console.error(`Failed to clean up session ${id}:`, error);
        }
      }
    }

    res.json({
      success: true,
      sessionId,
      shareUrl: `${req.protocol}://${req.get('host')}/sign/${sessionId}`,
      documentInfo: {
        name: documentInfo.originalName,
        size: documentInfo.size,
        type: documentInfo.mimetype
      }
    });

  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ error: 'Failed to upload document' });
  }
});

// Get document for signing
app.get('/api/document/:sessionId', async (req, res) => {
  try {
    const { sessionId } = req.params;
    const session = documentSessions.get(sessionId);

    if (!session) {
      return res.status(404).json({ error: 'Document not found or expired' });
    }

    if (session.signed) {
      return res.status(400).json({ error: 'Document already signed' });
    }

    // Check if file still exists
    if (!await fs.pathExists(session.path)) {
      documentSessions.delete(sessionId);
      return res.status(404).json({ error: 'Document file not found' });
    }

    res.json({
      success: true,
      documentInfo: {
        name: session.originalName,
        size: session.size,
        type: session.mimetype
      }
    });

  } catch (error) {
    console.error('Get document error:', error);
    res.status(500).json({ error: 'Failed to retrieve document' });
  }
});

// Submit signature
app.post('/api/sign/:sessionId', async (req, res) => {
  try {
    const { sessionId } = req.params;
    const { signature, signerName } = req.body;

    if (!signature || !signerName) {
      return res.status(400).json({ error: 'Signature and signer name are required' });
    }

    const session = documentSessions.get(sessionId);
    if (!session) {
      return res.status(404).json({ error: 'Document not found or expired' });
    }

    if (session.signed) {
      return res.status(400).json({ error: 'Document already signed' });
    }

    // Mark as signed
    session.signed = true;
    session.signature = signature;
    session.signerName = signerName;
    session.signedAt = new Date();

    // Send email with signed document
    console.log('🔄 Starting email sending process...');
    try {
      await sendSignedDocument(session);
      console.log('✅ Email sent successfully to:', process.env.EMAIL_TO);
    } catch (emailError) {
      console.error('❌ Email sending failed:', emailError.message);
      console.error('❌ Full error:', emailError);
      // Continue anyway - don't fail the signature process
      console.log('⚠️ Signature saved but email failed to send');
    }

    // Clean up the file after sending
    setTimeout(async () => {
      try {
        await fs.remove(session.path);
        documentSessions.delete(sessionId);
      } catch (error) {
        console.error('Cleanup error:', error);
      }
    }, 5000); // Wait 5 seconds before cleanup

    res.json({
      success: true,
      message: 'Document signed and sent successfully!'
    });

  } catch (error) {
    console.error('Sign document error:', error);
    res.status(500).json({ error: 'Failed to sign document' });
  }
});

// Send signed document via email
async function sendSignedDocument(session) {
  // Check if email is configured
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS || !process.env.EMAIL_TO) {
    throw new Error('Email configuration missing. Please check EMAIL_USER, EMAIL_PASS, and EMAIL_TO in .env file');
  }

  console.log(`📧 Attempting to send email from ${process.env.EMAIL_USER} to ${process.env.EMAIL_TO}`);
  
  const transporter = createTransporter();
  
  // Verify transporter configuration
  try {
    await transporter.verify();
    console.log('✅ Email transporter verified successfully');
  } catch (verifyError) {
    console.error('❌ Email transporter verification failed:', verifyError.message);
    throw new Error(`Email configuration error: ${verifyError.message}`);
  }

  // Convert signature data URL to buffer for attachment
  const signatureBuffer = Buffer.from(session.signature.split(',')[1], 'base64');
  
  // Clean the filename to display properly
  const cleanFileName = decodeURIComponent(session.originalName.replace(/\+/g, ' '));
  
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: process.env.EMAIL_TO,
    subject: `מסמך חתום מאת ${session.signerName}`,
    html: `
      <div dir="rtl" style="font-family: Arial, sans-serif;">
        <h2>מסמך חתום התקבל</h2>
        <p><strong>שם המסמך:</strong> ${cleanFileName}</p>
        <p><strong>נחתם על ידי:</strong> ${session.signerName}</p>
        <p><strong>תאריך חתימה:</strong> ${session.signedAt.toLocaleString('he-IL')}</p>
        
        <h3>פרטי החתימה:</h3>
        <div style="border: 1px solid #ccc; padding: 10px; margin: 10px 0;">
          <img src="cid:signature" alt="חתימה" style="max-width: 300px; max-height: 150px;" />
        </div>
      </div>
    `,
    attachments: [
      {
        filename: cleanFileName,
        path: session.path,
        contentType: session.mimetype
      },
      {
        filename: 'signature.png',
        content: signatureBuffer,
        contentType: 'image/png',
        cid: 'signature'
      }
    ]
  };

  try {
    const result = await transporter.sendMail(mailOptions);
    console.log(`✅ Email sent successfully for document: ${session.originalName}`);
    console.log(`📧 Message ID: ${result.messageId}`);
    return result;
  } catch (sendError) {
    console.error('❌ Failed to send email:', sendError.message);
    throw new Error(`Failed to send email: ${sendError.message}`);
  }
}

// Serve static files from the React build
app.use(express.static(path.join(__dirname, '../client/dist')));

// Serve static files for the signature page specifically
app.use('/sign', express.static(path.join(__dirname, '../client/dist')));

// Catch all handler for React routes (must be last)
app.get('*', (req, res) => {
  // Don't interfere with API routes
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({ error: 'API endpoint not found' });
  }
  
  // Serve React app for all other routes
  res.sendFile(path.join(__dirname, '../client/dist/index.html'));
});

// Error handling middleware
app.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ error: 'File too large. Maximum size is 10MB.' });
    }
  }
  
  console.error('Server error:', error);
  res.status(500).json({ error: error.message || 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🌐 Client URL: ${process.env.CLIENT_URL || 'http://localhost:5173'}`);
  
  // Check email configuration
  if (process.env.EMAIL_USER && process.env.EMAIL_PASS && process.env.EMAIL_TO) {
    console.log(`📧 Email configured: ✅ Yes`);
    console.log(`📧 From: ${process.env.EMAIL_USER}`);
    console.log(`📧 To: ${process.env.EMAIL_TO}`);
  } else {
    console.log(`📧 Email configured: ❌ No`);
    console.log(`⚠️  Warning: Email not configured. Check .env file:`);
    if (!process.env.EMAIL_USER) console.log(`   - Missing EMAIL_USER`);
    if (!process.env.EMAIL_PASS) console.log(`   - Missing EMAIL_PASS`);
    if (!process.env.EMAIL_TO) console.log(`   - Missing EMAIL_TO`);
  }
  
  console.log(`\n🔗 Open: http://localhost:${PORT}`);
});