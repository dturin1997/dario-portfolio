// @vitest-environment jsdom
import { render } from "@testing-library/react";
import { expect, test } from "vitest";
import { SectionHeading } from "./SectionHeading";

test("exposes the title as the page heading and omits empty copy", () => {
  const view = render(<SectionHeading title="Projects" />);
  expect(view.getByRole("heading", { level: 1 }).textContent).toBe("Projects");
  expect(view.queryByRole("paragraph")).toBeNull();
});
