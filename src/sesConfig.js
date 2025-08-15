// sesConfig.js
const { SESv2Client } = require("@aws-sdk/client-sesv2");

// Configuración de AWS SES
const sesClient = new SESv2Client({
  region: "us-east-1", // Reemplaza con tu región de AWS
  // Puedes añadir más configuraciones aquí, como credenciales si no estás utilizando el archivo de configuración predeterminado de AWS
});

module.exports = sesClient;
