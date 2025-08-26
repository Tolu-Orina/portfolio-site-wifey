import boto3
import json
import os
from datetime import datetime

# AWS SES Configuration
ses = boto3.client('ses')

# Configuration - Update these with Blessing's details
SENDER_EMAIL = 'no-reply@blessingojugbeli.com'  # Replace with your verified SES email
RECIPIENT_EMAIL = 'blessynojugbeli@gmail.com'  # Blessing's email

def create_html_email(name, email, subject, message):
    """
    Create a beautifully formatted HTML email for Blessing's portfolio
    """
    html_body = f"""
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Portfolio Contact - Blessing Ojugbeli</title>
        <style>
            body {{
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                line-height: 1.6;
                color: #333;
                margin: 0;
                padding: 0;
                background-color: #f4f4f4;
            }}
            .container {{
                max-width: 600px;
                margin: 20px auto;
                background: white;
                border-radius: 10px;
                overflow: hidden;
                box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            }}
            .header {{
                background: linear-gradient(135deg, #0ea5e9, #d946ef);
                color: white;
                padding: 30px;
                text-align: center;
            }}
            .header h1 {{
                margin: 0;
                font-size: 28px;
                font-weight: 600;
            }}
            .header p {{
                margin: 10px 0 0 0;
                opacity: 0.9;
                font-size: 16px;
            }}
            .content {{
                padding: 30px;
            }}
            .field {{
                margin-bottom: 20px;
            }}
            .label {{
                font-weight: 600;
                color: #555;
                font-size: 14px;
                text-transform: uppercase;
                letter-spacing: 0.5px;
                margin-bottom: 5px;
            }}
            .value {{
                background: #f8f9fa;
                padding: 15px;
                border-radius: 6px;
                border-left: 4px solid #0ea5e9;
                font-size: 16px;
                line-height: 1.5;
            }}
            .footer {{
                background: #f8f9fa;
                padding: 20px 30px;
                text-align: center;
                border-top: 1px solid #e9ecef;
            }}
            .footer p {{
                margin: 5px 0;
                font-size: 12px;
                color: #6c757d;
            }}
            .icon {{
                display: inline-block;
                margin-right: 8px;
            }}
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>🎯 New Portfolio Contact</h1>
                <p>Blessing Ojugbeli - Product Manager Portfolio</p>
            </div>
            <div class="content">
                <div class="field">
                    <div class="label"><span class="icon">👤</span>Name</div>
                    <div class="value">{name}</div>
                </div>
                <div class="field">
                    <div class="label"><span class="icon">📧</span>Email</div>
                    <div class="value">{email}</div>
                </div>
                <div class="field">
                    <div class="label"><span class="icon">📝</span>Subject</div>
                    <div class="value">{subject}</div>
                </div>
                <div class="field">
                    <div class="label"><span class="icon">💬</span>Message</div>
                    <div class="value">{message.replace(chr(10), '<br>')}</div>
                </div>
            </div>
            <div class="footer">
                <p><span class="icon">📅</span>Sent on: {datetime.now().strftime('%B %d, %Y at %I:%M %p')}</p>
                <p><span class="icon">🌐</span>Source: Blessing Ojugbeli Portfolio Contact Form</p>
            </div>
        </div>
    </body>
    </html>
    """
    return html_body

def create_text_email(name, email, subject, message):
    """
    Create a plain text version of the email
    """
    text_body = f"""
New Portfolio Contact Form Submission - Blessing Ojugbeli
=======================================================

Name: {name}
Email: {email}
Subject: {subject}

Message:
{message}

Sent on: {datetime.now().strftime('%B %d, %Y at %I:%M %p')}
Source: Blessing Ojugbeli Portfolio Contact Form
    """
    return text_body

def send_contact_email(name, email, subject, message):
    """
    Send contact form email using AWS SES
    """
    try:
        # Create email content
        html_body = create_html_email(name, email, subject, message)
        text_body = create_text_email(name, email, subject, message)
        
        # Send email using SES
        response = ses.send_email(
            Source=SENDER_EMAIL,
            Destination={
                'ToAddresses': [RECIPIENT_EMAIL]
            },
            Message={
                'Subject': {
                    'Data': f'Portfolio Contact: {subject}',
                    'Charset': 'UTF-8'
                },
                'Body': {
                    'Html': {
                        'Data': html_body,
                        'Charset': 'UTF-8'
                    },
                    'Text': {
                        'Data': text_body,
                        'Charset': 'UTF-8'
                    }
                }
            }
        )
        
        print(f"✅ Email sent successfully: {response['MessageId']}")
        return True
        
    except Exception as e:
        print(f"❌ Error sending email: {str(e)}")
        return False

def lambda_handler(event, context):
    """
    AWS Lambda function to handle API Gateway requests for Blessing's portfolio
    """
    try:
        print(f"Received event: {json.dumps(event)}")
        
        # Handle API Gateway event
        if 'body' in event:
            # Parse the request body from API Gateway
            body = json.loads(event['body'])
        else:
            # Direct Lambda invocation
            body = event
        
        # Extract form data
        name = body.get('name')
        email = body.get('email')
        subject = body.get('subject')
        message = body.get('message')
        
        # Validate required fields
        if not all([name, email, subject, message]):
            return {
                'statusCode': 400,
                'headers': {
                    'Content-Type': 'application/json',
                    'Access-Control-Allow-Origin': '*',
                    'Access-Control-Allow-Headers': 'Content-Type',
                    'Access-Control-Allow-Methods': 'POST, OPTIONS'
                },
                'body': json.dumps({
                    'error': 'All fields are required',
                    'received': {name, email, subject, message}
                })
            }
        
        # Send email
        success = send_contact_email(name, email, subject, message)
        
        if success:
            return {
                'statusCode': 200,
                'headers': {
                    'Content-Type': 'application/json',
                    'Access-Control-Allow-Origin': '*',
                    'Access-Control-Allow-Headers': 'Content-Type',
                    'Access-Control-Allow-Methods': 'POST, OPTIONS'
                },
                'body': json.dumps({
                    'message': 'Email sent successfully',
                    'timestamp': datetime.now().isoformat()
                })
            }
        else:
            return {
                'statusCode': 500,
                'headers': {
                    'Content-Type': 'application/json',
                    'Access-Control-Allow-Origin': '*',
                    'Access-Control-Allow-Headers': 'Content-Type',
                    'Access-Control-Allow-Methods': 'POST, OPTIONS'
                },
                'body': json.dumps({
                    'error': 'Failed to send email'
                })
            }
            
    except Exception as e:
        print(f"❌ Error processing request: {str(e)}")
        return {
            'statusCode': 500,
            'headers': {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Headers': 'Content-Type',
                'Access-Control-Allow-Methods': 'POST, OPTIONS'
            },
            'body': json.dumps({
                'error': 'Internal server error',
                'details': str(e)
            })
        }

# Test function for local development
def test_lambda():
    """
    Test the Lambda function locally
    """
    test_event = {
        "name": "John Doe",
        "email": "john.doe@example.com",
        "subject": "Product Management Opportunity",
        "message": "Hi Blessing,\n\nI'm impressed with your portfolio and experience in product management. I have a project that could benefit from your expertise in agile methodologies and team leadership.\n\nCould we schedule a call to discuss this opportunity?\n\nBest regards,\nJohn",
        "timestamp": "2024-01-15T10:30:00Z",
        "source": "Blessing Ojugbeli Portfolio Contact Form"
    }
    
    result = lambda_handler(test_event, None)
    print(f"Lambda result: {json.dumps(result, indent=2)}")

if __name__ == "__main__":
    test_lambda()
