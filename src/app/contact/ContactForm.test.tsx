// @vitest-environment jsdom
import { fireEvent, render } from "@testing-library/react";
import { expect, test, vi } from "vitest";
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
