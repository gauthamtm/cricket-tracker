import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { useMatchStore } from '../store/matchStore';
import { BallOutcome, DismissalType } from '../types';

const ScoringContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 350px;
  gap: ${({ theme }) => theme.spacing.lg};
  
  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const MainScoring = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};
`;

const Sidebar = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};
`;

const ScoreDisplay = styled(Card)`
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary});
  color: ${({ theme }) => theme.colors.text.inverse};
  text-align: center;
  padding: ${({ theme }) => theme.spacing.xl};
`;

const CurrentScore = styled.div`
  font-size: 3rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const MatchInfo = styled.div`
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

const ScoringPanel = styled(Card)`
  padding: ${({ theme }) => theme.spacing.lg};
`;

const ButtonGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: ${({ theme }) => theme.spacing.sm};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

const ScoreButton = styled(Button)<{ outcome: string }>`
  aspect-ratio: 1;
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  
  ${({ outcome, theme }) => {
    switch (outcome) {
      case 'four':
        return `background-color: #4CAF50; border-color: #4CAF50;`;
      case 'six':
        return `background-color: #FF9800; border-color: #FF9800;`;
      case 'wicket':
        return `background-color: #F44336; border-color: #F44336;`;
      case 'wide':
      case 'no-ball':
        return `background-color: #9C27B0; border-color: #9C27B0;`;
      default:
        return '';
    }
  }}
`;

const OverDisplay = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const BallDot = styled.div<{ outcome: BallOutcome }>`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 14px;
  
  ${({ outcome, theme }) => {
    switch (outcome) {
      case 'dot':
        return `background-color: #666; color: white;`;
      case 'four':
        return `background-color: #4CAF50; color: white;`;
      case 'six':
        return `background-color: #FF9800; color: white;`;
      case 'wicket':
        return `background-color: #F44336; color: white;`;
      case 'wide':
      case 'no-ball':
        return `background-color: #9C27B0; color: white;`;
      default:
        return `background-color: ${theme.colors.primary}; color: white;`;
    }
  }}
`;

const PlayerSelector = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.spacing.md};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

const CommentaryBox = styled.textarea`
  width: 100%;
  min-height: 80px;
  padding: ${({ theme }) => theme.spacing.sm};
  border: 2px solid ${({ theme }) => theme.colors.primary};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  resize: vertical;
  font-family: inherit;
`;

const DismissalPanel = styled.div<{ show: boolean }>`
  display: ${({ show }) => (show ? 'block' : 'none')};
  margin-top: ${({ theme }) => theme.spacing.md};
  padding: ${({ theme }) => theme.spacing.md};
  border: 2px solid ${({ theme }) => theme.colors.error};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  background-color: ${({ theme }) => theme.colors.surface};
`;

const RecentBalls = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.xs};
`;

