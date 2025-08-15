import React, { useState } from 'react';
import styled from 'styled-components';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { Input } from './ui/Input';
import { Player } from '../types';

const PlayerManagementContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};
`;

const TeamSection = styled(Card)`
  padding: ${({ theme }) => theme.spacing.lg};
`;

const PlayerGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: ${({ theme }) => theme.spacing.md};
  margin-top: ${({ theme }) => theme.spacing.md};
`;

const PlayerCard = styled(Card)`
  padding: ${({ theme }) => theme.spacing.md};
  border: 2px solid ${({ theme }) => theme.colors.primary};
  position: relative;
`;

const SelectedPlayerCard = styled(PlayerCard)`
  background-color: ${({ theme }) => theme.colors.background};
  border-color: ${({ theme }) => theme.colors.secondary};
`;

const RemoveButton = styled(Button)`
  position: absolute;
  top: ${({ theme }) => theme.spacing.xs};
  right: ${({ theme }) => theme.spacing.xs};
  padding: ${({ theme }) => theme.spacing.xs};
  min-width: auto;
  width: 24px;
  height: 24px;
  border-radius: 50%;
`;

const PlayerForm = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: ${({ theme }) => theme.spacing.md};
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const PlayerPoolSection = styled.div`
  margin-top: ${({ theme }) => theme.spacing.lg};
`;

const PlayerPool = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: ${({ theme }) => theme.spacing.sm};
  max-height: 300px;
  overflow-y: auto;
  border: 1px solid ${({ theme }) => theme.colors.primary};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  padding: ${({ theme }) => theme.spacing.md};
`;

const PoolPlayerCard = styled.div`
  background-color: ${({ theme }) => theme.colors.surface};
  padding: ${({ theme }) => theme.spacing.sm};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  box-shadow: ${({ theme }) => theme.shadows.sm};
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadows.md};
  }
