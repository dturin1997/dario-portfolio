// @vitest-environment jsdom
import { expect, test, vi } from "vitest";
import { render } from "@testing-library/react";
import { Analytics } from "@vercel/analytics/next";
import { PageAnalytics } from "./PageAnalytics";

vi.mock("@vercel/analytics/next", () => ({ Analytics: vi.fn(() => null) }));

test("analytics reports only public paths and respects privacy signals", () => {
  render(<PageAnalytics paths={["/es"]} />);
  const filter = vi.mocked(Analytics).mock.calls[0][0].beforeSend!;
  const url = "https://djturin.dev/es";
  const page = { type: "pageview", url } as const;
  expect(filter({ ...page, url: url + "?q=private#contacto" })).toEqual(page);
  expect(filter({ ...page, url: url + "/unknown" })).toBeNull();
  expect(filter({ type: "event", url })).toBeNull();
  vi.stubGlobal("navigator", { doNotTrack: "1" });
  try {
    expect(filter(page)).toBeNull();
    vi.stubGlobal("navigator", { globalPrivacyControl: true });
    expect(filter(page)).toBeNull();
  } finally {
    vi.unstubAllGlobals();
  }
});
