import { create } from 'zustand';
import { Match, MatchState, Team, Ball, MatchFormat } from '../types';

interface MatchStore extends MatchState {
  // Actions
  createMatch: (teams: [Team, Team], format: MatchFormat, venue: string) => void;
  setToss: (winner: string, decision: 'bat' | 'field') => void;
  addBall: (ball: Omit<Ball, 'id'>) => void;
  updateCurrentBatsmen: (striker: string, nonStriker: string) => void;
  updateCurrentBowler: (bowler: string) => void;
  completeInnings: () => void;
  completeMatch: () => void;
}

const createInitialMatch = (): Match => ({
  id: '',
  format: '5-over',
  teams: [] as any,
  tossWinner: '',
  tossDecision: 'bat',
  venue: '',
  date: new Date().toISOString(),
  innings: [],
  currentInnings: 0,
  status: 'not-started',
});

export const useMatchStore = create<MatchStore>((set, get) => ({
  match: createInitialMatch(),
  currentBatsmen: ['', ''],
  currentBowler: '',
  nextBowlers: [],
  fielders: [],

  createMatch: (teams, format, venue) => {
    const matchId = `match_${Date.now()}`;
    set({
      match: {
        ...createInitialMatch(),
        id: matchId,
        format,
        teams,
        venue,
        status: 'not-started',
      },
    });
  },

  setToss: (winner, decision) => {
    const { match } = get();
    set({
      match: {
        ...match,
        tossWinner: winner,
        tossDecision: decision,
        status: 'in-progress',
      },
    });
  },

  addBall: (ballData) => {
    const { match } = get();
    const ballId = `ball_${Date.now()}`;
    const newBall: Ball = { ...ballData, id: ballId };
    
    const currentInnings = match.innings[match.currentInnings];
    if (!currentInnings) return;

    // Update current over or create new one
    const currentOver = currentInnings.overs[currentInnings.overs.length - 1];
    if (!currentOver || currentOver.balls.length >= 6) {
      // Start new over
      const newOver = {
        overNumber: currentInnings.overs.length + 1,
        bowler: newBall.bowler,
        balls: [newBall],
        runs: newBall.runs,
        wickets: newBall.isWicket ? 1 : 0,
        extras: newBall.extras,
        maidenOver: false,
      };
      currentInnings.overs.push(newOver);
    } else {
      // Add to current over
      currentOver.balls.push(newBall);
      currentOver.runs += newBall.runs;
      currentOver.wickets += newBall.isWicket ? 1 : 0;
      currentOver.extras += newBall.extras;
    }

    // Update innings totals
    currentInnings.totalRuns += newBall.runs;
    if (newBall.isWicket) currentInnings.totalWickets++;
    
    set({ match: { ...match } });
  },

  updateCurrentBatsmen: (striker, nonStriker) => {
    set({ currentBatsmen: [striker, nonStriker] });
  },

  updateCurrentBowler: (bowler) => {
    set({ currentBowler: bowler });
  },

  completeInnings: () => {
    const { match } = get();
    set({
      match: {
        ...match,
        currentInnings: match.currentInnings + 1,
      },
    });
  },

  completeMatch: () => {
    const { match } = get();
    set({
      match: {
        ...match,
        status: 'completed',
      },
    });
  },
}));
