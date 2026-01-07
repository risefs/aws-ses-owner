const { sendEmail } = require("./emailSender");
const { debugSESConfig } = require("./debugSES");

const {
  newEventParams,
  scheduleEndParams,
  userInvitationParams,
  workAddressPasswordParams,
  timeTrackerParams,
  shiftTemplateParams,
} = require("./templates/index");

async function main() {
  const senderEmail = shiftTemplateParams.FromEmailAddress;
  const recipientEmail = shiftTemplateParams.Destination.ToAddresses[0];
  const templateName = shiftTemplateParams.Content.Template.TemplateName;
  
  await debugSESConfig(senderEmail, recipientEmail, templateName);
  
  const { listTemplates } = require("./debugSES");
  await listTemplates();
  
  await sendEmail(shiftTemplateParams);
}

main().catch(console.error);

main().catch(console.error);
