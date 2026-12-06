type Inquiry = {
  name?: string;
  phone?: string;
  notes?: string;
  accommodation?: string;
  arrivalDate?: string;
  departureDate?: string;
  guests?: number;
  breakfast?: boolean;
};

export function buildWhatsAppInquiryUrl(
  {
    name = "",
    phone = "",
    notes = "",
    accommodation = "",
    arrivalDate = "",
    departureDate = "",
    guests,
    breakfast = false,
  }: Inquiry,
  language: "he" | "en" = "he",
): string {
  const isEnglish = language === "en";
  const lines = [
    isEnglish
      ? "Hello Shahar and Maayan, I’d like to ask about availability and rates for a stay at Nayha."
      : "שלום שחר ומעיין, אשמח לבדוק זמינות והצעת מחיר לנופש בנייחא.",
  ];

  if (accommodation.trim()) {
    lines.push(
      `${isEnglish ? "Preferred accommodation" : "סוויטה מועדפת"}: ${accommodation.trim()}`,
    );
  }
  if (arrivalDate.trim()) {
    lines.push(`${isEnglish ? "Arrival date" : "תאריך הגעה"}: ${arrivalDate.trim()}`);
  }
  if (departureDate.trim()) {
    lines.push(`${isEnglish ? "Departure date" : "תאריך עזיבה"}: ${departureDate.trim()}`);
  }
  if (guests !== undefined) {
    lines.push(`${isEnglish ? "Number of guests" : "מספר אורחים"}: ${guests}`);
  }
  if (breakfast) {
    lines.push(
      isEnglish
        ? "Breakfast: Interested (additional fee)"
        : "ארוחת בוקר: מעוניינים בפרטים (בתוספת תשלום)",
    );
  }
  if (name.trim()) lines.push(`${isEnglish ? "Full name" : "שם מלא"}: ${name.trim()}`);
  if (phone.trim()) lines.push(`${isEnglish ? "Phone" : "טלפון"}: ${phone.trim()}`);
  if (notes.trim()) {
    lines.push(
      `${isEnglish ? "Notes or special requests" : "הערות ובקשות מיוחדות"}: ${notes.trim()}`,
    );
  }

  return `https://wa.me/972535337409?text=${encodeURIComponent(lines.join("\n"))}`;
}
