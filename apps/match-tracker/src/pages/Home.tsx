import React from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

const HomeContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: ${({ theme }) => theme.spacing.xl};
`;

const Hero = styled.div`
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary});
  color: ${({ theme }) => theme.colors.text.inverse};
  padding: ${({ theme }) => theme.spacing.xxl} ${({ theme }) => theme.spacing.xl};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  width: 100%;
  max-width: 800px;
`;

const Title = styled.h1`
  font-size: 3rem;
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  color: ${({ theme }) => theme.colors.text.inverse};
`;

const Subtitle = styled.p`
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
  margin-bottom: ${({ theme }) => theme.spacing.xl};
  opacity: 0.9;
`;

const FeatureGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: ${({ theme }) => theme.spacing.lg};
  width: 100%;
  max-width: 1000px;
`;

const FeatureCard = styled(Card)`
  text-align: center;
  transition: transform 0.2s ease;
  
  &:hover {
    transform: translateY(-4px);
  }
`;

const FeatureIcon = styled.div`
  font-size: 3rem;
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

export const Home: React.FC = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: '🏏',
      title: 'Live Scoring',
      description: 'Track every ball, run, and wicket in real-time with our intuitive scoring interface.'
    },
    {
      icon: '📊',
      title: 'Detailed Stats',
      description: 'Comprehensive player and team statistics with advanced analytics.'
    },
    {
      icon: '📱',
      title: 'Modern UI',
      description: 'Beautiful, accessible, and responsive design that works on all devices.'
    },
    {
      icon: '⚡',
      title: 'Multiple Formats',
      description: 'Support for 5-over, T20, ODI, and Test matches.'
    }
  ];

  return (
    <HomeContainer>
      <Hero>
        <Title>Welcome to CrickTracker</Title>
        <Subtitle>
          The ultimate cricket match tracking application for modern teams.
          Score matches, analyze performance, and celebrate the game.
        </Subtitle>
        <Button 
          size="lg" 
          onClick={() => navigate('/setup')}
        >
          Start New Match
        </Button>
      </Hero>

      <FeatureGrid>
        {features.map((feature, index) => (
          <FeatureCard key={index} variant="elevated">
            <FeatureIcon>{feature.icon}</FeatureIcon>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </FeatureCard>
        ))}
      </FeatureGrid>
    </HomeContainer>
  );
};
