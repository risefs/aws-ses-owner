// emailSender.js
const { SendEmailCommand } = require("@aws-sdk/client-sesv2");
const sesClient = require("./sesConfig");

async function sendEmail(params) {
  try {
    const data = await sesClient.send(new SendEmailCommand(params));
    console.log("Email sent successfully:", data);
    return data;
  } catch (err) {
    console.error("Error sending email:", err);
    throw err;
  }
}

module.exports = { sendEmail };
