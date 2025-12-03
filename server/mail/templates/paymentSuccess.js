// ====================================================================
// Refactored mail/templates/paymentSuccess (Simplified signature)
// ====================================================================

/**
 * @function paymentSuccess
 * @description Generates the HTML content for the payment success email template.
 * @param {number} amount - The total amount paid (in Rupees).
 * @param {string} paymentId - The payment gateway ID (Razorpay).
 * @param {string} orderId - The unique ID for the order.
 * @param {string} name - The user's first name.
 * @returns {string} The complete HTML template string.
 */
exports.paymentSuccess = (amount, paymentId, orderId, name) => {
  return `
    <!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Payment Success Confirmation</title>
    <style>
      body {
        background-color: #ffffff;
        font-family: Arial, sans-serif;
        font-size: 16px;
        line-height: 1.4;
        color: #333333;
        margin: 0;
        padding: 0;
      }

      .container {
        max-width: 600px;
        margin: 0 auto;
        padding: 20px;
        text-align: center;
        background-color: #f9f9f9;
      }

      .logo {
        /* max-width: 200px;
        margin-bottom: 20px;
        background-color: #ffffff;
        padding: 12px; */

        max-width: 200px;
        margin-bottom: 20px;
        background-color: #ffdf3f;
        padding: 12px;
        border-radius: 8px;
      }

      .message {
        font-size: 18px;
        font-weight: bold;
        margin-bottom: 20px;
      }

      .body {
        font-size: 16px;
        margin-bottom: 20px;
        background-color: #ffffff;
        padding: 12px;
      }

      .user {
        font-weight: bold;
      }

      .cta {
        display: inline-block;
        padding: 10px 20px;
        background-color: #ffd60a;
        color: #000000;
        text-decoration: none;
        border-radius: 5px;
        font-size: 16px;
        font-weight: bold;
        margin-top: 20px;
      }

      .support {
        font-size: 14px;
        color: #999999;
        margin-top: 20px;
      }

      .highlight {
        font-weight: bold;
      }
    </style>
  </head>
  <body>
    <div class="container">
      <a href="https://github.com/palaksatija123"
        ><img
          class="logo"
          src="https://i.ibb.co/ds6RzBPq/Study-Notion-Dark.png"
          alt="StudyNotion Logo"
      /></a>
      <div class="message">
        Your payment of ₹${amount} has been successfully received.
      </div>
      <div class="body">
        <p class="user">Dear ${name},</p>
        <p>
          Thank you for purchasing the course. Your payment of ₹${amount} has
          been successfully received.
        </p>
        <p>
          Your payment ID is <span class="highlight">${paymentId}</span> and
          your order ID is <span class="highlight">${orderId}</span>.
        </p>
      </div>
      <div class="support">
        If you have any questions or need assistance, please feel free to reach
        out to us at
        <a href="mailto:palaksatija1330@gmail.com"
          >palaksatija1330@gmail.com</a
        >. We are here to help!
      </div>
    </div>
  </body>
</html>
  `;
};
