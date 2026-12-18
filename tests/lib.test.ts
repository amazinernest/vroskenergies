import { test } from "node:test";
import assert from "node:assert/strict";
import { validateContact, isEmail, escapeHtml } from "../src/lib/validation.ts";
import { sanitizeHtml, stripTags } from "../src/lib/sanitize.ts";
import { legacyRedirects } from "../src/content/redirects.ts";

const valid = {
  fullName: "Ada Obi",
  email: "ada@example.com",
  phone: "+234 801 234 5678",
  company: "Example Ltd",
  enquiryType: "Gas sales",
  message: "We would like a quotation for LPG supply.",
  consent: true,
};

test("contact validation accepts a complete enquiry", () => {
  const { data, errors } = validateContact(valid);
  assert.ok(data);
  assert.deepEqual(errors, {});
});

test("contact validation rejects missing and malformed fields", () => {
  const { data, errors } = validateContact({ ...valid, fullName: "", email: "nope", enquiryType: "Spam", message: "hi", consent: false, phone: "abc" });
  assert.equal(data, undefined);
  for (const k of ["fullName", "email", "enquiryType", "message", "consent", "phone"]) assert.ok(errors[k as keyof typeof errors], k);
});

test("contact validation trims and caps long input", () => {
  const { data } = validateContact({ ...valid, fullName: "  Ada Obi  ", message: "x".repeat(9000) });
  assert.equal(data?.fullName, "Ada Obi");
  assert.equal(data?.message.length, 5000);
});

test("email helper", () => {
  assert.ok(isEmail("info@vroskenergies.com"));
  assert.ok(!isEmail("info@vrosk"));
  assert.equal(escapeHtml(`<a href="x">'&'</a>`), "&lt;a href=&quot;x&quot;&gt;&#39;&amp;&#39;&lt;/a&gt;");
});

test("sanitiser strips scripts, handlers and unsafe links", () => {
  const out = sanitizeHtml(`<p onclick="evil()">Hi <a href="javascript:alert(1)">x</a><script>alert(1)</script><img src="https://a.b/c.jpg" onerror="x"></p><h1>T</h1>`);
  assert.ok(!/script|onclick|onerror|javascript/i.test(out), out);
  assert.ok(out.includes("<h2>T</h2>"));
  assert.ok(out.includes('<img src="https://a.b/c.jpg" loading="lazy">'));
});

test("stripTags decodes entities", () => {
  assert.equal(stripTags("<p>Nigeria&#8217;s oil &amp; gas</p>"), "Nigeria’s oil & gas");
});

test("every legacy article URL redirects permanently into News & Insights", () => {
  const articleRedirects = legacyRedirects.filter((r) => r.destination.startsWith("/news-and-insights/"));
  assert.ok(articleRedirects.length >= 5);
  for (const r of legacyRedirects) assert.equal(r.permanent, true);
});
