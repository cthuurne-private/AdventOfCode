/* ---------------------------------------------------------------------------
   Shared data-source switch for Advent of Code (all years).

   Lets a puzzle page run on either the real puzzle input or the worked example, chosen with a toggle in the page header. 
   The choice lives in the URL(`?data=sample` or `?data=puzzle`), so it survives a reload by the watcher / live-server. 
   Without a `data` parameter the page uses the puzzle input.

   Usage from a challenge (src/<year>/challenges/challengeN/challengeN.ts):
      import { chooseDataLocation } from "../../../lib/datasource.js";
      await loadData(chooseDataLocation(dataLocation, sampledataLocation));
--------------------------------------------------------------------------- */

export type DataSource = "puzzle" | "sample";

const PARAM = "data";
const DEFAULT_SOURCE: DataSource = "puzzle";

/** The data source requested in the page URL (`?data=sample`), or the default. */
export function currentDataSource(): DataSource {
  const value = new URLSearchParams(window.location.search).get(PARAM);
  return value === "sample" || value === "puzzle" ? value : DEFAULT_SOURCE;
}

/**
 * Pick the file to load for the data source in the URL, and show the
 * puzzle/sample toggle in the page header.
 *
 * @param puzzleLocation - Path to the real input (data.txt), relative to the HTML page.
 * @param sampleLocation - Path to the worked example (sampledata.txt), relative to the HTML page.
 * @returns The path of the chosen file, ready to pass to `loadData`.
 */
export function chooseDataLocation(puzzleLocation: string, sampleLocation: string): string {
  const source = currentDataSource();
  renderToggle(source);
  console.log(`Data source: ${source}`);
  return source === "sample" ? sampleLocation : puzzleLocation;
}

/** Add the toggle (two links that reload the page with `?data=...`) to the header. */
function renderToggle(active: DataSource): void {
  const toggle = document.createElement("nav");
  toggle.className = "data-toggle";
  toggle.setAttribute("aria-label", "Data source");

  const options: [DataSource, string][] = [
    ["puzzle", "Puzzle data"],
    ["sample", "Sample data"],
  ];
  for (const [source, label] of options) {
    const link = document.createElement("a");
    const url = new URL(window.location.href);
    url.searchParams.set(PARAM, source);
    link.href = url.search;
    link.textContent = label;
    if (source === active) {
      link.className = "active";
      link.setAttribute("aria-current", "true");
    }
    toggle.append(link);
  }

  const host = document.querySelector("header") ?? document.querySelector("main") ?? document.body;
  host.append(toggle);
}
