import { casinoFixture } from "../data/casino.fixture.js";

const apiBase = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, "");
export const isCasinoPreview = !apiBase;

export async function getCasinoLobby({ signal } = {}) {
  if (!apiBase) return casinoFixture;
  const response = await fetch(`${apiBase}/casino/lobby`, {
    signal,
    headers: { Accept: "application/json" },
  });
  if (!response.ok)
    throw new Error(`Casino lobby request failed (${response.status}).`);
  const data = await response.json();
  if (
    !data ||
    !Array.isArray(data.banners) ||
    !Array.isArray(data.sections) ||
    !data.sections.every(
      (section) => section.id && section.title && Array.isArray(section.games),
    )
  ) {
    throw new Error(
      "Invalid casino lobby response. Expected banners and sections with games arrays.",
    );
  }
  return data;
}
