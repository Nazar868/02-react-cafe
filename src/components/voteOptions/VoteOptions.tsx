import type { VoteType } from "../../types/votes";
import css from "./VoteOptions.module.css";

interface VoteOptionsProps {
  onVote: (type: VoteType) => void;
  onReset: () => void;
  canReset: boolean;
}

export default function VoteOptions({
  onVote,
  onReset,
  canReset,
}: VoteOptionsProps) {
  return (
    <div className={css.container}>
      <button className={`${css.button} ${css.good}`} type="button" onClick={() => onVote("good")}>
        <span aria-hidden="true">☺</span> Good
      </button>
      <button className={`${css.button} ${css.neutral}`} type="button" onClick={() => onVote("neutral")}>
        <span aria-hidden="true">◐</span> Neutral
      </button>
      <button className={`${css.button} ${css.bad}`} type="button" onClick={() => onVote("bad")}>
        <span aria-hidden="true">☹</span> Bad
      </button>
      {canReset && (
        <button className={`${css.button} ${css.reset}`} type="button" onClick={onReset}>
          Reset
        </button>
      )}
    </div>
  );
}
