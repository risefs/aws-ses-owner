const { sendEmail } = require("./emailSender");
//TEMPLATES
const {
  newEventParams,
  scheduleEndParams,
  userInvitationParams,
  workAddressPasswordParams,
  timeTrackerParams,
} = require("./templates/index");

// SEND EMAILS
sendEmail(timeTrackerParams);

//Get template
// getTemplateIdByTemplateName("newEventReport-es-dev");
