const SENDER = "no-reply@guarnic.com";

function buildDailyReport({ columns, data }) {
  return {
    columns: columns.map(({ title }) => ({ title })),
    rows: data.map((row) => ({
      cells: columns.map(({ dataIndex }) => ({
        value: row[dataIndex] ?? "",
      })),
    })),
  };
}

const shiftTemplateParams = {
  Content: {
    Template: {
      TemplateName: "shifts-template-en-guarnic-staging",
      TemplateData: JSON.stringify({
        title: "Notificación de Orden de Trabajo",
        baseUrl: "app.operonda.com",
        brandUUID: "12345-abcde-67890-fghij",
        brandName: "Operonda",
        headerText: "Nueva Orden de Trabajo Asignada",
        dateSentEmail: "Lunes, 27 de Octubre de 2025 - 10:30 AM",
        supportButton: {
          label: "Rechazar modificación",
          description: "En caso de que se trate de un error o quieras rechazarla haz click en el siguiente botón.",
          url: "https://www.operonda.com/support",
        },
        groups: [
          {
            groupName: "Empleador",
            fields: [
              { fieldName: "Empleador", fieldValue: "ACME Ltda" },
              { fieldName: "RUT", fieldValue: "60.466.333-6" },
              {
                fieldName: "Ubicación de local, establecimiento o faena",
                fieldValue: "Calle 4567, Manual General",
              },
            ],
          },
          {
            groupName: "Trabajador",
            fields: [
              { fieldName: "Trabajador", fieldValue: "Juan Pérez" },
              { fieldName: "Número de cédula", fieldValue: "12.345.678-9" },
              { fieldName: "Empleado", fieldValue: "Juan Pérez" },
              { fieldName: "Rut", fieldValue: "12.345.678-9" },
              {
                fieldName: "EST, Contratista o Subcontratista",
                fieldValue: "-",
              },
              {
                fieldName: "Medio de registro",
                fieldValue: "Dispositivo móvil (App Operonda)",
              },
              {
                fieldName: "Ubicación de marcación",
                fieldValue: "Calle 123, Antofagasta",
              },
              {
                fieldName: "Hash",
                fieldValue:
                  "1e9c4f87a6ab15bf9924bd77563b5cf4f70f2f1cc8e91f8755e19a9c2cbb50e5a2",
              },
            ],
          },
        ],
        dailyReport: buildDailyReport({
          columns: [
            { dataIndex: "date", title: "Fecha" },
            { dataIndex: "employerName", title: "Empleado" },
            { dataIndex: "employerIdentifier", title: "RUT" },
            { dataIndex: "address", title: "Dirección" },
            { dataIndex: "agreedWorkingHours", title: "Horario Pactado" },
            { dataIndex: "markingJourneyHours", title: "Horario Marcado" },
            { dataIndex: "breaktime", title: "Colación Pactada" },
            { dataIndex: "actualBreakTime", title: "Colación Real" },
          ],
          data: [
            {
              date: "02-02-25",
              employerName: "Nicolas Palant",
              employerIdentifier: "12.222.333-2",
              address: "Av Cordoba",
              agreedWorkingHours: "09:00 - 18:00",
              markingJourneyHours: "09:10 - 18:02",
              breaktime: "13:00 - 14:00",
              actualBreakTime: "13:00 - 13:56",
            },
            {
              date: "03-02-25",
              employerName: "Nicolas Palant",
              employerIdentifier: "12.222.333-2",
              address: "Av Cordoba",
              agreedWorkingHours: "09:00 - 18:00",
              markingJourneyHours: "08:55 - 18:10",
              breaktime: "13:00 - 14:00",
              actualBreakTime: "13:05 - 14:00",
            },
          ],
        }),
        description:
          "Se ha creado una nueva orden de trabajo que requiere su atención inmediata. Por favor, revise los detalles y proceda con las acciones necesarias.",
        additionalInfo:
          "Para más información o consultas, puede acceder al sistema o contactar con su supervisor.",
        companyName: "Operonda Technologies",
        companyWebsite: "www.operonda.com",
        subject: "Nueva Orden de Trabajo Asignada",
      }),
    },
  },
  Destination: {
    ToAddresses: [
      "ricardo.sequeira@guarnic.com",
      // "nicolas.palant@guarnic.com",
    ],
  },
  FromEmailAddress: SENDER,
};

module.exports = {
  shiftTemplateParams,
};
