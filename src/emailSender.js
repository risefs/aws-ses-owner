// emailSender.js
const { SendEmailCommand } = require("@aws-sdk/client-sesv2");
const sesClient = require("./sesConfig");

async function sendEmail(params) {
  try {
    console.log("\n📧 Sending email with template...");
    console.log("Template Name:", params.Content?.Template?.TemplateName);
    console.log("To:", params.Destination?.ToAddresses?.join(", "));
    console.log("From:", params.FromEmailAddress);
    
    const data = await sesClient.send(new SendEmailCommand(params));
    console.log("✅ Email sent successfully!");
    console.log("MessageId:", data.MessageId);
    return data;
  } catch (err) {
    console.error("\n❌ Error sending email:");
    console.error("Error Name:", err.name);
    console.error("Error Message:", err.message);
    
    if (err.name === "MessageRejected") {
      console.error("\n⚠️  Email was rejected by SES");
      console.error("Details:", err.message);
    } else if (err.name === "NotFoundException") {
      console.error("\n⚠️  Template not found!");
      console.error("Make sure the template name is correct:", params.Content?.Template?.TemplateName);
    } else if (err.name === "BadRequestException") {
      console.error("\n⚠️  Bad request - check template data format");
      console.error("Template Data:", params.Content?.Template?.TemplateData);
    }
    
    throw err;
  }
}

module.exports = { sendEmail };