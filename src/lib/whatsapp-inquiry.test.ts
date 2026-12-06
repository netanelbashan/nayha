import { strict as assert } from "node:assert";
import { test } from "node:test";
import { buildWhatsAppInquiryUrl } from "./whatsapp-inquiry";

test("inquiries go to the hosts' WhatsApp number 0535337409", () => {
  const url = new URL(buildWhatsAppInquiryUrl({ name: "דנה", phone: "0501234567", notes: "" }));
  assert.equal(url.origin, "https://wa.me");
  assert.equal(url.pathname, "/972535337409");
});

test("WhatsApp receives the entered name, phone and notes without encoding loss", () => {
  const url = new URL(
    buildWhatsAppInquiryUrl({
      name: " דנה כהן ",
      phone: " 0501234567 ",
      notes: "חופשה זוגית & ילדים?\nתודה!",
    }),
  );
  assert.equal(
    url.searchParams.get("text"),
    [
      "שלום שחר ומעיין, אשמח לבדוק זמינות והצעת מחיר לנופש בנייחא.",
      "שם מלא: דנה כהן",
      "טלפון: 0501234567",
      "הערות ובקשות מיוחדות: חופשה זוגית & ילדים?\nתודה!",
    ].join("\n"),
  );
});

test("notes are optional", () => {
  const url = new URL(buildWhatsAppInquiryUrl({ name: "דנה", phone: "0501234567", notes: "  " }));
  assert.equal(url.searchParams.get("text")?.split("\n").length, 3);
});

test("English inquiries are handed off in English", () => {
  const url = new URL(
    buildWhatsAppInquiryUrl(
      { name: "Alex Smith", phone: "0501234567", notes: "A quiet weekend" },
      "en",
    ),
  );
  assert.equal(
    url.searchParams.get("text"),
    [
      "Hello Shahar and Maayan, I’d like to ask about availability and rates for a stay at Nayha.",
      "Full name: Alex Smith",
      "Phone: 0501234567",
      "Notes or special requests: A quiet weekend",
    ].join("\n"),
  );
});

test("booking selections are included in the WhatsApp handoff", () => {
  const url = new URL(
    buildWhatsAppInquiryUrl(
      {
        accommodation: "Suite 3",
        arrivalDate: "2026-12-10",
        departureDate: "2026-12-13",
        guests: 3,
        breakfast: true,
      },
      "en",
    ),
  );
  assert.equal(
    url.searchParams.get("text"),
    [
      "Hello Shahar and Maayan, I’d like to ask about availability and rates for a stay at Nayha.",
      "Preferred accommodation: Suite 3",
      "Arrival date: 2026-12-10",
      "Departure date: 2026-12-13",
      "Number of guests: 3",
      "Breakfast: Interested (additional fee)",
    ].join("\n"),
  );
});

test("suite-only WhatsApp inquiries omit empty contact fields", () => {
  const url = new URL(buildWhatsAppInquiryUrl({ accommodation: "Suite 1" }));
  assert.equal(
    url.searchParams.get("text"),
    "שלום שחר ומעיין, אשמח לבדוק זמינות והצעת מחיר לנופש בנייחא.\nסוויטה מועדפת: Suite 1",
  );
});
