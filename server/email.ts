// Mock email service for development
// TODO: Replace with real email service (Resend, SendGrid, etc.) when ready
// See replit.md for integration instructions

interface EmailOptions {
  to: string;
  subject: string;
  html: string;
}

export async function sendEmail(options: EmailOptions): Promise<void> {
  console.log('📧 [MOCK EMAIL] Email would be sent:');
  console.log('━'.repeat(60));
  console.log(`To: ${options.to}`);
  console.log(`Subject: ${options.subject}`);
  console.log('Body:');
  console.log(options.html);
  console.log('━'.repeat(60));
  
  // Simulate async email sending
  await new Promise(resolve => setTimeout(resolve, 100));
}

export function generateOnboardingEmail(
  recipientEmail: string,
  onboardingLink: string,
  position: string,
  department: string,
  firstName: string,
  lastName: string,
  message?: string
): EmailOptions {
  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; margin: 0; padding: 0; background-color: #f5f5f5;">
  <div style="max-width: 600px; margin: 40px auto; background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
    
    <!-- Header -->
    <div style="background-color: #1e40af; padding: 32px 24px; text-align: center;">
      <h1 style="color: #ffffff; margin: 0; font-size: 28px; font-weight: 600;">Welcome to Baraka!</h1>
    </div>
    
    <!-- Body -->
    <div style="padding: 32px 24px;">
      ${message ? `
      <div style="background-color: #f0f9ff; border-left: 4px solid #1e40af; padding: 16px; margin: 0 0 24px 0; border-radius: 4px;">
        <p style="color: #374151; font-size: 16px; line-height: 1.6; margin: 0; white-space: pre-line;">${message}</p>
      </div>
      ` : `
      <p style="color: #374151; font-size: 16px; line-height: 1.6; margin: 0 0 16px 0;">
        Hi <strong>${firstName} ${lastName}</strong>,
      </p>
      
      <p style="color: #374151; font-size: 16px; line-height: 1.6; margin: 0 0 16px 0;">
        Welcome to Baraka! We're excited to have you join us as a <strong>${position}</strong> in our <strong>${department}</strong> team.
      </p>
      `}
      
      <p style="color: #374151; font-size: 16px; line-height: 1.6; margin: 0 0 24px 0;">
        To complete your onboarding process, please click the button below to provide your personal information. This will allow us to prepare your offer letter and other employment documents.
      </p>
      
      <!-- CTA Button -->
      <div style="text-align: center; margin: 32px 0;">
        <a href="${onboardingLink}" 
           style="display: inline-block; 
                  background-color: #1e40af; 
                  color: #ffffff; 
                  padding: 16px 32px; 
                  text-decoration: none; 
                  border-radius: 6px; 
                  font-size: 16px;
                  font-weight: 600;
                  box-shadow: 0 2px 4px rgba(30, 64, 175, 0.2);">
          Complete Your Onboarding →
        </a>
      </div>
      
      <p style="color: #6b7280; font-size: 14px; line-height: 1.6; margin: 24px 0 0 0;">
        If the button doesn't work, copy and paste this link into your browser:<br>
        <a href="${onboardingLink}" style="color: #1e40af; word-break: break-all;">${onboardingLink}</a>
      </p>
      
      <p style="color: #6b7280; font-size: 14px; line-height: 1.6; margin: 16px 0 0 0;">
        This link is unique to you and will expire once used. Please complete the form at your earliest convenience.
      </p>
    </div>
    
    <!-- Footer -->
    <div style="background-color: #f9fafb; padding: 24px; border-top: 1px solid #e5e7eb; text-align: center;">
      <p style="color: #9ca3af; font-size: 13px; margin: 0;">
        If you have any questions, please contact our HR team.
      </p>
      <p style="color: #9ca3af; font-size: 13px; margin: 8px 0 0 0;">
        © ${new Date().getFullYear()} Company. All rights reserved.
      </p>
    </div>
    
  </div>
</body>
</html>
  `.trim();

  return {
    to: recipientEmail,
    subject: `Welcome to the Team - Complete Your Onboarding`,
    html,
  };
}
