import { tokenFixture } from "../data/token.fixture.js";
// Replace the fixture with a validated GET /token/overview response when the backend is ready.
export async function getTokenOverview({ signal } = {}) {
  if (signal?.aborted) throw new DOMException("Aborted", "AbortError");
  return tokenFixture;
}
