import { strict as assert } from "node:assert";
import { test } from "node:test";
import { buildWhatsAppInquiryUrl } from "./whatsapp-inquiry";

test("inquiries go to the hosts' WhatsApp number 0535337409", () => {
  const url = new URL(buildWhatsAppInquiryUrl({ name: "דנה", phone: "0501234567", notes: "" }));
  assert.equal(url.origin, "https://wa.me");
  assert.equal(url.pathname, "/972535337409");
});

test("WhatsApp receives the entered name, phone and notes without encoding loss", () => {
  const url = new URL(buildWhatsAppInquiryUrl({
    name: " דנה כהן ",
    phone: " 0501234567 ",
    notes: "חופשה זוגית & ילדים?\nתודה!",
  }));
  assert.equal(url.searchParams.get("text"), [
    "שלום שחר ומעיין, אשמח לבדוק זמינות והצעת מחיר לנופש בנייחא.",
    "שם מלא: דנה כהן",
    "טלפון: 0501234567",
    "הערות ובקשות מיוחדות: חופשה זוגית & ילדים?\nתודה!",
  ].join("\n"));
});

test("notes are optional", () => {
  const url = new URL(buildWhatsAppInquiryUrl({ name: "דנה", phone: "0501234567", notes: "  " }));
  assert.equal(url.searchParams.get("text")?.split("\n").length, 3);
});