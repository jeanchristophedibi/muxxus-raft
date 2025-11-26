'use client';
import { styled } from 'styled-components';

export const Wrapper = styled.section`
  padding: 6rem 1rem;
  max-width: 1400px;
  margin: 0 auto;

  @media (max-width: 768px) {
    padding: 4rem 1rem;
  }
`;

export const Inner = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4rem;
`;

export const Header = styled.div`
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  max-width: 800px;
  margin: 0 auto;

  h1 {
    font-size: 3.5rem;
    font-weight: 400;
    line-height: 1.2;
  }

  p {
    font-size: 1.25rem;
    color: #bdbdbd;
    line-height: 1.6;
  }

  @media (max-width: 768px) {
    gap: 1rem;

    h1 {
      font-size: 2rem;
    }

    p {
      font-size: 1rem;
    }
  }
`;

export const MainStatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;

  @media (max-width: 968px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

export const MainStatCard = styled.div`
  text-align: center;
  padding: 2rem;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 1rem;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.05);
    border-color: rgba(255, 255, 255, 0.2);
    transform: translateY(-4px);
  }

  .stat-value {
    font-size: 3rem;
    font-weight: 500;
    margin-bottom: 0.5rem;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .stat-label {
    font-size: 1.25rem;
    font-weight: 500;
    margin-bottom: 0.5rem;
  }

  .stat-description {
    font-size: 0.875rem;
    color: #bdbdbd;
    line-height: 1.5;
  }

  @media (max-width: 768px) {
    padding: 1.5rem;

    .stat-value {
      font-size: 2rem;
    }

    .stat-label {
      font-size: 1rem;
    }
  }
`;

export const PerformanceSection = styled.div`
  margin-top: 2rem;
`;

export const PerformanceTitle = styled.h2`
  font-size: 2rem;
  font-weight: 500;
  text-align: center;
  margin-bottom: 3rem;

  @media (max-width: 768px) {
    font-size: 1.5rem;
    margin-bottom: 2rem;
  }
`;

export const PerformanceGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

export const PerformanceCard = styled.div`
  padding: 2rem;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 1rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;

  .metric-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.5rem;
  }

  .metric-label {
    font-size: 0.875rem;
    color: #989898;
  }

  .metric-change {
    font-size: 0.875rem;
    color: #4ade80;
    font-weight: 500;
  }

  .metric-value {
    font-size: 2rem;
    font-weight: 500;
    margin-bottom: 0.5rem;
  }

  .metric-description {
    font-size: 0.875rem;
    color: #bdbdbd;
    line-height: 1.5;
  }

  @media (max-width: 768px) {
    padding: 1.5rem;

    .metric-value {
      font-size: 1.5rem;
    }
  }
`;

export const AchievementsSection = styled.div`
  margin-top: 4rem;
  text-align: center;
`;

export const AchievementsTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 500;
  margin-bottom: 2rem;
  color: #989898;
`;

export const AchievementsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  max-width: 1000px;
  margin: 0 auto;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

export const AchievementCard = styled.div`
  padding: 2rem;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  align-items: center;

  .achievement-icon {
    font-size: 3rem;
    margin-bottom: 0.5rem;
  }

  .achievement-title {
    font-size: 1.25rem;
    font-weight: 500;
  }

  .achievement-subtitle {
    font-size: 0.875rem;
    color: #bdbdbd;
  }

  @media (max-width: 768px) {
    padding: 1.5rem;
  }
`;

export const CTASection = styled.div`
  text-align: center;
  margin-top: 4rem;
  padding: 3rem;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 1rem;

  .cta-button {
    padding: 1rem 2rem;
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 0.5rem;
    color: white;
    font-size: 1rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s ease;
    margin-top: 1.5rem;

    &:hover {
      background: rgba(255, 255, 255, 0.15);
      border-color: rgba(255, 255, 255, 0.3);
    }
  }

  @media (max-width: 768px) {
    padding: 2rem 1rem;
  }
`;

