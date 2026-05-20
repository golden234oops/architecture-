# Portfolio Website Setup Guide

## ✅ What's Been Fixed

### 1. **Removed Broken CSS Link**
   - Deleted invalid `<link rel="stylesheet" href="img/images.jpg">` from head
   - Added proper meta tags for SEO and social sharing

### 2. **Enhanced Meta Tags**
   - Added Open Graph tags for social media sharing
   - Added description tag for search engines
   - Added theme-color for browser UI

### 3. **Form Backend Integration**
   - Integrated **EmailJS** for form submissions
   - No backend server needed—emails sent directly from browser
   - Added form validation and error handling
   - Improved user feedback with status messages

### 4. **Accessibility Improvements**
   - Added `aria-required="true"` to required form fields
   - Added `aria-label` attributes to buttons
   - Added semantic roles to project cards
   - Form fields properly labeled

### 5. **JavaScript Enhancements**
   - Custom cursor tracking ✓
   - Scroll-triggered animations ✓
   - Navbar scroll effect ✓
   - Smooth anchor link scrolling ✓
   - **NEW:** Form submission with EmailJS integration
   - **NEW:** Accessibility enhancements

---

## 🔧 Setup Instructions

### Step 1: Create EmailJS Account
1. Go to [emailjs.com](https://www.emailjs.com)
2. Sign up (free tier available)
3. Verify your email
4. Create a new service (select Gmail or your email provider)
5. Create an email template

### Step 2: Get Your EmailJS Credentials
- **Service ID**: Found in "Services" section
- **Template ID**: Found in "Templates" section  
- **Public Key**: Found in "Account" → "API Keys"

### Step 3: Update index.html
Replace the placeholder in the script tag (line 11):
```html
<script src="https://cdn.emailjs.com/sdk/3.11.0/email.min.js"></script>
```

And update the JavaScript initialization:
```javascript
emailjs.init('YOUR_PUBLIC_KEY_HERE'); // Replace with your actual public key
```

Also update the email service call with your credentials:
```javascript
const response = await emailjs.send(
  'YOUR_SERVICE_ID',      // Replace
  'YOUR_TEMPLATE_ID',     // Replace
  { /* form data */ },
  'YOUR_PUBLIC_KEY'       // Replace
);
```

### Step 4: Create EmailJS Template
1. In EmailJS dashboard, go to Email Templates
2. Create a new template with these variables:
   - `{{from_name}}`
   - `{{from_email}}`
   - `{{phone}}`
   - `{{project_type}}`
   - `{{budget}}`
   - `{{message}}`

Example template body:
```
New project enquiry:

Name: {{from_name}}
Email: {{from_email}}
Phone: {{phone}}
Project Type: {{project_type}}
Budget: {{budget}}

Message:
{{message}}
```

---

## 📋 Files Modified

- **index.html**
  - ✅ Removed broken stylesheet link
  - ✅ Added meta tags (SEO, Open Graph, theme-color)
  - ✅ Added EmailJS SDK
  - ✅ Updated form field names and IDs
  - ✅ Added ARIA labels for accessibility
  - ✅ Enhanced JavaScript with form handling

---

## 🚀 Deployment

### Before Going Live:
1. ✅ Test form submission locally
2. ✅ Verify all images load correctly
3. ✅ Test responsive design on mobile
4. ✅ Test custom cursor on different browsers
5. ✅ Verify social sharing cards (Open Graph)

### Recommended Hosting:
- **Netlify** (free, automatic deploy from Git)
- **Vercel** (free, great performance)
- **GitHub Pages** (free, static sites only)

### Image Optimization:
For better performance, consider:
1. Converting images to WebP format
2. Adding proper image sizes: `width="800" height="600"`
3. Using lazy loading: `loading="lazy"`

---

## 🎯 Features Overview

### Custom Cursor
- Tracks mouse movement
- Enlarges on interactive elements (links, buttons, cards)
- Smooth animation

### Scroll Animations
- Elements fade in and slide up as you scroll
- Uses IntersectionObserver (performant)

### Navbar
- Becomes darker/blurred when scrolling down
- Smooth navigation with offset

### Form
- **Real-time validation** (required fields marked)
- **Email integration** via EmailJS
- **Success/Error feedback** with visual indicators
- Clears on successful submission

### Accessibility
- Semantic HTML structure
- ARIA labels on form fields
- Alt text on all images
- Keyboard navigation support

---

## ✨ Optional Enhancements

### 1. Analytics
Add Google Analytics to track visitors:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

### 2. Sitemap & Robots.txt
```text
# robots.txt
User-agent: *
Allow: /
Sitemap: https://yoursite.com/sitemap.xml
```

### 3. 404 Page
Create a custom 404 page for better UX on dead links

### 4. Mobile Menu
Consider adding a hamburger menu for better mobile UX

---

## 🐛 Troubleshooting

### Images Not Loading
- Check file paths in `img/` directory
- Verify file names match exactly (case-sensitive on Linux/Mac)
- Check browser console for errors

### Form Not Sending
- Verify EmailJS account is active
- Check public key is correct
- Check service/template IDs match
- Verify email address is configured in EmailJS
- Check browser console for specific error messages

### Custom Cursor Not Working
- Check if `cursor: none;` is set on body
- Verify browser supports pointer-events
- Test on different browser (might be disabled)

### Animations Not Playing
- Check if `.observe` class is on elements
- Verify JavaScript is loaded (check console)
- Check browser supports IntersectionObserver

---

## 📞 Support Resources

- EmailJS Docs: https://www.emailjs.com/docs/
- MDN Web Docs: https://developer.mozilla.org/
- Can I Use: https://caniuse.com/
- Web Accessibility: https://www.w3.org/WAI/

---

**Last Updated:** May 14, 2025
**Version:** 1.0