export const BallByBallScoring: React.FC = () => {
  const { matchId } = useParams<{ matchId: string }>();
  const navigate = useNavigate();
  const { addBall, updateCurrentBatsmen, updateCurrentBowler } = useMatchStore();
  
  const [runs, setRuns] = useState(0);
  const [outcome, setOutcome] = useState<BallOutcome>('dot');
  const [extras, setExtras] = useState(0);
  const [isWicket, setIsWicket] = useState(false);
  const [dismissalType, setDismissalType] = useState<DismissalType>('bowled');
  const [dismissedPlayer, setDismissedPlayer] = useState('');
  const [fielder, setFielder] = useState('');
  const [commentary, setCommentary] = useState('');
  const [striker, setStriker] = useState('Player A');
  const [nonStriker, setNonStriker] = useState('Player B');
  const [bowler, setBowler] = useState('Bowler A');
  
  // Mock current over data
  const [currentOver, setCurrentOver] = useState<{ balls: BallOutcome[]; overNumber: number }>({
    balls: [],
    overNumber: 1
  });
  
  // Mock match state
  const [matchState, setMatchState] = useState({
    totalRuns: 0,
    totalWickets: 0,
    totalOvers: 0,
    totalBalls: 0,
    team1: 'Team A',
    team2: 'Team B',
    battingTeam: 'Team A',
    target: null as number | null
  });

  useEffect(() => {
    updateCurrentBatsmen(striker, nonStriker);
    updateCurrentBowler(bowler);
  }, [striker, nonStriker, bowler, updateCurrentBatsmen, updateCurrentBowler]);

  const handleScoreButton = (buttonOutcome: BallOutcome, buttonRuns: number) => {
    setOutcome(buttonOutcome);
    setRuns(buttonRuns);
    setIsWicket(buttonOutcome === 'wicket');
    setExtras(buttonOutcome === 'wide' || buttonOutcome === 'no-ball' ? 1 : 0);
  };

  const addBallToOver = (ballOutcome: BallOutcome) => {
    const newBalls = [...currentOver.balls, ballOutcome];
    
    if (newBalls.length >= 6 && !['wide', 'no-ball'].includes(ballOutcome)) {
      // Complete over
      setCurrentOver({ balls: [], overNumber: currentOver.overNumber + 1 });
    } else {
      setCurrentOver({ ...currentOver, balls: newBalls });
    }
  };

  const handleSubmitBall = () => {
    if (!commentary.trim()) {
      alert('Please add commentary for this ball');
      return;
    }

    // Update match state
    const newTotalRuns = matchState.totalRuns + runs + extras;
    const newTotalWickets = matchState.totalWickets + (isWicket ? 1 : 0);
    const newTotalBalls = matchState.totalBalls + (outcome !== 'wide' && outcome !== 'no-ball' ? 1 : 0);
    const newTotalOvers = Math.floor(newTotalBalls / 6);

    setMatchState({
      ...matchState,
      totalRuns: newTotalRuns,
      totalWickets: newTotalWickets,
      totalBalls: newTotalBalls,
      totalOvers: newTotalOvers
    });

    // Add ball to current over
    addBallToOver(outcome);

    // Create ball object for store
    const ballData = {
      overNumber: currentOver.overNumber,
      ballNumber: currentOver.balls.length + 1,
      bowler,
      batsman: striker,
      nonStriker,
      outcome,
      runs,
      extras,
      isWicket,
      dismissalType: isWicket ? dismissalType : undefined,
      dismissedPlayer: isWicket ? dismissedPlayer : undefined,
      fielder: isWicket && fielder ? fielder : undefined,
      commentary
    };

    addBall(ballData);

    // Reset form
    setRuns(0);
    setOutcome('dot');
    setExtras(0);
    setIsWicket(false);
    setCommentary('');
    setDismissedPlayer('');
    setFielder('');

    // Rotate strike for odd runs
    if (runs % 2 === 1) {
      setStriker(nonStriker);
      setNonStriker(striker);
    }
  };

  const getDisplayText = (ballOutcome: BallOutcome) => {
    switch (ballOutcome) {
      case 'dot': return '•';
      case 'wicket': return 'W';
      case 'wide': return 'Wd';
      case 'no-ball': return 'Nb';
      case 'four': return '4';
      case 'six': return '6';
      default: return ballOutcome;
    }
  };

  return (
    <div>
      <h1>Live Match Scoring</h1>
      
      <ScoringContainer>
        <MainScoring>
          <ScoreDisplay>
            <MatchInfo>
              <h2>{matchState.team1} vs {matchState.team2}</h2>
              <p>5-Over Match • {matchState.battingTeam} Batting</p>
            </MatchInfo>
            <CurrentScore>
              {matchState.totalRuns}/{matchState.totalWickets}
            </CurrentScore>
            <div>
              <p>Overs: {matchState.totalOvers}.{matchState.totalBalls % 6}</p>
              {matchState.target && (
                <p>Need {matchState.target - matchState.totalRuns} runs from {30 - matchState.totalBalls} balls</p>
              )}
            </div>
          </ScoreDisplay>

          <ScoringPanel>
            <h3>Score This Ball</h3>
            
            <PlayerSelector>
              <div>
                <label>Striker: </label>
                <select value={striker} onChange={(e) => setStriker(e.target.value)}>
                  <option>Player A</option>
                  <option>Player B</option>
                  <option>Player C</option>
                </select>
              </div>
              <div>
                <label>Bowler: </label>
                <select value={bowler} onChange={(e) => setBowler(e.target.value)}>
                  <option>Bowler A</option>
                  <option>Bowler B</option>
                  <option>Bowler C</option>
                </select>
              </div>
            </PlayerSelector>

            <ButtonGrid>
              <ScoreButton outcome="dot" onClick={() => handleScoreButton('dot', 0)}>
                Dot
              </ScoreButton>
              <ScoreButton outcome="single" onClick={() => handleScoreButton('single', 1)}>
                1
              </ScoreButton>
              <ScoreButton outcome="double" onClick={() => handleScoreButton('double', 2)}>
                2
              </ScoreButton>
              <ScoreButton outcome="triple" onClick={() => handleScoreButton('triple', 3)}>
                3
              </ScoreButton>
              <ScoreButton outcome="four" onClick={() => handleScoreButton('four', 4)}>
                4
              </ScoreButton>
              <ScoreButton outcome="six" onClick={() => handleScoreButton('six', 6)}>
                6
              </ScoreButton>
              <ScoreButton outcome="wide" onClick={() => handleScoreButton('wide', 1)}>
                Wide
              </ScoreButton>
              <ScoreButton outcome="no-ball" onClick={() => handleScoreButton('no-ball', 1)}>
                No Ball
              </ScoreButton>
              <ScoreButton outcome="bye" onClick={() => handleScoreButton('bye', 1)}>
                Bye
              </ScoreButton>
              <ScoreButton outcome="leg-bye" onClick={() => handleScoreButton('leg-bye', 1)}>
                Leg Bye
              </ScoreButton>
              <ScoreButton outcome="wicket" onClick={() => handleScoreButton('wicket', 0)}>
                Wicket
              </ScoreButton>
              <div></div>
            </ButtonGrid>

            <div style={{ marginBottom: '16px' }}>
              <label>Runs: </label>
              <input 
                type="number" 
                min="0" 
                max="6" 
                value={runs} 
                onChange={(e) => setRuns(parseInt(e.target.value) || 0)}
                style={{ width: '60px', marginLeft: '8px' }}
              />
            </div>

            <DismissalPanel show={isWicket}>
              <h4>Wicket Details</h4>
              <div style={{ marginBottom: '12px' }}>
                <label>Dismissal Type: </label>
                <select 
                  value={dismissalType} 
                  onChange={(e) => setDismissalType(e.target.value as DismissalType)}
                >
                  <option value="bowled">Bowled</option>
                  <option value="caught">Caught</option>
                  <option value="lbw">LBW</option>
                  <option value="run-out">Run Out</option>
                  <option value="stumped">Stumped</option>
                  <option value="hit-wicket">Hit Wicket</option>
                </select>
              </div>
              {['caught', 'run-out', 'stumped'].includes(dismissalType) && (
                <div style={{ marginBottom: '12px' }}>
                  <label>Fielder: </label>
                  <input 
                    type="text" 
                    value={fielder} 
                    onChange={(e) => setFielder(e.target.value)}
                    placeholder="Fielder name"
                  />
                </div>
              )}
            </DismissalPanel>

            <div style={{ marginBottom: '16px' }}>
              <label>Commentary:</label>
              <CommentaryBox
                value={commentary}
                onChange={(e) => setCommentary(e.target.value)}
                placeholder="Describe what happened on this ball..."
              />
            </div>

            <Button onClick={handleSubmitBall} size="lg">
              Submit Ball
            </Button>
          </ScoringPanel>
        </MainScoring>

        <Sidebar>
          <Card padding="lg">
            <h3>Current Over</h3>
            <OverDisplay>
              <span>Over {currentOver.overNumber}: </span>
              <RecentBalls>
                {currentOver.balls.map((ball, index) => (
                  <BallDot key={index} outcome={ball}>
                    {getDisplayText(ball)}
                  </BallDot>
                ))}
              </RecentBalls>
            </OverDisplay>
          </Card>

          <Card padding="lg">
            <h3>Current Partnership</h3>
            <p><strong>{striker}*</strong>: 45 (28 balls)</p>
            <p><strong>{nonStriker}</strong>: 23 (15 balls)</p>
            <p>Partnership: 68 runs (43 balls)</p>
          </Card>

          <Card padding="lg">
            <h3>Recent Overs</h3>
            <div>
              <p>Over 3: 1 4 6 2 1 • (14 runs)</p>
              <p>Over 2: • 1 2 4 1 1 (9 runs)</p>
              <p>Over 1: 4 • 6 1 • 2 (13 runs)</p>
            </div>
          </Card>

          <Card padding="lg">
            <h3>Match Controls</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <Button variant="outline" onClick={() => navigate('/setup')}>
                New Match
              </Button>
              <Button variant="secondary" onClick={() => navigate(`/summary/${matchId}`)}>
                End Match
              </Button>
            </div>
          </Card>
        </Sidebar>
      </ScoringContainer>
    </div>
  );
};
