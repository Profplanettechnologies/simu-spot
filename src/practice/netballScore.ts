// the score sheet at a Kakamega schools netball match
type Score = { home: number; away: number };

type ScoreAction =
  | { type: 'goal'; team: 'home' | 'away' }
  | { type: 'reset' };

function scoreReducer(score: Score, action: ScoreAction): Score {
  if (action.type === 'reset') return { home: 0, away: 0 };
  if (action.team === 'home') {
    return { ...score, home: score.home + 1 };
  }
  return { ...score, away: score.away + 1 };
}

const actions: ScoreAction[] = [
  { type: 'goal', team: 'home' },
  { type: 'goal', team: 'away' },
  { type: 'goal', team: 'home' },
];

const final = actions.reduce(scoreReducer, { home: 0, away: 0 });
console.log(final);
