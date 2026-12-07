import emailjs from "emailjs-com";
import { languages, copy } from "./translations";
export function sendCaseEvaluation(data, lang) {
    const t = copy.en;
    const type = t[5 + Number(data.type)];
    const fields = [`Language: ${languages[lang]}`, `Case type: ${type}`];
    if (data.type !== "2") {
        fields.push(`Incident date: ${data.date}`, `Incident location: ${data.location}`);
        for (const [key, index] of [
            ["injury", 10],
            ["treatment", 11],
            ["attorney", 12],
            ["police", 13],
        ]) {
            if (key === "police" && data.type !== "0") continue;
            fields.push(`${t[index]}: ${data[key]}`);
        }
    } else fields.push(`Existing attorney: ${data.attorney}`);
    fields.push(
        `Description: ${data.description || "(none)"}`,
        `Preferred contact: ${data.method}`,
        "Consent to contact and disclaimer acknowledged: Yes"
    );
    return emailjs.send(
        "service_xcaxzif",
        "template_pcpt6so",
        {
            firstName: data.fullName.trim(),
            lastName: "",
            email: data.email.trim(),
            phone: data.phone.trim(),
            subject: `Free Case Evaluation - ${type}`,
            message: fields.join("\n"),
        },
        "KYPx8ABwvhPyM-w_6"
    );
}
