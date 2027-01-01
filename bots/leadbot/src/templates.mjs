/** Draft replies. Nothing here is sent without approval. No prices or arrival promises. */
const PHONE = "(866) 627-7889";

/** Letters only, so a form field can't smuggle links or text into a reply. */
export function firstName(name) {
  const first = String(name || "").trim().split(/\s+/)[0] || "";
  return /^[\p{L}'’-]{1,30}$/u.test(first) ? first : "";
}

const EN = {
  service: ["Your service request", "We have your service request. If equipment is down right now, call " + PHONE + " so we can get moving. Otherwise, reply with the make and model, what it is doing, and a photo of the data plate if you can."],
  plan: ["Your maintenance plan quote", "Thank you for asking about preventive maintenance. To prepare a quote, please send a list of the equipment to cover and the number of locations."],
  monitoring: ["Equipment monitoring", "Thank you for asking about monitoring. Tell us how many walk-ins, reach-ins and freezers you run and the best time to talk."],
  wine: ["Your wine cooler quote", "Thank you for asking about a wine cooler. Tell us how many bottles you need to hold, the temperature zones and where the unit will go."]
};
const ES = {
  service: ["Su solicitud de servicio", "Recibimos su solicitud de servicio. Si el equipo está dañado ahora, llame al " + PHONE + ". Si no, responda con la marca y el modelo, qué está pasando y, si puede, una foto de la placa de datos."],
  plan: ["Su cotización de mantenimiento", "Gracias por preguntar sobre el mantenimiento preventivo. Para preparar la cotización, envíenos la lista de equipos y el número de locales."],
  monitoring: ["Monitoreo de equipos", "Gracias por preguntar sobre el monitoreo. Díganos cuántas cámaras, refrigeradores y congeladores tiene y cuándo podemos hablar."],
  wine: ["Su cotización de vinoteca", "Gracias por preguntar sobre una vinoteca. Díganos cuántas botellas, las zonas de temperatura y dónde irá el equipo."]
};

export function buildReply({ topic, name, lang }) {
  const es = lang === "es";
  const [subject, text] = (es ? ES : EN)[topic] || (es ? ES : EN).service;
  const first = firstName(name);
  const hello = es ? `Hola${first ? " " + first : ""},` : `Hi ${first || "there"},`;
  const trust = es ? "Con licencia, certificados por el fabricante y asegurados." : "Licensed, Manufacturer Certified & Insured.";
  return { subject, body: [hello, text, trust, `Restaurant Repair USA\n${PHONE}`].join("\n\n") };
}