`;

interface PlayerManagementProps {
  teamName: string;
  players: Player[];
  onPlayersChange: (players: Player[]) => void;
}

// Pre-existing player pool
const PLAYER_POOL: Player[] = [
  {
    id: 'p1',
    name: 'Virat Kohli',
    role: 'batsman',
    age: 35,
    battingStats: { runs: 12000, ballsFaced: 8500, fours: 1200, sixes: 250, strikeRate: 141.2 },
    bowlingStats: { overs: 0, maidens: 0, runs: 0, wickets: 0, economy: 0 },
    fieldingStats: { catches: 120, runOuts: 15, stumpings: 0 }
  },
  {
    id: 'p2',
    name: 'Rohit Sharma',
    role: 'batsman',
    age: 37,
    battingStats: { runs: 10000, ballsFaced: 7200, fours: 1000, sixes: 400, strikeRate: 138.9 },
    bowlingStats: { overs: 5, maidens: 0, runs: 45, wickets: 1, economy: 9.0 },
    fieldingStats: { catches: 80, runOuts: 10, stumpings: 0 }
  },
  {
    id: 'p3',
    name: 'Jasprit Bumrah',
    role: 'bowler',
    age: 30,
    battingStats: { runs: 150, ballsFaced: 200, fours: 10, sixes: 5, strikeRate: 75.0 },
    bowlingStats: { overs: 500, maidens: 80, runs: 3200, wickets: 180, economy: 6.4 },
    fieldingStats: { catches: 25, runOuts: 5, stumpings: 0 }
  },
  {
    id: 'p4',
    name: 'MS Dhoni',
    role: 'wicket-keeper',
    age: 43,
    battingStats: { runs: 8000, ballsFaced: 6500, fours: 600, sixes: 200, strikeRate: 123.1 },
    bowlingStats: { overs: 0, maidens: 0, runs: 0, wickets: 0, economy: 0 },
    fieldingStats: { catches: 150, runOuts: 80, stumpings: 90 }
  },
  {
    id: 'p5',
    name: 'Hardik Pandya',
    role: 'all-rounder',
    age: 31,
    battingStats: { runs: 4000, ballsFaced: 2800, fours: 300, sixes: 150, strikeRate: 142.9 },
    bowlingStats: { overs: 200, maidens: 10, runs: 1800, wickets: 70, economy: 9.0 },
    fieldingStats: { catches: 60, runOuts: 12, stumpings: 0 }
  },
  {
    id: 'p6',
    name: 'Ravindra Jadeja',
    role: 'all-rounder',
    age: 35,
    battingStats: { runs: 3500, ballsFaced: 3000, fours: 250, sixes: 80, strikeRate: 116.7 },
    bowlingStats: { overs: 400, maidens: 60, runs: 2800, wickets: 120, economy: 7.0 },
    fieldingStats: { catches: 100, runOuts: 25, stumpings: 0 }
  },
  {
    id: 'p7',
    name: 'KL Rahul',
    role: 'wicket-keeper',
    age: 32,
    battingStats: { runs: 6000, ballsFaced: 4800, fours: 500, sixes: 120, strikeRate: 125.0 },
    bowlingStats: { overs: 0, maidens: 0, runs: 0, wickets: 0, economy: 0 },
    fieldingStats: { catches: 80, runOuts: 15, stumpings: 20 }
  },
  {
    id: 'p8',
    name: 'Mohammed Shami',
    role: 'bowler',
    age: 34,
    battingStats: { runs: 200, ballsFaced: 300, fours: 15, sixes: 8, strikeRate: 66.7 },
    bowlingStats: { overs: 450, maidens: 70, runs: 3500, wickets: 170, economy: 7.8 },
    fieldingStats: { catches: 30, runOuts: 8, stumpings: 0 }
  }
];

export const PlayerManagement: React.FC<PlayerManagementProps> = ({
  teamName,
  players,
  onPlayersChange
}) => {
  const [newPlayer, setNewPlayer] = useState<Partial<Player>>({
    name: '',
    role: 'batsman',
    age: 25,
    battingStats: { runs: 0, ballsFaced: 0, fours: 0, sixes: 0, strikeRate: 0 },
    bowlingStats: { overs: 0, maidens: 0, runs: 0, wickets: 0, economy: 0 },
    fieldingStats: { catches: 0, runOuts: 0, stumpings: 0 }
  });

  const addNewPlayer = () => {
    if (!newPlayer.name?.trim()) return;
    
    const player: Player = {
      id: `custom_${Date.now()}`,
      name: newPlayer.name,
      role: newPlayer.role || 'batsman',
      age: newPlayer.age || 25,
      battingStats: newPlayer.battingStats || { runs: 0, ballsFaced: 0, fours: 0, sixes: 0, strikeRate: 0 },
      bowlingStats: newPlayer.bowlingStats || { overs: 0, maidens: 0, runs: 0, wickets: 0, economy: 0 },
      fieldingStats: newPlayer.fieldingStats || { catches: 0, runOuts: 0, stumpings: 0 }
    };

    onPlayersChange([...players, player]);
    setNewPlayer({
      name: '',
      role: 'batsman',
      age: 25,
      battingStats: { runs: 0, ballsFaced: 0, fours: 0, sixes: 0, strikeRate: 0 },
      bowlingStats: { overs: 0, maidens: 0, runs: 0, wickets: 0, economy: 0 },
      fieldingStats: { catches: 0, runOuts: 0, stumpings: 0 }
    });
  };

  const addFromPool = (poolPlayer: Player) => {
    if (players.find(p => p.id === poolPlayer.id)) return; // Already added
    onPlayersChange([...players, poolPlayer]);
  };

  const removePlayer = (playerId: string) => {
    onPlayersChange(players.filter(p => p.id !== playerId));
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'batsman': return '#4CAF50';
      case 'bowler': return '#F44336';
      case 'all-rounder': return '#FF9800';
      case 'wicket-keeper': return '#2196F3';
      default: return '#666';
    }
  };

  return (
    <PlayerManagementContainer>
      <TeamSection>
        <h3>{teamName} Players ({players.length}/11)</h3>
        
        {/* Add New Player Form */}
        <h4>Add New Player</h4>
        <PlayerForm>
          <Input
            label="Player Name"
            value={newPlayer.name || ''}
            onChange={(value) => setNewPlayer({...newPlayer, name: value})}
            placeholder="Enter player name"
            required
          />
          <div>
            <label>Role:</label>
            <select 
              value={newPlayer.role} 
              onChange={(e) => setNewPlayer({...newPlayer, role: e.target.value as any})}
              style={{ 
                width: '100%', 
                padding: '8px', 
                marginTop: '4px',
                borderRadius: '8px',
                border: '2px solid #00695C'
              }}
            >
              <option value="batsman">Batsman</option>
              <option value="bowler">Bowler</option>
              <option value="all-rounder">All-rounder</option>
              <option value="wicket-keeper">Wicket-keeper</option>
            </select>
          </div>
          <Input
            label="Age"
            type="number"
            value={newPlayer.age?.toString() || ''}
            onChange={(value) => setNewPlayer({...newPlayer, age: parseInt(value) || 25})}
            placeholder="25"
          />
        </PlayerForm>
        
        <Button onClick={addNewPlayer} disabled={!newPlayer.name?.trim()}>
          Add Player
        </Button>

        {/* Selected Players */}
        <PlayerGrid>
          {players.map((player) => (
            <SelectedPlayerCard key={player.id}>
              <RemoveButton 
                variant="ghost" 
                onClick={() => removePlayer(player.id)}
              >
                ×
              </RemoveButton>
              <h4>{player.name}</h4>
              <p style={{ color: getRoleColor(player.role), fontWeight: 'bold' }}>
                {player.role.charAt(0).toUpperCase() + player.role.slice(1)}
              </p>
              <p>Age: {player.age}</p>
              {player.battingStats?.runs > 0 && (
                <p>Batting: {player.battingStats.runs} runs, SR: {player.battingStats.strikeRate}</p>
              )}
              {player.bowlingStats?.wickets > 0 && (
                <p>Bowling: {player.bowlingStats.wickets} wickets, Eco: {player.bowlingStats.economy}</p>
              )}
            </SelectedPlayerCard>
          ))}
        </PlayerGrid>

        {/* Player Pool */}
        <PlayerPoolSection>
          <h4>Select from Player Pool</h4>
          <PlayerPool>
            {PLAYER_POOL
              .filter(poolPlayer => !players.find(p => p.id === poolPlayer.id))
              .map((poolPlayer) => (
                <PoolPlayerCard 
                  key={poolPlayer.id}
                  onClick={() => addFromPool(poolPlayer)}
                >
                  <h5>{poolPlayer.name}</h5>
                  <p style={{ color: getRoleColor(poolPlayer.role), fontWeight: 'bold' }}>
                    {poolPlayer.role.charAt(0).toUpperCase() + poolPlayer.role.slice(1)}
                  </p>
                  <p>Age: {poolPlayer.age}</p>
                  <small>
                    {poolPlayer.battingStats.runs} runs, {poolPlayer.bowlingStats.wickets} wickets
                  </small>
                </PoolPlayerCard>
              ))}
          </PlayerPool>
        </PlayerPoolSection>
      </TeamSection>
    </PlayerManagementContainer>
  );
};
