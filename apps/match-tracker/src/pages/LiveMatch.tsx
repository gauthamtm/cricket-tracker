import React from 'react';
import styled from 'styled-components';
import { useParams } from 'react-router-dom';
import { Card } from '../components/ui/Card';

const LiveContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: ${({ theme }) => theme.spacing.lg};
  
  @media (max-width: 968px) {
    grid-template-columns: 1fr;
  }
`;

const MainContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};
`;

const Sidebar = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};
`;

const ScoreCard = styled(Card)`
  padding: ${({ theme }) => theme.spacing.lg};
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary});
  color: ${({ theme }) => theme.colors.text.inverse};
`;

const Score = styled.div`
  font-size: 2.5rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  text-align: center;
`;

const MatchInfo = styled.div`
  text-align: center;
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

export const LiveMatch: React.FC = () => {
  const { matchId } = useParams<{ matchId: string }>();

  return (
    <div>
      <h1>Live Match</h1>
      
      <LiveContainer>
        <MainContent>
          <ScoreCard>
            <MatchInfo>
              <h2>Team A vs Team B</h2>
              <p>5-Over Match • Venue TBD</p>
            </MatchInfo>
            <Score>
              145/3 (4.2 overs)
            </Score>
            <div style={{ textAlign: 'center', marginTop: '16px' }}>
              <p>Run Rate: 8.5 • Required: 9.2</p>
            </div>
          </ScoreCard>

          <Card padding="lg">
            <h3>Ball by Ball Commentary</h3>
            <p>This will show the live ball-by-ball commentary and scoring interface.</p>
            <p>Match ID: {matchId}</p>
          </Card>
        </MainContent>

        <Sidebar>
          <Card padding="lg">
            <h3>Current Partnership</h3>
            <p>Player A: 45* (28)</p>
            <p>Player B: 23* (15)</p>
            <p>Partnership: 68 runs (43 balls)</p>
          </Card>

          <Card padding="lg">
            <h3>Recent Overs</h3>
            <p>Over 4: 1 4 6 2 1 .</p>
            <p>Over 3: . 1 2 4 1 1</p>
            <p>Over 2: 4 . 6 1 . 2</p>
          </Card>
        </Sidebar>
      </LiveContainer>
    </div>
  );
};
