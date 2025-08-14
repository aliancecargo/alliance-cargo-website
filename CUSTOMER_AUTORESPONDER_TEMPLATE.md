# EmailJS Auto-Responder Template for Customers

## Template for Customer Auto-Reply Email

Use this HTML template code in your EmailJS template editor for the customer auto-responder:

```html
<!DOCTYPE html>
<html>
<head>
    <style>
        body {
            font-family: 'Arial', sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 0;
            background-color: #f5f5f5;
        }
        .container {
            background: white;
            margin: 20px;
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }
        .header {
            background: linear-gradient(to right, #000080, #1e3a8a);
            color: white;
            padding: 30px 20px;
            text-align: center;
        }
        .header h1 {
            margin: 0;
            font-size: 24px;
            font-weight: bold;
        }
        .header p {
            margin: 5px 0 0 0;
            opacity: 0.9;
        }
        .content {
            padding: 30px 20px;
        }
        .greeting {
            font-size: 18px;
            color: #000080;
            font-weight: bold;
            margin-bottom: 20px;
        }
        .message {
            font-size: 16px;
            line-height: 1.8;
            margin-bottom: 25px;
        }
        .cta-section {
            text-align: center;
            margin: 30px 0;
            padding: 25px;
            background: #f8f9fa;
            border-radius: 8px;
            border: 2px solid #e6f0ff;
        }
        .cta-button {
            display: inline-block;
            background: linear-gradient(to right, #000080, #1e3a8a);
            color: white;
            padding: 15px 30px;
            text-decoration: none;
            border-radius: 8px;
            font-weight: bold;
            font-size: 16px;
            margin-top: 15px;
            transition: transform 0.2s;
        }
        .cta-button:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(0,0,128,0.3);
        }
        .services-list {
            background: #f8f9fa;
            padding: 20px;
            border-radius: 8px;
            margin: 20px 0;
        }
        .services-list h3 {
            color: #000080;
            margin-top: 0;
        }
        .services-list ul {
            margin: 10px 0;
            padding-left: 20px;
        }
        .services-list li {
            margin: 8px 0;
        }
        .contact-info {
            background: #000080;
            color: white;
            padding: 20px;
            text-align: center;
            margin-top: 30px;
        }
        .contact-info h3 {
            margin-top: 0;
            color: white;
        }
        .contact-details {
            display: flex;
            justify-content: space-around;
            flex-wrap: wrap;
            margin-top: 15px;
        }
        .contact-item {
            margin: 5px;
        }
        .footer {
            text-align: center;
            padding: 20px;
            font-size: 12px;
            color: #666;
            background: #f8f9fa;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>Alliance Cargo Solutions Inc</h1>
            <p>Your Trusted Logistics Partner</p>
        </div>
        
        <div class="content">
            <div class="greeting">
                Hi {{from_name}},
            </div>
            
            <div class="message">
                <p>Thank you for contacting Alliance Cargo Solutions Inc! We have received your inquiry and truly appreciate your interest in our logistics services.</p>
                
                <p>Our team of logistics experts will review your message and get back to you within 24 hours with a personalized response tailored to your specific needs.</p>
            </div>
            
            <div class="cta-section">
                <h3 style="color: #000080; margin-top: 0;">Need an Instant Quote?</h3>
                <p>Don't wait! Get a customized quote for your logistics needs right now.</p>
                <a href="https://yourdomain.com/quote" class="cta-button">Request an Instant Quote</a>
            </div>
            
            <div class="services-list">
                <h3>Our Core Services:</h3>
                <ul>
                    <li><strong>Road Freight</strong> - Comprehensive ground transportation within North America & Beyond</li>
                    <li><strong>Intermodal Dray</strong> - Short-distance container transportation connecting ports and rail yards</li>
                </ul>
            </div>
            
            <div class="message">
                <p>At Alliance Cargo, we're committed to delivering excellence through innovative logistics solutions that connect businesses globally. Your success is our priority.</p>
            </div>
        </div>
        
        <div class="contact-info">
            <h3>Contact Information</h3>
            <div class="contact-details">
                <div class="contact-item">
                    <strong>Phone:</strong> (209) 707-8138
                </div>
                <div class="contact-item">
                    <strong>Email:</strong> alliancecargosolutionsinc@gmail.com
                </div>
                <div class="contact-item">
                    <strong>Location:</strong> East Bay, California, USA
                </div>
            </div>
        </div>
        
        <div class="footer">
            <p>&copy; 2025 Alliance Cargo Solutions Inc. All rights reserved.</p>
            <p>This is an automated response. Please do not reply to this email.</p>
        </div>
    </div>
</body>
</html>
```

## Setup Instructions

1. **Create a new EmailJS template** for the auto-responder (or use a separate template ID)
2. **Set the "To Email"** field to `{{from_email}}` so it sends to the customer
3. **Set the "From Email"** to your business email (alliancecargosolutionsinc@gmail.com)
4. **Set the "Subject"** to: `Thank you for contacting Alliance Cargo - {{from_name}}`
5. **Paste the HTML code above** into the template body
6. **Update the quote link** - Replace `https://yourdomain.com/quote` with your actual domain

## Template Variables Used

- `{{from_name}}` - Customer's name for personalization
- `{{from_email}}` - Used as the recipient email address

## Features

- ✅ Professional Alliance Cargo branding
- ✅ Personalized greeting with customer's name
- ✅ Thank you message
- ✅ Prominent "Request an Instant Quote" button
- ✅ Service highlights
- ✅ Complete contact information
- ✅ Mobile-responsive design
- ✅ Professional styling with your brand colors

## Note

You'll need to update your form submission to trigger both:
1. The notification email to you (existing template)
2. This auto-responder email to the customer (new template)

This requires setting up two separate EmailJS sends or using EmailJS auto-reply features.
