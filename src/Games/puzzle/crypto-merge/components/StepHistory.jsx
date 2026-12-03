function StepHistory({ history, moves, roundOver }) {
  const visibleStep = roundOver && moves > 0 ? moves : moves + 1;
  const firstStep = Math.max(1, visibleStep - 4);
  const steps = Array.from({ length: 5 }, (_, index) => firstStep + index);

  return (
    <section className="crypto-steps" aria-label="Recent step multipliers">
      <div className="crypto-steps__list">
        {steps.map((stepNumber) => {
          const result = history.find((step) => step.step === stepNumber);
          const current = stepNumber === visibleStep && !roundOver;

          return (
            <div
              className={`crypto-steps__item${current ? " is-current" : ""}`}
              aria-current={current ? "step" : undefined}
              key={stepNumber}
            >
              <strong>Step {stepNumber}</strong>
              <small>
                {result
                  ? result.safe
                    ? `x${result.multiplier.toFixed(2)}`
                    : "Hazard"
                  : "x…"}
              </small>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default StepHistory;
