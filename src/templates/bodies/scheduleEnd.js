const SENDER = "no-reply@guarnic.com";

const scheduleEndParams = {
  Content: {
    Template: {
      TemplateName: "scheduleEnd-es-guarnic-staging",
      TemplateData: JSON.stringify({
        // headerLogo: HERE WILL BE THE CUSTOM LOG
        organization: "Rick Development",
        division: "QA",
        description: "Esto es un ejemplo",
        eventReportName: "Prueba Local - Cronograma finalizado",
        eventColor: "green",
        startDate: "20-09-2023 18:00",
        endDate: "21-09-2023 19:23",
        time: "14:46",
        progress: "44",
        usersAssigned: [
          {
            // firstName: "Ricardo",
            lastName: "Sequeira",
            email: "ricardo.sequeira@guarnic.com",
          },
          {
            firstName: "Ricardo",
            lastName: "Sequeira",
            email: "ricardo.sequeira@guarnic.com",
          },
        ],
        eventTypesSchedule: [
          {
            eventName: "Limpieza auto",
            expectedEvents: 2,
            // completedEvents: 1,
            percentageOfCompliance: 50,
          },
        ],
        eventsCreated: [
          {
            createdBy: "Nicolas",
            eventColor: "#6a5acd",
            eventType: "Limpieza",
            createdAt: "20-09-2023",
            locationType: "QR",
            // eventLink: "https://www.google.com",
          },
        ],
        cancelReceiveSrc: "sas",
      }),
    },
  },
  Destination: {
    ToAddresses: [
      "ricardo.sequeira@guarnic.com",
      // "nicolas.palant@guarnic.com",
      // "valen.vet02@gmail.com"
    ],
  },
  FromEmailAddress: SENDER,
};

module.exports = {
  scheduleEndParams,
};
