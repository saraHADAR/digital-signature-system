// Quick email test script
require('dotenv').config({ path: './server/.env' });
const nodemailer = require('nodemailer');

async function testEmail() {
  console.log('📧 Testing email configuration...\n');
  
  // Check environment variables
  console.log('Environment variables:');
  console.log(`EMAIL_USER: ${process.env.EMAIL_USER || 'NOT SET'}`);
  console.log(`EMAIL_PASS: ${process.env.EMAIL_PASS ? 'SET (hidden)' : 'NOT SET'}`);
  console.log(`EMAIL_TO: ${process.env.EMAIL_TO || 'NOT SET'}\n`);
  
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS || !process.env.EMAIL_TO) {
    console.log('❌ Missing required environment variables!');
    console.log('Make sure to set EMAIL_USER, EMAIL_PASS, and EMAIL_TO in server/.env');
    return;
  }
  
  try {
    console.log('🔄 Creating transporter...');
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });
    
    console.log('🔄 Verifying transporter...');
    await transporter.verify();
    console.log('✅ Transporter verified successfully!\n');
    
    console.log('🔄 Sending test email...');
    const result = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_TO,
      subject: 'בדיקת מערכת חתימה דיגיטלית',
      html: `
        <div dir="rtl" style="font-family: Arial, sans-serif;">
          <h2>בדיקת מייל מוצלחת! ✅</h2>
          <p>מערכת החתימה הדיגיטלית עובדת כמו שצריך.</p>
          <p>תאריך: ${new Date().toLocaleString('he-IL')}</p>
        </div>
      `
    });
    
    console.log('✅ Test email sent successfully!');
    console.log(`📧 Message ID: ${result.messageId}`);
    console.log('\n🎉 Email configuration is working correctly!');
    
  } catch (error) {
    console.error('❌ Email test failed:', error.message);
    console.error('\nCommon solutions:');
    console.error('1. Make sure 2FA is enabled in Gmail');
    console.error('2. Use App Password, not regular password');
    console.error('3. Check if email addresses are correct');
    console.error('4. Make sure "Less secure app access" is disabled (use App Password instead)');
  }
}

testEmail();