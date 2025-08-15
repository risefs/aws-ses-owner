const SENDER = "no-reply@guarnic.com";

const workAddressPasswordParams = {
  Content: {
    Template: {
      TemplateName: "work-address-send-password-es-guarnic-staging",
      TemplateData: JSON.stringify({
        password: '5D31F'
      }),
    },
  },
  Destination: {
    ToAddresses: [
      "ricardo.sequeira@guarnic.com",
      // "nicolas.palant@guarnic.com",
      // "rodrigo.rodriguez@guarnic.com",
      // "valen.vet02@gmail.com",
      // "lp@guarnic.com",
      // "eduardoasm19@gmail.com",
    ],
  },
  FromEmailAddress: SENDER,
};

module.exports = {
  workAddressPasswordParams,
};
