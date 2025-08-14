# Premium EmailJS Template for Alliance Cargo

## Ultra-Professional Template Code

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>New Contact Inquiry - Alliance Cargo</title>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
        
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
            line-height: 1.6;
            color: #1a202c;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            padding: 20px;
            min-height: 100vh;
        }
        
        .email-wrapper {
            max-width: 680px;
            margin: 0 auto;
            background: #ffffff;
            border-radius: 20px;
            overflow: hidden;
            box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
            position: relative;
        }
        
        .email-wrapper::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 6px;
            background: linear-gradient(90deg, #000080, #1e3a8a, #3b82f6, #000080);
            background-size: 200% 100%;
            animation: shimmer 3s ease-in-out infinite;
        }
        
        @keyframes shimmer {
            0%, 100% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
        }
        
        .header {
            background: linear-gradient(135deg, #000080 0%, #1e3a8a 50%, #3b82f6 100%);
            color: white;
            padding: 40px 30px;
            text-align: center;
            position: relative;
            overflow: hidden;
        }
        
        .header::before {
            content: '';
            position: absolute;
            top: -50%;
            left: -50%;
            width: 200%;
            height: 200%;
            background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
            animation: rotate 20s linear infinite;
        }
        
        @keyframes rotate {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
        
        .header-content {
            position: relative;
            z-index: 2;
        }
        
        .logo-section {
            margin-bottom: 20px;
        }
        
        .company-logo {
            width: 60px;
            height: 60px;
            background: rgba(255, 255, 255, 0.2);
            border-radius: 50%;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            font-size: 28px;
            margin-bottom: 15px;
            backdrop-filter: blur(10px);
            border: 2px solid rgba(255, 255, 255, 0.3);
        }
        
        .header h1 {
            font-size: 32px;
            font-weight: 700;
            margin-bottom: 8px;
            text-shadow: 0 2px 10px rgba(0,0,0,0.3);
            letter-spacing: -0.5px;
        }
        
        .header .tagline {
            font-size: 16px;
            opacity: 0.9;
            font-weight: 300;
            letter-spacing: 0.5px;
        }
        
        .alert-banner {
            background: linear-gradient(135deg, #ff6b6b, #ee5a24);
            color: white;
            padding: 15px 30px;
            text-align: center;
            font-weight: 600;
            font-size: 14px;
            letter-spacing: 0.5px;
            text-transform: uppercase;
            box-shadow: inset 0 1px 0 rgba(255,255,255,0.2);
        }
        
        .alert-banner .icon {
            display: inline-block;
            margin-right: 8px;
            animation: pulse 2s infinite;
        }
        
        @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.1); }
        }
        
        .content {
            padding: 40px 30px;
            background: linear-gradient(to bottom, #ffffff, #f8fafc);
        }
        
        .intro-section {
            text-align: center;
            margin-bottom: 35px;
        }
        
        .intro-title {
            font-size: 24px;
            font-weight: 600;
            color: #2d3748;
            margin-bottom: 10px;
        }
        
        .intro-subtitle {
            font-size: 16px;
            color: #718096;
            font-weight: 400;
        }
        
        .customer-card {
            background: #ffffff;
            border-radius: 16px;
            padding: 30px;
            margin: 30px 0;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
            border: 1px solid #e2e8f0;
            position: relative;
            overflow: hidden;
        }
        
        .customer-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 4px;
            background: linear-gradient(90deg, #000080, #3b82f6);
        }
        
        .card-header {
            display: flex;
            align-items: center;
            margin-bottom: 25px;
            padding-bottom: 15px;
            border-bottom: 2px solid #f1f5f9;
        }
        
        .card-icon {
            width: 50px;
            height: 50px;
            background: linear-gradient(135deg, #000080, #1e3a8a);
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-right: 15px;
            box-shadow: 0 4px 12px rgba(0, 0, 128, 0.3);
        }
        
        .card-title {
            font-size: 22px;
            font-weight: 700;
            color: #000080;
            margin: 0;
        }
        
        .details-grid {
            display: grid;
            gap: 20px;
        }
        
        .detail-item {
            display: flex;
            align-items: flex-start;
            padding: 15px;
            background: #f8fafc;
            border-radius: 12px;
            border-left: 4px solid #000080;
            transition: all 0.3s ease;
        }
        
        .detail-item:hover {
            background: #edf2f7;
            transform: translateX(5px);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }
        
        .detail-icon {
            width: 24px;
            height: 24px;
            margin-right: 15px;
            margin-top: 2px;
            flex-shrink: 0;
        }
        
        .detail-content {
            flex: 1;
        }
        
        .detail-label {
            font-size: 12px;
            font-weight: 600;
            color: #718096;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 4px;
        }
        
        .detail-value {
            font-size: 16px;
            font-weight: 500;
            color: #2d3748;
            word-break: break-word;
        }
        
        .email-link {
            color: #1e3a8a;
            text-decoration: none;
            border-bottom: 1px solid transparent;
            transition: border-color 0.2s ease;
        }
        
        .email-link:hover {
            border-bottom-color: #1e3a8a;
        }
        
        .phone-link {
            color: #059669;
            text-decoration: none;
            font-weight: 600;
        }
        
        .message-container {
            background: linear-gradient(135deg, #f7fafc, #edf2f7);
            border-radius: 12px;
            padding: 25px;
            margin-top: 15px;
            border: 1px solid #e2e8f0;
            position: relative;
        }
        
        .message-container::before {
            content: '"';
            position: absolute;
            top: -10px;
            left: 20px;
            font-size: 60px;
            color: #000080;
            opacity: 0.2;
            font-family: Georgia, serif;
            line-height: 1;
        }
        
        .message-text {
            font-size: 16px;
            line-height: 1.7;
            color: #4a5568;
            font-style: italic;
            position: relative;
            z-index: 1;
            padding-left: 30px;
        }
        
        .priority-section {
            background: linear-gradient(135deg, #10b981, #059669);
            color: white;
            padding: 20px;
            border-radius: 12px;
            text-align: center;
            margin: 30px 0;
            box-shadow: 0 8px 20px rgba(16, 185, 129, 0.3);
        }
        
        .priority-icon {
            font-size: 24px;
            margin-bottom: 8px;
            display: block;
        }
        
        .priority-text {
            font-weight: 600;
            font-size: 16px;
            margin: 0;
        }
        
        .stats-section {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
            gap: 20px;
            margin: 30px 0;
        }
        
        .stat-card {
            background: white;
            padding: 20px;
            border-radius: 12px;
            text-align: center;
            border: 1px solid #e2e8f0;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
        }
        
        .stat-number {
            font-size: 24px;
            font-weight: 700;
            color: #000080;
            margin-bottom: 5px;
        }
        
        .stat-label {
            font-size: 12px;
            color: #718096;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        
        .footer {
            background: #1a202c;
            color: #a0aec0;
            padding: 30px;
            text-align: center;
        }
        
        .footer-content {
            max-width: 500px;
            margin: 0 auto;
        }
        
        .footer-title {
            color: white;
            font-weight: 600;
            margin-bottom: 10px;
        }
        
        .footer-text {
            font-size: 14px;
            line-height: 1.6;
            margin-bottom: 15px;
        }
        
        .footer-meta {
            font-size: 12px;
            opacity: 0.7;
            padding-top: 15px;
            border-top: 1px solid #2d3748;
        }
        
        @media (max-width: 600px) {
            body { padding: 10px; }
            .email-wrapper { border-radius: 12px; }
            .header { padding: 30px 20px; }
            .content { padding: 25px 20px; }
            .customer-card { padding: 20px; }
            .details-grid { gap: 15px; }
            .detail-item { padding: 12px; }
            .stats-section { grid-template-columns: 1fr; }
        }
    </style>
</head>
<body>
    <div class="email-wrapper">
        <div class="header">
            <div class="header-content">
                <div class="logo-section">
                    <div class="company-logo">🚛</div>
                    <h1>Alliance Cargo Solutions Inc</h1>
                    <p class="tagline">Professional Logistics & Transportation Services</p>
                </div>
            </div>
        </div>
        
        <div class="alert-banner">
            <span class="icon">🔔</span>
            New Customer Inquiry Received
        </div>
        
        <div class="content">
            <div class="intro-section">
                <h2 class="intro-title">New Contact Form Submission</h2>
                <p class="intro-subtitle">A potential customer has reached out through your website</p>
            </div>
            
            <div class="priority-section">
                <span class="priority-icon">⚡</span>
                <p class="priority-text">High Priority - Respond Within 24 Hours</p>
            </div>
            
            <div class="customer-card">
                <div class="card-header">
                    <div class="card-icon">
                        <span style="color: white; font-size: 24px;">👤</span>
                    </div>
                    <h3 class="card-title">Customer Information</h3>
                </div>
                
                <div class="details-grid">
                    <div class="detail-item">
                        <div class="detail-icon">👤</div>
                        <div class="detail-content">
                            <div class="detail-label">Full Name</div>
                            <div class="detail-value">{{from_name}}</div>
                        </div>
                    </div>
                    
                    <div class="detail-item">
                        <div class="detail-icon">📧</div>
                        <div class="detail-content">
                            <div class="detail-label">Email Address</div>
                            <div class="detail-value">
                                <a href="mailto:{{from_email}}" class="email-link">{{from_email}}</a>
                            </div>
                        </div>
                    </div>
                    
                    <div class="detail-item">
                        <div class="detail-icon">📞</div>
                        <div class="detail-content">
                            <div class="detail-label">Phone Number</div>
                            <div class="detail-value">
                                <a href="tel:{{phone}}" class="phone-link">{{phone}}</a>
                            </div>
                        </div>
                    </div>
                    
                    <div class="detail-item">
                        <div class="detail-icon">💬</div>
                        <div class="detail-content">
                            <div class="detail-label">Customer Message</div>
                            <div class="message-container">
                                <div class="message-text">{{message}}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="stats-section">
                <div class="stat-card">
                    <div class="stat-number">📅</div>
                    <div class="stat-label">Today's Date</div>
                </div>
                <div class="stat-card">
                    <div class="stat-number">⏰</div>
                    <div class="stat-label">Immediate Response</div>
                </div>
                <div class="stat-card">
                    <div class="stat-number">🎯</div>
                    <div class="stat-label">Lead Quality: High</div>
                </div>
            </div>
        </div>
        
        <div class="footer">
            <div class="footer-content">
                <h4 class="footer-title">Alliance Cargo Solutions Inc</h4>
                <p class="footer-text">
                    This email was automatically generated from your website contact form.
                    Please respond promptly to maintain excellent customer service standards.
                </p>
                <div class="footer-meta">
                    Email System | Alliance Cargo Internal Notifications
                </div>
            </div>
        </div>
    </div>
</body>
</html>
```

## 🚀 Premium Features

### **✨ Advanced Design Elements**
- **Google Fonts integration** (Inter font family)
- **Animated gradient borders** and backgrounds
- **Smooth hover animations** and transitions
- **Professional card-based layout**
- **Responsive grid system**

### **🎨 Visual Excellence**
- **Modern glassmorphism effects**
- **Subtle animations** (shimmer, pulse, rotate)
- **Professional color gradients**
- **Clean typography hierarchy**
- **Mobile-optimized responsive design**

### **📱 Enhanced Functionality**
- **Clickable email and phone links**
- **Priority indicators** with animations
- **Stats section** for quick overview
- **Professional footer** with company branding
- **Alert banner** for immediate attention

### **🔥 Key Improvements**
- **Ultra-modern design** with premium aesthetics
- **Better information hierarchy** and readability
- **Enhanced mobile responsiveness**
- **Professional animations** and micro-interactions
- **Complete branding integration**

This premium template will make your email notifications look incredibly professional and modern, perfect for Alliance Cargo's high-quality brand image!
