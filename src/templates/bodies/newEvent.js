const SENDER = "no-reply@guarnic.com";

const newEventParams = {
  Content: {
    Template: {
      TemplateName: "newEvent-es-guarnic-staging",
      TemplateData: JSON.stringify({
        organization: "Rick Development",
        division: "QA",
        description: "Esto es un ejemplo",
        // headerLogo: HERE WILL BE THE CUSTOM LOG
        scheduleInfo: {
          name: "Ejemplo con porcentaje",
          startDate: "20-03-1992",
          endDate: "21-04-1992",
          time: "12:00",
          progress: "24",
        },
        eventTypeInfo: {
          name: "Testing event type name",
          eventColor: "rgba(223, 42, 215)",
          createdAt: "2024-02-07T16:59:27.309Z",
          time: "18:30",
          createdBy: "Ricardo Sequeira",
          executions: "1/3",
        },
        // locationImage: "https://i.ibb.co/Ryj6Gx7/mapaTest.png", // after will be used;
        cancelReceiveSrc:
          "http://localhost:3000/subscriptions/notifications/unsubscribed/eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJwYXlsb2FkIjp7Im9yZ0lkIjoidW5zdWJjcmliZVJlcXVlc3Rfc2hvdWxkRGVsZXRlU3Vic2NyaWJlckFuZEFkZFN1YnNjcmliZXJEZWxldGVkIiwiZW50aXR5SWQiOiJ1bnN1YmNyaWJlUmVxdWVzdF9zaG91bGREZWxldGVTdWJzY3JpYmVyQW5kQWRkU3Vic2NyaWJlckRlbGV0ZWQiLCJ1c2VySWQiOiJ1bnN1YmNyaWJlUmVxdWVzdF9zaG91bGREZWxldGVTdWJzY3JpYmVyQW5kQWRkU3Vic2NyaWJlckRlbGV0ZWQiLCJ0eXBlIjoidW5zdWJjcmliZVJlcXVlc3Rfc2hvdWxkRGVsZXRlU3Vic2NyaWJlckFuZEFkZFN1YnNjcmliZXJEZWxldGVkIn0sImlhdCI6MTcwNDkxMjIzNX0.Wtey8M5dt-t_1BBVMROrMM5ikyf5Ip11FMJ0XmTxTyg",
        components: [
          {
            number: {
              name: "Temperatura de la Maquina less 2",
              description:
                "Temperatura aproximada de la máquina una vez finalizado el turno.",
              value: 65,
            },
          },
          {
            image: {
              name: "COPY previus images",
              description: "COPY las imagenes con alta calidad",
              srcs: [
                "https://www.almuerzodenegocios.com/wp-content/uploads/2014/02/whatsapp-logo.jpg",
                "https://www.almuerzodenegocios.com/wp-content/uploads/2014/02/whatsapp-logo.jpg",
              ],
            },
          },
          {
            toggle: {
              name: "La maquina funcionaba bien?",
              description: "Indicar si todo estaba operando correctamente",
              checked: true,
            },
          },
          {
            video: {
              name: "Videos de la maquina",
              description: "Muestre el funcionamiento y grabe al apagar",
              srcs: [
                "https://firebasestorage.googleapis.com/v0/b/guarnic-staging.appspot.com/o/organizations%2F9lemMCqFHzfDLd55Ujd1%2Fdivisions%2F7EMc53Uy4s5S8BZHfJAS%2Fevents%2Fvideos%2F1db3d1b0-2286-11ee-8e2a-2795584c2c45.mp4?alt=media&token=71a199d9-a5e1-4166-8dd0-33ab9dc90041",
                "https://firebasestorage.googleapis.com/v0/b/guarnic-staging.appspot.com/o/organizations%2F9lemMCqFHzfDLd55Ujd1%2Fdivisions%2F7EMc53Uy4s5S8BZHfJAS%2Fevents%2Fvideos%2F29357a00-82eb-11ee-a216-f34a1e0f6362.mp4?alt=media&token=67056f23-9e44-4395-aa76-0d4feabeac71",
              ],
            },
          },
          {
            text: {
              name: "Documentacion",
              description: "Esto es un ejemplo , es solo prueba",
              value:
                "Lorem Ipsum es simplemente el texto de relleno de las imprentas y archivos de texto. Lorem Ipsum ha sido el texto de relleno estándar de las industrias desde el año 1500, cuando un impresor (N. del T. persona que se dedica a la imprenta) desconocido usó una galería de textos y los mezcló de tal manera que logró hacer un libro de textos especimen. ",
            },
          },
          {
            file: {
              name: "Archivos de excel",
              description: "Prueba de precios",
              srcs: [
                "https://firebasestorage.googleapis.com/v0/b/guarnic-staging.appspot.com/o/organizations%2F9lemMCqFHzfDLd55Ujd1%2Fdivisions%2F7EMc53Uy4s5S8BZHfJAS%2Fevents%2Ffiles%2F0168fc90-24cc-11ee-a8bc-2d161cd6cce7.pdf?alt=media&token=e1ae221c-eab8-4cca-a446-008620c9467f",
              ],
            },
          },
          {
            tag: {
              name: "Tag title",
              description: "listado de cosas por hacer",
              tags: ["Ejemplo I", "Ejemplo II"],
            },
          },
          {
            select: {
              name: "Listado de herramientas",
              description: "Select Component...",
              value: "Martillo",
            },
          },
        ],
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
  newEventParams,
};
