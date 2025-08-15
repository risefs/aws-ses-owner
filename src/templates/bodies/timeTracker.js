const SENDER = "no-reply@guarnic.com";

const timeTrackerParams = {
  Content: {
    Template: {
      TemplateName: "time-tracker",
      TemplateData: JSON.stringify({
        title: "Alerta por falta de marcación",
        createdAt: "01/02/2025 – 08:02:17 (GMT-03:00)",
        mainInfo: [{
          label: "Desde",
          value: "noreplay@operonda.com"
        },
        {
          label: "Para",
          value: "juan.perez@trabajador.com"
        },
        {
          label: "Empleado",
          value: "Juan Pérez"
        },
        {
          label: "RUT",
          value: "12.345.678-9"
        },
        {
          label: "Horario de inicio pactado",
          value: "01/02/2025 - 08:00:00 (GMT-03:00)"
        },
        {
          label: "Ubicación",
          value: "Refinería Norte – Calle 123, Antofagasta"
        }
      ]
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
  timeTrackerParams,
};
