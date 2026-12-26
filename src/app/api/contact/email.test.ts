import { expect, test } from "vitest";
import { formatInquiry } from "./email";

test("preserves paragraphs and treats visitor markup as text in every field", () => {
  const message = "HiHi,\r\n\r\nR&D <img src=x>\nThanks!";
  const mail = formatInquiry({
    name: "Ana <b>Lee</b>",
    subject: "Work & <design>",
    email: "ana+work@example.org",
    message,
  });

  expect(mail.subject).toBe("Portfolio inquiry — Work & <design>");
  expect(mail.text).toBe(`Name: Ana <b>Lee</b>\nEmail: ana+work@example.org\n\n${message}`);
  expect(mail.html).toContain("Ana &lt;b&gt;Lee&lt;/b&gt;");
  expect(mail.html).toContain("Work &amp; &lt;design&gt;");
  expect(mail.html).toContain("HiHi,<br><br>R&amp;D &lt;img src=x&gt;<br>Thanks!");
  expect(mail.html).not.toContain("<img");
});
