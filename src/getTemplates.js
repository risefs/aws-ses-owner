const { ListEmailTemplatesCommand } = require("@aws-sdk/client-sesv2");
const sesClient = require("./sesConfig");

async function getTemplateIdByTemplateName(templateName) {
  const params = {};
  try {
    const data = await sesClient.send(new ListEmailTemplatesCommand(params));
    console.log("entro", data);
    const templates = data.TemplatesMetadata;
    const template = templates.find(
      (template) => template.TemplateName === templateName
    );
    if (template) {
      return template.TemplateId;
    } else {
      console.log(`Template with name ${templateName} not found.`);
      return null;
    }
  } catch (err) {
    console.error("Error fetching templates:", err);
    throw err;
  }
}

module.exports = { getTemplateIdByTemplateName };
