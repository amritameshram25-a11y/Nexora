import { homeFixture } from "../data/home.fixture.js";

const apiBase = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, "");
export const isPreviewData = !apiBase;

export async function getHome({ signal } = {}) {
  if (!apiBase) return homeFixture;
  const response = await fetch(`${apiBase}/home`, {
    signal,
    headers: { Accept: "application/json" },
  });
  if (!response.ok)
    throw new Error(`Homepage request failed (${response.status}).`);
  const data = await response.json();
  if (
    !data ||
    !["promotions", "events", "games"].every((key) => Array.isArray(data[key]))
  ) {
    throw new Error(
      "Homepage response must contain promotions, events and games arrays.",
    );
  }
  return data;
}
