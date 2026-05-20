/**
 * EmailJS Configuration
 * Replace these values with your actual EmailJS credentials
 */

const EMAILJS_CONFIG = {
  // Get from EmailJS Account > API Keys
  PUBLIC_KEY: '5tTsH1aE6lOj-lml5',
  
  // Get from EmailJS Services section
  SERVICE_ID: 'service_lcaiqsl',
  
  // Get from EmailJS Email Templates section
  TEMPLATE_ID: 'template_umlzcpd',
  
  // Where to send the email
  RECIPIENT_EMAIL: 'contact@godwinrichardstudio.com'
};

/**
 * Alternative: If you prefer to keep config inline, update the script section in index.html:
 * 
 * In the <script> tag, find this line:
 * emailjs.init('YOUR_PUBLIC_KEY_HERE');
 * 
 * Replace with:
 * emailjs.init('sk_live_xxxxxxxxxxxxxxxxxxxx');
 * 
 * And update the emailjs.send() call:
 * const response = await emailjs.send(
 *   'service_xxxxxxxxxx',
 *   'template_xxxxxxxxxx',
 *   { form data },
 *   'sk_live_xxxxxxxxxxxxxxxxxxxx'
 * );
 */

// Step-by-step guide:
// 1. Sign up at https://www.emailjs.com
// 2. Create a new service (Gmail, Outlook, etc.)
// 3. Create an email template with these variables:
//    - {{from_name}}
//    - {{from_email}}
//    - {{phone}}
//    - {{project_type}}
//    - {{budget}}
//    - {{message}}
// 4. Copy your Service ID, Template ID, and Public Key
// 5. Replace the placeholders above
// 6. The form will automatically send emails!
