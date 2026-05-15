const mailgun = require("mailgun.js");

const sendEmail = async options => {
  try {
    const mg = new mailgun({
      key: process.env.MAILGUN_API_KEY,
      domain: process.env.MAILGUN_DOMAIN,
    });

    const messageData = {
      from: `TaskTracker <noreply@${process.env.MAILGUN_DOMAIN}>`,
      to: options.email,
      subject: options.subject,
      text: options.message,
    };

    const response = await mg.messages.create(process.env.MAILGUN_DOMAIN, messageData);

    console.log("Email sent successfully:", response.id);
  } catch (error) {
    console.error("Mailgun error:", error);
    throw error;
  }
};

module.exports = sendEmail;
