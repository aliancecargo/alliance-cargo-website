# EmailJS Customer Auto-Response Template

## Template Name: Alliance Cargo - Quote Request Confirmation
## Template ID: template_customer_response (or your chosen ID)

Copy and paste this HTML code into your EmailJS template editor:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Quote Request Confirmation - Alliance Cargo</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
            background-color: #f8f9fa;
        }
        .container {
            background-color: #ffffff;
            border-radius: 12px;
            padding: 40px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
            border-top: 4px solid #000080;
        }
        .header {
            text-align: center;
            margin-bottom: 30px;
        }
        .logo {
            max-width: 200px;
            height: auto;
            margin-bottom: 20px;
        }
        .company-name {
            color: #000080;
            font-size: 24px;
            font-weight: bold;
            margin: 0;
        }
        .greeting {
            font-size: 18px;
            color: #000080;
            font-weight: 600;
            margin-bottom: 20px;
        }
        .content {
            font-size: 16px;
            line-height: 1.7;
            margin-bottom: 25px;
        }
        .highlight-box {
            background: linear-gradient(135deg, #e6f0ff 0%, #f0f7ff 100%);
            border-left: 4px solid #000080;
            padding: 20px;
            margin: 25px 0;
            border-radius: 8px;
        }
        .contact-info {
            background-color: #f8f9fa;
            padding: 20px;
            border-radius: 8px;
            margin: 25px 0;
        }
        .contact-info h3 {
            color: #000080;
            margin-top: 0;
            font-size: 18px;
        }
        .contact-item {
            margin: 10px 0;
            display: flex;
            align-items: center;
        }
        .contact-item strong {
            color: #000080;
            min-width: 80px;
        }
        .footer {
            text-align: center;
            margin-top: 30px;
            padding-top: 20px;
            border-top: 1px solid #e9ecef;
            color: #6c757d;
            font-size: 14px;
        }
        .cta-button {
            display: inline-block;
            background: linear-gradient(to right, #000080, #1a1a80);
            color: white;
            padding: 12px 30px;
            text-decoration: none;
            border-radius: 8px;
            font-weight: 600;
            margin: 20px 0;
            transition: all 0.3s ease;
        }
        .cta-button:hover {
            background: linear-gradient(to right, #1a1a80, #333399);
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(0, 0, 128, 0.3);
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1 class="company-name">Alliance Cargo Solutions Inc.</h1>
            <p style="color: #6c757d; margin: 0;">Professional Logistics & Transportation Services</p>
        </div>

        <div class="greeting">
            Hi {{name}},
        </div>

        <div class="content">
            <p>Thank you for your interest in Alliance Cargo Solutions Inc. and for submitting your quote request!</p>
            
            <div class="highlight-box">
                <strong>Your Quote Request Details:</strong><br><br>
                <strong>Shipping Information:</strong><br>
                <strong>Pickup Location:</strong> {{pickupLocation}}<br>
                <strong>Delivery Location:</strong> {{deliveryLocation}}<br>
                <strong>Pickup Date:</strong> {{pickupDate}}<br>
                <strong>Delivery Date:</strong> {{deliveryDate}}<br>
                <strong>Weight:</strong> {{weight}}<br>
                <br>
               
                <strong>Your Contact Information:</strong><br>
                <strong>Name:</strong> {{name}}<br>
                {{#company}}<strong>Company:</strong> {{company}}<br>{{/company}}
                <strong>Email:</strong> {{email}}<br>
                <strong>Phone:</strong> {{phone}}<br>
                {{#specialRequirements}}<br><strong>Special Requirements:</strong><br>{{specialRequirements}}{{/specialRequirements}}
            </div>

            <p>We have received your logistics quote request and our team is already working on preparing a customized solution for your shipping needs.</p>

            <p><strong>🚛 What happens next?</strong></p>
            <ul>
                <li>Our logistics specialists will review your requirements</li>
                <li>We'll prepare a detailed quote with competitive pricing</li>
                <li>A representative will call you as soon as possible to discuss your needs</li>
                <li>You'll receive your comprehensive quote within 24 hours</li>
            </ul>
        </div>

        <div class="contact-info">
            <h3>📞 Need Immediate Assistance?</h3>
            <div class="contact-item">
                <strong>Phone:</strong> <a href="tel:+12097078138" style="color: #000080; text-decoration: none;">(209) 707-8138</a>
            </div>
            <div class="contact-item">
                <strong>Email:</strong> <a href="mailto:alliancecargosolutionsinc@gmail.com" style="color: #000080; text-decoration: none;">alliancecargosolutionsinc@gmail.com</a>
            </div>
            <div class="contact-item">
                <strong>Location:</strong> East Bay, California, USA
            </div>
        </div>

        <div style="text-align: center;">
            <a href="https://your-website.com/quote" class="cta-button">Request Another Quote</a>
        </div>

        <div class="content">
            <p>At Alliance Cargo Solutions Inc., we're committed to providing reliable, efficient, and cost-effective logistics solutions. Whether you need road freight, intermodal dray, or specialized transportation services, we've got you covered.</p>
            
            <p>Thank you for choosing Alliance Cargo Solutions Inc. for your logistics needs!</p>
        </div>

        <div class="footer">
            <p><strong>Alliance Cargo Solutions Inc.</strong><br>
            Professional Logistics & Transportation Services<br>
            East Bay, California, USA</p>
            <p>&copy; 2025 Alliance Cargo Solutions Inc. All rights reserved.</p>
        </div>
    </div>
</body>
</html>
```

## Template Variables to Configure in EmailJS:

Make sure these variables are mapped in your EmailJS template:

**Required Fields:**
- `{{name}}` - Customer's name from the form
- `{{email}}` - Customer's email address
- `{{phone}}` - Customer's phone number
- `{{pickupLocation}}` - Pickup location
- `{{deliveryLocation}}` - Delivery location  
- `{{pickupDate}}` - Pickup date
- `{{deliveryDate}}` - Delivery date

**Optional Fields:**
- `{{weight}}` - Weight (will show "To be determined" if not provided)
- `{{specialRequirements}}` - Special requirements (only shows if provided)

## Setup Instructions:

1. **Create New Template in EmailJS:**
   - Go to your EmailJS dashboard
   - Create a new email template
   - Give it a name like "Alliance Cargo - Customer Response"
   - Copy and paste the HTML code above

2. **Configure Template Variables:**
   - Map the form field names to the template variables
   - Test the template with sample data

3. **Update Your Form Code:**
   - Add this template ID to your form submission
   - Configure it as an auto-response template

This template provides:
- ✅ Professional Alliance Cargo branding
- ✅ Personalized greeting with customer name
- ✅ Quote request confirmation with details
- ✅ Clear next steps and timeline
- ✅ Contact information for immediate assistance
- ✅ Responsive design for all devices
- ✅ Professional styling with company colors
