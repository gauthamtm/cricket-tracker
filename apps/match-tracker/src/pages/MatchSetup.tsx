import React, { useState } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { PlayerManagement } from '../components/PlayerManagement';
import { Team, MatchFormat, Player } from '../types';
import { useMatchStore } from '../store/matchStore';

const SetupContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xl};
`;

const StepCard = styled(Card)`
  padding: ${({ theme }) => theme.spacing.xl};
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: ${({ theme }) => theme.spacing.lg};
`;

const FormatSelector = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.md};
  flex-wrap: wrap;
`;

const FormatButton = styled(Button)<{ selected: boolean }>`
  background-color: ${({ selected, theme }) => 
    selected ? theme.colors.primary : theme.colors.surface};
  color: ${({ selected, theme }) => 
    selected ? theme.colors.text.inverse : theme.colors.text.primary};
  border: 2px solid ${({ theme }) => theme.colors.primary};
`;

export const MatchSetup: React.FC = () => {
  const navigate = useNavigate();
  const createMatch = useMatchStore((state) => state.createMatch);
  
  const [step, setStep] = useState(1);
  const [matchFormat, setMatchFormat] = useState<MatchFormat>('5-over');
  const [venue, setVenue] = useState('');
  const [team1Name, setTeam1Name] = useState('');
  const [team2Name, setTeam2Name] = useState('');
  const [team1Players, setTeam1Players] = useState<Player[]>([]);
  const [team2Players, setTeam2Players] = useState<Player[]>([]);

  const formats: { value: MatchFormat; label: string; overs: string }[] = [
    { value: '5-over', label: '5 Over', overs: '5 overs per side' },
    { value: 'T20', label: 'T20', overs: '20 overs per side' },
    { value: 'ODI', label: 'ODI', overs: '50 overs per side' },
    { value: 'Test', label: 'Test', overs: 'Unlimited overs' },
  ];

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleCreateMatch = () => {
    const team1: Team = {
      id: 'team1',
      name: team1Name,
      shortName: team1Name.slice(0, 3).toUpperCase(),
      players: team1Players,
      captain: '',
      wicketKeeper: '',
      playingXI: team1Players.slice(0, 11).map(p => p.id),
    };

    const team2: Team = {
      id: 'team2',
      name: team2Name,
      shortName: team2Name.slice(0, 3).toUpperCase(),
      players: team2Players,
      captain: '',
      wicketKeeper: '',
      playingXI: team2Players.slice(0, 11).map(p => p.id),
    };

    createMatch([team1, team2], matchFormat, venue);
    navigate('/scoring/new-match');
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <StepCard>
            <h2>Match Format</h2>
            <p>Select the format for your cricket match:</p>
            
            <FormatSelector>
              {formats.map((format) => (
                <FormatButton
                  key={format.value}
                  selected={matchFormat === format.value}
                  variant="outline"
                  onClick={() => setMatchFormat(format.value)}
                >
                  <div>
                    <div>{format.label}</div>
                    <small>{format.overs}</small>
                  </div>
                </FormatButton>
              ))}
            </FormatSelector>
          </StepCard>
        );

      case 2:
        return (
          <StepCard>
            <h2>Match Details</h2>
            <FormGrid>
              <Input
                label="Venue"
                placeholder="Enter match venue"
                value={venue}
                onChange={setVenue}
                required
              />
            </FormGrid>
          </StepCard>
        );

      case 3:
        return (
          <StepCard>
            <h2>Team Names</h2>
            <FormGrid>
              <Input
                label="Team 1 Name"
                placeholder="Enter first team name"
                value={team1Name}
                onChange={setTeam1Name}
                required
              />
              <Input
                label="Team 2 Name"
                placeholder="Enter second team name"
                value={team2Name}
                onChange={setTeam2Name}
                required
              />
            </FormGrid>
          </StepCard>
        );

      case 4:
        return (
          <StepCard>
            <h2>Select Players</h2>
            <PlayerManagement 
              teamName={team1Name}
              players={team1Players}
              onPlayersChange={setTeam1Players}
            />
            <div style={{ marginTop: '32px' }}>
              <PlayerManagement 
                teamName={team2Name}
                players={team2Players}
                onPlayersChange={setTeam2Players}
              />
            </div>
          </StepCard>
        );

      default:
        return null;
    }
  };

  const isStepValid = () => {
    switch (step) {
      case 1:
        return !!matchFormat;
      case 2:
        return !!venue.trim();
      case 3:
        return !!team1Name.trim() && !!team2Name.trim();
      case 4:
        return team1Players.length >= 1 && team2Players.length >= 1; // At least 1 player per team
      default:
        return false;
    }
  };

  return (
    <SetupContainer>
      <h1>New Match Setup</h1>
      
      {renderStep()}

      <div style={{ display: 'flex', gap: '16px', justifyContent: 'space-between' }}>
        <Button
          variant="outline"
          onClick={handleBack}
          disabled={step === 1}
        >
          Back
        </Button>
        
        {step < 4 ? (
          <Button
            onClick={handleNext}
            disabled={!isStepValid()}
          >
            Next
          </Button>
        ) : (
          <Button
            onClick={handleCreateMatch}
            disabled={!isStepValid()}
          >
            Create Match
          </Button>
        )}
      </div>
    </SetupContainer>
  );
};
