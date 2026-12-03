import { useState } from "react";

const filters = [
  { id: "all", label: "Recent" },
  { id: "above", label: "At or above" },
  { id: "below", label: "Below target" },
];

function DemoHistory({ history }) {
  const [filter, setFilter] = useState("all");
  const visibleRolls = history.filter((roll) => {
    if (filter === "above") return roll.result >= roll.target;
    if (filter === "below") return roll.result < roll.target;
    return true;
  });

  return (
    <section className="demo-history" aria-labelledby="demo-history-title">
      <header className="demo-history__header">
        <h2 id="demo-history-title">Recent demo results</h2>
        <div
          className="demo-history__filters"
          role="group"
          aria-label="Filter results"
        >
          {filters.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => setFilter(id)}
              aria-pressed={filter === id}
            >
              {label}
              {id === "all" ? ` ${history.length}` : ""}
            </button>
          ))}
        </div>
      </header>

      <div className="demo-history__table-wrap">
        <table>
          <thead>
            <tr>
              <th scope="col">Roll</th>
              <th scope="col">Target</th>
              <th scope="col">Number</th>
              <th scope="col">Result</th>
            </tr>
          </thead>
          <tbody>
            {visibleRolls.length > 0 ? (
              visibleRolls.map((roll) => (
                <tr key={roll.id}>
                  <td>#{roll.id}</td>
                  <td>{roll.target}</td>
                  <td>{roll.result}</td>
                  <td>
                    {roll.result >= roll.target
                      ? "At or above target"
                      : "Below target"}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td className="demo-history__empty" colSpan="4">
                  {history.length
                    ? "No results match this filter."
                    : "Generate a number to see your demo results here."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default DemoHistory;
