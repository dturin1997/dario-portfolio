// @vitest-environment jsdom
import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import { ContactForm } from "./ContactForm";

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
    .mockResolvedValueOnce({ status: 403 })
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
  await view.findByText(/Verification failed/);
  expect(message.value).toBe("Hello");
  fireEvent.submit(form);
  await view.findByText(/Unable to send/);
  expect(message.value).toBe("Hello");
  fireEvent.submit(form);
  await view.findByText(/accepted for delivery/);
  expect(message.value).toBe("");
  expect(send).toHaveBeenCalledTimes(3);
  expect(send).toHaveBeenCalledWith("/api/contact", expect.objectContaining({ method: "POST" }));
});

test("shows the contact address without launching a mail app when unconfigured", () => {
  const view = render(<ContactForm />);
  expect(view.getByRole("button", { name: "Send message" }).hasAttribute("disabled")).toBe(true);
  expect(view.getByText(/dj\.turin@hotmail\.com/)).toBeTruthy();
  expect(view.queryByRole("link")).toBeNull();
});
