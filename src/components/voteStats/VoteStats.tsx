import type { Votes } from "../../types/votes";
import css from "./VoteStats.module.css";

interface VoteStatsProps {
  votes: Votes;
  totalVotes: number;
  positiveRate: number;
}

export default function VoteStats({
  votes,
  totalVotes,
  positiveRate,
}: VoteStatsProps) {
  return (
    <div className={css.container} aria-live="polite">
      <p className={css.stat}>Good: <strong>{votes.good}</strong></p>
      <p className={css.stat}>Neutral: <strong>{votes.neutral}</strong></p>
      <p className={css.stat}>Bad: <strong>{votes.bad}</strong></p>
      <p className={`${css.stat} ${css.total}`}>Total: <strong>{totalVotes}</strong></p>
      <p className={`${css.stat} ${css.positive}`}>Positive: <strong>{positiveRate}%</strong></p>
    </div>
  );
}
