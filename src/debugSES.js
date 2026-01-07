// debugSES.js
const { 
    GetAccountCommand,
    GetEmailIdentityCommand,
    ListEmailTemplatesCommand,
    GetEmailTemplateCommand
  } = require("@aws-sdk/client-sesv2");
  const sesClient = require("./sesConfig");
  
  function extractDomain(email) {
    return email.split('@')[1];
  }
  
  async function checkAccountStatus() {
    try {
      const command = new GetAccountCommand({});
      const account = await sesClient.send(command);
      
      console.log("\n=== SES Account Status ===");
      console.log("Production Access Enabled:", account.ProductionAccessEnabled);
      console.log("Sending Enabled:", account.SendingEnabled);
      console.log("Dedicated IP AutoWarmup Enabled:", account.DedicatedIpAutoWarmupEnabled);
      console.log("Enforcement Status:", account.EnforcementStatus);
      console.log("Account Sending Quota:", account.SendQuota?.Max24HourSend);
      console.log("Sent Last 24h:", account.SendQuota?.SentLast24Hours);
      console.log("Max Send Rate:", account.SendQuota?.MaxSendRate);
      
      if (!account.ProductionAccessEnabled) {
        console.log("\n⚠️  WARNING: Account is in SANDBOX mode!");
        console.log("   You can only send to verified email addresses.");
      }
      
      return account;
    } catch (err) {
      console.error("Error checking account status:", err.message);
      throw err;
    }
  }
  
  async function checkEmailIdentity(emailAddress) {
    try {
      const command = new GetEmailIdentityCommand({ EmailIdentity: emailAddress });
      const identity = await sesClient.send(command);
      
      console.log(`\n=== Email Identity: ${emailAddress} ===`);
      console.log("Verification Status:", identity.VerificationStatus);
      console.log("Identity Type:", identity.IdentityType);
      console.log("Verified For Sending:", identity.VerifiedForSendingStatus);
      
      if (identity.VerificationStatus !== "SUCCESS") {
        console.log(`\n⚠️  WARNING: ${emailAddress} is NOT verified!`);
        console.log("   Status:", identity.VerificationStatus);
      } else {
        console.log(`✅ ${emailAddress} is verified`);
      }
      
      return identity;
    } catch (err) {
      if (err.name === "NotFoundException") {
        console.log(`\n⚠️  ${emailAddress} is NOT found as individual identity`);
        console.log("   (This is OK if the domain is verified)");
        return null;
      } else {
        console.error(`Error checking identity ${emailAddress}:`, err.message);
        return null;
      }
    }
  }
  
  async function checkDomainIdentity(domain) {
    try {
      const command = new GetEmailIdentityCommand({ EmailIdentity: domain });
      const identity = await sesClient.send(command);
      
      console.log(`\n=== Domain Identity: ${domain} ===`);
      console.log("Verification Status:", identity.VerificationStatus);
      console.log("Identity Type:", identity.IdentityType);
      console.log("Verified For Sending:", identity.VerifiedForSendingStatus);
      
      if (identity.VerificationStatus === "SUCCESS") {
        console.log(`✅ Domain ${domain} is verified - you can send from any email @${domain}`);
        return true;
      } else {
        console.log(`⚠️  Domain ${domain} verification status: ${identity.VerificationStatus}`);
        return false;
      }
    } catch (err) {
      if (err.name === "NotFoundException") {
        console.log(`\n❌ Domain ${domain} is NOT verified in SES`);
        return false;
      } else {
        console.error(`Error checking domain ${domain}:`, err.message);
        return false;
      }
    }
  }
  
  async function checkTemplate(templateName) {
    try {
      const command = new GetEmailTemplateCommand({ TemplateName: templateName });
      const template = await sesClient.send(command);
      
      console.log(`\n=== Template: ${templateName} ===`);
      console.log("Template exists: ✅");
      console.log("Created Timestamp:", template.TemplateContent?.CreatedTimestamp);
      
      return template;
    } catch (err) {
      if (err.name === "NotFoundException") {
        console.log(`\n❌ Template "${templateName}" NOT found in SES`);
      } else {
        console.error(`Error checking template ${templateName}:`, err.message);
      }
      return null;
    }
  }
  
  async function listTemplates() {
    try {
      const command = new ListEmailTemplatesCommand({});
      const response = await sesClient.send(command);
      
      console.log("\n=== Available Templates ===");
      if (response.TemplatesMetadata && response.TemplatesMetadata.length > 0) {
        response.TemplatesMetadata.forEach(template => {
          console.log(`- ${template.TemplateName} (Created: ${template.CreatedTimestamp})`);
        });
      } else {
        console.log("No templates found");
      }
      
      return response;
    } catch (err) {
      console.error("Error listing templates:", err.message);
      throw err;
    }
  }
  
  async function debugSESConfig(senderEmail, recipientEmail, templateName) {
    console.log("\n🔍 Debugging SES Configuration...\n");
    
    try {
      await checkAccountStatus();
      
      const senderDomain = extractDomain(senderEmail);
      const recipientDomain = extractDomain(recipientEmail);
      
      const senderIdentity = await checkEmailIdentity(senderEmail);
      if (!senderIdentity) {
        await checkDomainIdentity(senderDomain);
      }
      
      const recipientIdentity = await checkEmailIdentity(recipientEmail);
      if (!recipientIdentity && recipientDomain !== senderDomain) {
        await checkDomainIdentity(recipientDomain);
      }
      
      await checkTemplate(templateName);
      
      console.log("\n✅ Debug check complete!");
    } catch (err) {
      console.error("\n❌ Debug check failed:", err.message);
    }
  }
  
  module.exports = {
    checkAccountStatus,
    checkEmailIdentity,
    checkDomainIdentity,
    checkTemplate,
    listTemplates,
    debugSESConfig
  };