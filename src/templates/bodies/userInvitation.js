const SENDER = "no-reply@guarnic.com";

const userInvitationParams = {
  Content: {
    Template: {
      TemplateName: "user-invitation-es-1611860622824",
      TemplateData: JSON.stringify({
        organization: "Rick Development",
        name: "Ricardo",
        link: "https://app.operonda.com/",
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
  userInvitationParams,
};
