// @vitest-environment jsdom
import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import { ContactForm, emailDraft } from "./ContactForm";

vi.mock("next/script", () => ({ default: () => null }));

test("keeps the draft when verification is incomplete", () => {
  const view = render(<ContactForm siteKey="fixture" />);
  const message = view.getByLabelText("Message") as HTMLTextAreaElement;
  fireEvent.change(message, { target: { value: "Hello" } });
  fireEvent.submit(view.getByRole("form"));
  expect(view.getByRole("status").textContent).toMatch(/verification/);
  expect(message.value).toBe("Hello");
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

test("preserves the draft on delivery failure and clears it on acceptance", async () => {
  const send = vi.fn()
    .mockResolvedValueOnce({ status: 502 })
    .mockResolvedValueOnce({ status: 202 });
  vi.stubGlobal("fetch", send);
  const view = render(<ContactForm siteKey="fixture" />);
  const form = view.getByRole("form");
  const message = view.getByLabelText("Message") as HTMLTextAreaElement;
  const token = document.createElement("input");
  token.type = "hidden";
  token.name = "cf-turnstile-response";
  token.value = "fixture";
  form.append(token);
  fireEvent.change(message, { target: { value: "Hello" } });
  fireEvent.submit(form);
  await view.findByText(/Unable to send/);
  expect(message.value).toBe("Hello");
  fireEvent.submit(form);
  await view.findByText(/accepted for delivery/);
  expect(message.value).toBe("");
  expect(send).toHaveBeenCalledTimes(2);
});

test("email drafts preserve punctuation and line breaks without adding recipients", () => {
  const data = new FormData();
  expect(emailDraft(data)).toBeNull();
  data.set("name", "José");
  data.set("email", "test+one@example.org");
  data.set("message", "Hello!\nC# & SQL");
  data.set("subject", "Work & projects?");
  const draft = new URL(emailDraft(data)!);
  expect(draft.protocol).toBe("mailto:");
  expect(draft.pathname).toBe("dj.turin@hotmail.com");
  expect(draft.searchParams.get("subject")).toBe("Work & projects?");
  expect(draft.searchParams.get("body")).toBe("Hello!\r\nC# & SQL\r\n\r\nJosé\r\ntest+one@example.org");
});
