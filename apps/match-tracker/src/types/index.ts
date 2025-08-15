export type MatchFormat = '5-over' | 'T20' | 'ODI' | 'Test';

export type BallOutcome = 
  | 'dot'
  | 'single'
  | 'double'
  | 'triple'
  | 'four'
  | 'six'
  | 'wide'
  | 'no-ball'
  | 'bye'
  | 'leg-bye'
  | 'wicket';

export type DismissalType = 
  | 'bowled'
  | 'caught'
  | 'lbw'
  | 'run-out'
  | 'stumped'
  | 'hit-wicket'
  | 'handled-ball'
  | 'obstructing-field'
  | 'timed-out';

export interface Player {
  id: string;
  name: string;
  role: 'batsman' | 'bowler' | 'all-rounder' | 'wicket-keeper';
  age?: number;
  battingStats: {
    runs: number;
    ballsFaced: number;
    fours: number;
    sixes: number;
    strikeRate: number;
  };
  bowlingStats: {
    overs: number;
    maidens: number;
    runs: number;
    wickets: number;
    economy: number;
  };
  fieldingStats: {
    catches: number;
    runOuts: number;
    stumpings: number;
  };
}

export interface Team {
  id: string;
  name: string;
  shortName: string;
  players: Player[];
  captain: string;
  wicketKeeper: string;
  playingXI: string[];
}

export interface Ball {
  id: string;
  overNumber: number;
  ballNumber: number;
  bowler: string;
  batsman: string;
  nonStriker: string;
  outcome: BallOutcome;
  runs: number;
  extras: number;
  isWicket: boolean;
  dismissalType?: DismissalType;
  dismissedPlayer?: string;
  fielder?: string;
  commentary: string;
}

export interface Over {
  overNumber: number;
  bowler: string;
  balls: Ball[];
  runs: number;
  wickets: number;
  extras: number;
  maidenOver: boolean;
}

export interface Innings {
  teamId: string;
  battingOrder: string[];
  overs: Over[];
  totalRuns: number;
  totalWickets: number;
  totalOvers: number;
  totalBalls: number;
  extras: {
    wides: number;
    noBalls: number;
    byes: number;
    legByes: number;
  };
  runRate: number;
  requiredRunRate?: number;
}

export interface Match {
  id: string;
  format: MatchFormat;
  teams: [Team, Team];
  tossWinner: string;
  tossDecision: 'bat' | 'field';
  venue: string;
  date: string;
  innings: Innings[];
  currentInnings: number;
  status: 'not-started' | 'in-progress' | 'completed' | 'abandoned';
  result?: {
    winner: string;
    margin: string;
    type: 'runs' | 'wickets' | 'tie' | 'no-result';
  };
  currentBall?: {
    inningsNumber: number;
    overNumber: number;
    ballNumber: number;
  };
}

export interface MatchState {
  match: Match;
  currentBatsmen: [string, string]; // [striker, non-striker]
  currentBowler: string;
  nextBowlers: string[];
  fielders: string[];
}
