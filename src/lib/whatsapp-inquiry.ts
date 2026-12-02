type Inquiry = {
  name: string;
  phone: string;
  notes: string;
};

export function buildWhatsAppInquiryUrl({ name, phone, notes }: Inquiry): string {
  const message = [
    "שלום שחר ומעיין, אשמח לבדוק זמינות והצעת מחיר לנופש בנייחא.",
    `שם מלא: ${name.trim()}`,
    `טלפון: ${phone.trim()}`,
    ...(notes.trim() ? [`הערות ובקשות מיוחדות: ${notes.trim()}`] : []),
  ].join("\n");

  return `https://wa.me/972535337409?text=${encodeURIComponent(message)}`;
}