import nodemailer from 'nodemailer';

// Create transporter
const createTransporter = () => {
  // Check if email credentials are configured
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.warn('⚠️ Email credentials not configured. Emails will not be sent.');
    console.warn('Add EMAIL_USER and EMAIL_PASS to your .env file to enable email alerts.');
    return null;
  }

  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });
};

export const sendAlertEmail = async (userEmail, alertData) => {
  try {
    const transporter = createTransporter();

    if (!transporter) {
      console.log('📧 Email not sent - credentials not configured');
      return false;
    }

    const { stockSymbol, alertType, buyPrice, currentPrice, profitPercent, targetPrice, stopLoss } = alertData;

    let subject = '';
    let htmlContent = '';

    switch (alertType) {
      case 'TARGET_HIT':
        subject = `🎯 Target Hit: ${stockSymbol}`;
        htmlContent = `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f5f5f5;">
            <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; border-radius: 10px 10px 0 0; text-align: center;">
              <h1 style="color: white; margin: 0;">🎯 Target Reached!</h1>
            </div>
            <div style="background-color: white; padding: 30px; border-radius: 0 0 10px 10px;">
              <h2 style="color: #333; margin-top: 0;">Your stock ${stockSymbol} reached your target!</h2>
              <div style="background-color: #f0f9ff; padding: 20px; border-radius: 8px; margin: 20px 0;">
                <p style="margin: 10px 0;"><strong>Buy Price:</strong> ₹${buyPrice.toFixed(2)}</p>
                <p style="margin: 10px 0;"><strong>Current Price:</strong> ₹${currentPrice.toFixed(2)}</p>
                <p style="margin: 10px 0;"><strong>Target Price:</strong> ₹${targetPrice.toFixed(2)}</p>
                <p style="margin: 10px 0; color: #16a34a; font-size: 18px;"><strong>Profit: +${profitPercent.toFixed(2)}%</strong></p>
              </div>
              <p style="color: #666; margin-top: 20px;"><strong>Action:</strong> Consider booking profit or adjusting your target.</p>
            </div>
          </div>
        `;
        break;

      case 'STOP_LOSS':
        subject = `⚠️ Stop Loss Hit: ${stockSymbol}`;
        htmlContent = `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f5f5f5;">
            <div style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); padding: 30px; border-radius: 10px 10px 0 0; text-align: center;">
              <h1 style="color: white; margin: 0;">⚠️ Stop Loss Triggered!</h1>
            </div>
            <div style="background-color: white; padding: 30px; border-radius: 0 0 10px 10px;">
              <h2 style="color: #333; margin-top: 0;">Your stock ${stockSymbol} hit stop loss!</h2>
              <div style="background-color: #fef2f2; padding: 20px; border-radius: 8px; margin: 20px 0;">
                <p style="margin: 10px 0;"><strong>Buy Price:</strong> ₹${buyPrice.toFixed(2)}</p>
                <p style="margin: 10px 0;"><strong>Current Price:</strong> ₹${currentPrice.toFixed(2)}</p>
                <p style="margin: 10px 0;"><strong>Stop Loss:</strong> ₹${stopLoss.toFixed(2)}</p>
                <p style="margin: 10px 0; color: #dc2626; font-size: 18px;"><strong>Loss: ${profitPercent.toFixed(2)}%</strong></p>
              </div>
              <p style="color: #666; margin-top: 20px;"><strong>Action:</strong> Consider exiting to limit losses.</p>
            </div>
          </div>
        `;
        break;

      default:
        subject = `📈 Profit Alert: ${stockSymbol} +${profitPercent.toFixed(2)}%`;
        htmlContent = `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f5f5f5;">
            <div style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%); padding: 30px; border-radius: 10px 10px 0 0; text-align: center;">
              <h1 style="color: white; margin: 0;">📈 Profit Milestone!</h1>
            </div>
            <div style="background-color: white; padding: 30px; border-radius: 0 0 10px 10px;">
              <h2 style="color: #333; margin-top: 0;">Your stock ${stockSymbol} is up ${profitPercent.toFixed(2)}%!</h2>
              <div style="background-color: #f0fdf4; padding: 20px; border-radius: 8px; margin: 20px 0;">
                <p style="margin: 10px 0;"><strong>Buy Price:</strong> ₹${buyPrice.toFixed(2)}</p>
                <p style="margin: 10px 0;"><strong>Current Price:</strong> ₹${currentPrice.toFixed(2)}</p>
                <p style="margin: 10px 0; color: #16a34a; font-size: 18px;"><strong>Profit: +${profitPercent.toFixed(2)}%</strong></p>
              </div>
              <p style="color: #666; margin-top: 20px;"><strong>Info:</strong> Your investment is performing well!</p>
            </div>
          </div>
        `;
    }

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: userEmail,
      subject: subject,
      html: htmlContent
    };

    await transporter.sendMail(mailOptions);
    console.log(`✅ Alert email sent to ${userEmail} for ${stockSymbol}`);
    return true;
  } catch (error) {
    console.error('❌ Error sending email:', error.message);
    if (error.code === 'EAUTH') {
      console.error('⚠️ Email authentication failed. Check your EMAIL_USER and EMAIL_PASS in .env');
      console.error('💡 Make sure you\'re using a Gmail App Password, not your regular password');
    }
    return false;
  }
};

// Test email function
export const sendTestEmail = async (userEmail) => {
  try {
    const transporter = createTransporter();

    if (!transporter) {
      return { success: false, message: 'Email credentials not configured in .env file' };
    }

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: userEmail,
      subject: '✅ Stock Alert - Email Test Successful!',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f5f5f5;">
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; border-radius: 10px 10px 0 0; text-align: center;">
            <h1 style="color: white; margin: 0;">✅ Email Configuration Successful!</h1>
          </div>
          <div style="background-color: white; padding: 30px; border-radius: 0 0 10px 10px;">
            <h2 style="color: #333; margin-top: 0;">Your email alerts are working!</h2>
            <p style="color: #666;">You will now receive email notifications when:</p>
            <ul style="color: #666;">
              <li>Your stock reaches the target price</li>
              <li>Your stock hits the stop loss</li>
              <li>Your stock gains 2%, 5%, or 10% profit</li>
            </ul>
            <p style="color: #666; margin-top: 20px;">The cron job runs every 5 minutes to check your stocks.</p>
          </div>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log(`✅ Test email sent to ${userEmail}`);
    return { success: true, message: 'Test email sent successfully!' };
  } catch (error) {
    console.error('❌ Error sending test email:', error.message);
    return { success: false, message: error.message };
  }
};
