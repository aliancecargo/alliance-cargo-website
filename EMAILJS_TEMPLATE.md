# EmailJS Template Code for Alliance Cargo Contact Form

## Template ID: template_2o473yn

Use this HTML template code in your EmailJS template editor:

```html
<!DOCTYPE html>
<html>
<head>
    <style>
        body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
        }
        .header {
            background: linear-gradient(to right, #000080, #1e3a8a);
            color: white;
            padding: 20px;
            text-align: center;
            border-radius: 8px 8px 0 0;
        }
        .content {
            background: #f8f9fa;
            border: 2px solid #000080;
            border-radius: 0 0 8px 8px;
            padding: 20px;
        }
        .customer-details {
            background: white;
            border: 1px solid #ddd;
            border-radius: 6px;
            padding: 15px;
            margin: 15px 0;
        }
        .detail-row {
            margin: 8px 0;
            padding: 5px 0;
            border-bottom: 1px solid #eee;
        }
        .detail-row:last-child {
            border-bottom: none;
        }
        .label {
            font-weight: bold;
            color: #000080;
            display: inline-block;
            width: 100px;
        }
        .message-box {
            background: #fff;
            border: 1px solid #ddd;
            border-radius: 4px;
            padding: 15px;
            margin-top: 10px;
            font-style: italic;
        }
    </style>
</head>
<body>
    <div class="header">
        <h2>New Contact Form Submission</h2>
        <p>Alliance Cargo Solutions Inc</p>
    </div>
    
    <div class="content">
        <p>You have received a new contact form submission from your website.</p>
        
        <div class="customer-details">
            <h3 style="margin-top: 0; color: #000080;">Customer Details</h3>
            
            <div class="detail-row">
                <span class="label">Name:</span>
                <span>{{from_name}}</span>
            </div>
            
            <div class="detail-row">
                <span class="label">Email:</span>
                <span>{{from_email}}</span>
            </div>
            
            <div class="detail-row">
                <span class="label">Phone:</span>
                <span>{{phone}}</span>
            </div>
            
            <div class="detail-row">
                <span class="label">Message:</span>
                <div class="message-box">
                    {{message}}
                </div>
            </div>
        </div>
        
        <p style="margin-top: 20px; font-size: 12px; color: #666;">
            This email was sent from the Alliance Cargo contact form on your website.
        </p>
    </div>
</body>
</html>
```

## EmailJS Configuration Summary

- **Service ID**: service_8u4di5m
- **Template ID**: template_2o473yn  
- **Public Key**: Dw4iPZaEKJeeRa1PS

## Template Variables Used

- `{{from_name}}` - Customer's full name
- `{{from_email}}` - Customer's email address
- `{{phone}}` - Customer's phone number (optional)
- `{{message}}` - Customer's message

## Setup Instructions

1. Go to your EmailJS dashboard
2. Navigate to Email Templates
3. Find template_2o473yn
4. Replace the template content with the HTML code above
5. Save the template

The template creates a professional email with:
- Alliance Cargo branding
- Customer details in a clean framed layout
- Clear formatting for easy reading
- Responsive design for mobile viewing
