// @vitest-environment jsdom
import { render } from "@testing-library/react";
import { expect, test } from "vitest";
import { ResumePdf } from "./ResumePdf";

test("only offers viewing and download when a PDF is supplied", () => {
  const view = render(<ResumePdf />);
  expect(view.container.childElementCount).toBe(0);
  view.rerender(<ResumePdf path="/sample.pdf" />);
  expect(view.getByTitle("Resume PDF").getAttribute("src")).toBe("/sample.pdf");
  expect(view.getByText("View PDF").getAttribute("href")).toBe("/sample.pdf");
  expect(view.getByText("Download PDF").hasAttribute("download")).toBe(true);
});
