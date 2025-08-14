# Improved EmailJS Template for Alliance Cargo

## Enhanced Template Code

```html
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333;
            background-color: #f5f7fa;
            padding: 20px;
        }
        
        .email-container {
            max-width: 650px;
            margin: 0 auto;
            background: white;
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 8px 32px rgba(0, 0, 128, 0.1);
        }
        
        .header {
            background: linear-gradient(135deg, #000080, #1e3a8a, #3b82f6);
            color: white;
            padding: 30px 25px;
            text-align: center;
            position: relative;
        }
        
        .header::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grain" width="100" height="100" patternUnits="userSpaceOnUse"><circle cx="25" cy="25" r="1" fill="white" opacity="0.1"/><circle cx="75" cy="75" r="1" fill="white" opacity="0.1"/><circle cx="50" cy="10" r="0.5" fill="white" opacity="0.1"/><circle cx="20" cy="80" r="0.5" fill="white" opacity="0.1"/></pattern></defs><rect width="100" height="100" fill="url(%23grain)"/></svg>');
        }
        
        .header-content {
            position: relative;
            z-index: 1;
        }
        
        .header h1 {
            font-size: 28px;
            font-weight: 700;
            margin-bottom: 8px;
            text-shadow: 0 2px 4px rgba(0,0,0,0.3);
        }
        
        .header p {
            font-size: 16px;
            opacity: 0.9;
            font-weight: 300;
        }
        
        .notification-badge {
            background: #ff6b35;
            color: white;
            padding: 8px 16px;
            border-radius: 20px;
            font-size: 14px;
            font-weight: 600;
            display: inline-block;
            margin-bottom: 15px;
            box-shadow: 0 2px 8px rgba(255, 107, 53, 0.3);
        }
        
        .content {
            padding: 30px 25px;
            background: linear-gradient(to bottom, #ffffff, #f8fafb);
        }
        
        .intro-text {
            font-size: 18px;
            color: #2d3748;
            margin-bottom: 25px;
            text-align: center;
            font-weight: 500;
        }
        
        .customer-details {
            background: white;
            border: 1px solid #e2e8f0;
            border-radius: 12px;
            padding: 25px;
            margin: 25px 0;
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.05);
            position: relative;
        }
        
        .customer-details::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 4px;
            background: linear-gradient(to right, #000080, #1e3a8a);
            border-radius: 12px 12px 0 0;
        }
        
        .details-header {
            display: flex;
            align-items: center;
            margin-bottom: 20px;
        }
        
        .details-icon {
            width: 40px;
            height: 40px;
            background: linear-gradient(135deg, #000080, #1e3a8a);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-right: 15px;
        }
        
        .details-title {
            font-size: 20px;
            font-weight: 700;
            color: #000080;
            margin: 0;
        }
        
        .detail-grid {
            display: grid;
            gap: 18px;
        }
        
        .detail-row {
            display: flex;
            align-items: flex-start;
            padding: 12px 0;
            border-bottom: 1px solid #f1f5f9;
            transition: background-color 0.2s ease;
        }
        
        .detail-row:last-child {
            border-bottom: none;
        }
        
        .detail-row:hover {
            background-color: #f8fafc;
            border-radius: 6px;
            padding-left: 8px;
            padding-right: 8px;
        }
        
        .label {
            font-weight: 700;
            color: #000080;
            min-width: 90px;
            font-size: 14px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-right: 15px;
        }
        
        .value {
            flex: 1;
            font-size: 16px;
            color: #2d3748;
            word-break: break-word;
        }
        
        .email-value {
            color: #1e3a8a;
            text-decoration: none;
        }
        
        .phone-value {
            color: #059669;
            font-weight: 600;
        }
        
        .message-box {
            background: linear-gradient(135deg, #f8fafc, #e2e8f0);
            border: 1px solid #cbd5e0;
            border-radius: 8px;
            padding: 20px;
            margin-top: 12px;
            font-style: italic;
            line-height: 1.7;
            color: #4a5568;
            position: relative;
        }
        
        .message-box::before {
            content: '"';
            font-size: 48px;
            color: #000080;
            opacity: 0.3;
            position: absolute;
            top: -5px;
            left: 10px;
            font-family: Georgia, serif;
        }
        
        .message-content {
            position: relative;
            z-index: 1;
            padding-left: 25px;
        }
        
        .priority-indicator {
            background: linear-gradient(135deg, #10b981, #059669);
            color: white;
            padding: 10px 20px;
            border-radius: 25px;
            text-align: center;
            margin: 20px 0;
            font-weight: 600;
            font-size: 14px;
            box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
        }
        
        .footer {
            background: #f8fafc;
            padding: 20px 25px;
            text-align: center;
            border-top: 1px solid #e2e8f0;
        }
        
        .footer-text {
            font-size: 13px;
            color: #718096;
            margin: 0;
            line-height: 1.5;
        }
        
        .timestamp {
            background: #edf2f7;
            color: #4a5568;
            padding: 8px 12px;
            border-radius: 6px;
            font-size: 12px;
            display: inline-block;
            margin-top: 10px;
            font-family: 'Courier New', monospace;
        }
        
        @media (max-width: 600px) {
            .email-container {
                margin: 10px;
                border-radius: 8px;
            }
            
            .content {
                padding: 20px 15px;
            }
            
            .customer-details {
                padding: 20px 15px;
            }
            
            .detail-row {
                flex-direction: column;
                gap: 5px;
            }
            
            .label {
                min-width: auto;
                margin-right: 0;
                margin-bottom: 5px;
            }
        }
    </style>
</head>
<body>
    <div class="email-container">
        <div class="header">
            <div class="header-content">
                <div class="notification-badge">🚛 NEW INQUIRY</div>
                <h1>Alliance Cargo Solutions Inc</h1>
                <p>Professional Logistics & Transportation Services</p>
            </div>
        </div>
        
        <div class="content">
            <p class="intro-text">
                📧 You have received a new contact form submission from your website
            </p>
            
            <div class="priority-indicator">
                ⚡ Requires Response Within 24 Hours
            </div>
            
            <div class="customer-details">
                <div class="details-header">
                    <div class="details-icon">
                        <span style="color: white; font-size: 18px;">👤</span>
                    </div>
                    <h3 class="details-title">Customer Information</h3>
                </div>
                
                <div class="detail-grid">
                    <div class="detail-row">
                        <span class="label">👤 Name:</span>
                        <span class="value">{{from_name}}</span>
                    </div>
                    
                    <div class="detail-row">
                        <span class="label">📧 Email:</span>
                        <span class="value email-value">{{from_email}}</span>
                    </div>
                    
                    <div class="detail-row">
                        <span class="label">📞 Phone:</span>
                        <span class="value phone-value">{{phone}}</span>
                    </div>
                    
                    <div class="detail-row">
                        <span class="label">💬 Message:</span>
                        <div class="value">
                            <div class="message-box">
                                <div class="message-content">{{message}}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="timestamp">
                📅 Received: {{current_date}} at {{current_time}}
            </div>
        </div>
        
        <div class="footer">
            <p class="footer-text">
                This email was automatically generated from the Alliance Cargo Solutions contact form.<br>
                Please respond to the customer within 24 hours for optimal service quality.
            </p>
        </div>
    </div>
</body>
</html>
```

## Key Improvements Made

### 🎨 **Visual Enhancements**
- Modern gradient backgrounds with subtle texture
- Professional color scheme with Alliance Cargo branding
- Enhanced typography with better font hierarchy
- Responsive design for mobile devices
- Subtle shadows and hover effects

### 📱 **Better Structure**
- Clean grid layout for customer details
- Prominent notification badge for new inquiries
- Priority indicator for response timing
- Professional header with company branding
- Organized information hierarchy

### 🚀 **Professional Features**
- Email and phone number styling with colors
- Quote-style message display with decorative elements
- Timestamp placeholder for when received
- Mobile-responsive design
- Hover effects for better interactivity

### 🎯 **Business Benefits**
- Clear call-to-action for 24-hour response
- Professional appearance builds trust
- Easy-to-scan information layout
- Branded design reinforces company identity
- Mobile-friendly for viewing on any device

This improved template provides a much more professional and visually appealing email notification that will make your customer inquiries stand out in your inbox!
