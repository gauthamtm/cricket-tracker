import React from 'react';
import styled from 'styled-components';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

const SummaryContainer = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xl};
`;

const MatchHeader = styled(Card)`
  text-align: center;
  padding: ${({ theme }) => theme.spacing.xl};
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary});
  color: ${({ theme }) => theme.colors.text.inverse};
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: ${({ theme }) => theme.spacing.lg};
`;

const StatCard = styled(Card)`
  padding: ${({ theme }) => theme.spacing.lg};
`;

export const MatchSummary: React.FC = () => {
  const { matchId } = useParams<{ matchId: string }>();
  const navigate = useNavigate();

  return (
    <SummaryContainer>
      <MatchHeader>
        <h1>Match Summary</h1>
        <h2>Team A beat Team B by 15 runs</h2>
        <p>5-Over Match • Venue TBD • {new Date().toLocaleDateString()}</p>
      </MatchHeader>

      <StatsGrid>
        <StatCard>
          <h3>Team A - 160/4 (5.0 overs)</h3>
          <div style={{ marginTop: '16px' }}>
            <p><strong>Top Scorer:</strong> Player A - 65* (28 balls)</p>
            <p><strong>Best Strike Rate:</strong> Player B - 200.0 (25 runs off 12 balls)</p>
            <p><strong>Extras:</strong> 8 (w4, nb2, b1, lb1)</p>
          </div>
        </StatCard>

        <StatCard>
          <h3>Team B - 145/7 (5.0 overs)</h3>
          <div style={{ marginTop: '16px' }}>
            <p><strong>Top Scorer:</strong> Player C - 45 (22 balls)</p>
            <p><strong>Best Strike Rate:</strong> Player D - 166.7 (20 runs off 12 balls)</p>
            <p><strong>Extras:</strong> 12 (w6, nb3, b2, lb1)</p>
          </div>
        </StatCard>

        <StatCard>
          <h3>Best Bowling - Team A</h3>
          <div style={{ marginTop: '16px' }}>
            <p><strong>Best Figures:</strong> Bowler A - 2/18 (1.0 over)</p>
            <p><strong>Best Economy:</strong> Bowler B - 6.0 (12 runs in 2.0 overs)</p>
            <p><strong>Most Dots:</strong> Bowler A - 4 dot balls</p>
          </div>
        </StatCard>

        <StatCard>
          <h3>Best Bowling - Team B</h3>
          <div style={{ marginTop: '16px' }}>
            <p><strong>Best Figures:</strong> Bowler C - 2/22 (1.0 over)</p>
            <p><strong>Best Economy:</strong> Bowler D - 8.0 (16 runs in 2.0 overs)</p>
            <p><strong>Most Dots:</strong> Bowler C - 3 dot balls</p>
          </div>
        </StatCard>
      </StatsGrid>

      <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
        <Button variant="outline" onClick={() => navigate('/')}>
          Back to Home
        </Button>
        <Button onClick={() => navigate('/setup')}>
          New Match
        </Button>
      </div>

      <Card padding="lg">
        <h3>Match Details</h3>
        <p>Match ID: {matchId}</p>
        <p>This summary will be generated from actual match data once the scoring system is implemented.</p>
      </Card>
    </SummaryContainer>
  );
};
