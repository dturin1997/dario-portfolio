// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { usePathname } from "next/navigation";
import { SemiWheel } from "./SemiWheel";

vi.mock("next/navigation", () => ({
  usePathname: vi.fn(),
  useRouter: () => ({ push: vi.fn() }),
}));

afterEach(cleanup);

it.each(["desktop", "mobile"] as const)(
  "marks only the current section on the %s wheel",
  (orientation) => {
    vi.mocked(usePathname).mockReturnValue("/projects/example");
    const { rerender } = render(<SemiWheel orientation={orientation} />);
    expect(screen.getAllByRole("link")).toHaveLength(4);
    expect(screen.getByRole("link", { current: "page" }).getAttribute("href"))
      .toBe("/projects");

    vi.mocked(usePathname).mockReturnValue("/projects-other");
    rerender(<SemiWheel orientation={orientation} />);
    expect(screen.queryByRole("link", { current: "page" })).toBeNull();
  },
);
