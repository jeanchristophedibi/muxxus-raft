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
  gap: 1rem;
  max-width: 800px;
  margin: 0 auto;

  h2 {
    font-size: 2rem;
    font-weight: 400;
    color: #989898;
  }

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
    gap: 0.75rem;

    h2 {
      font-size: 1.5rem;
    }

    h1 {
      font-size: 2rem;
    }

    p {
      font-size: 1rem;
    }
  }
`;

export const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
  }
`;

export const FeatureCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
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

  @media (max-width: 768px) {
    padding: 1.5rem;
  }
`;

export const FeatureHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 0.5rem;
`;

export const FeatureIcon = styled.div`
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 0.75rem;
`;

export const FeatureTitleRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  flex: 1;
`;

export const FeatureTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 500;
  line-height: 1.4;

  @media (max-width: 768px) {
    font-size: 1.25rem;
  }
`;

export const FeatureSubtitle = styled.span`
  font-size: 0.875rem;
  color: #989898;
  background: rgba(255, 255, 255, 0.05);
  padding: 0.25rem 0.75rem;
  border-radius: 0.25rem;
  align-self: flex-start;
`;

export const FeatureDescription = styled.p`
  font-size: 1rem;
  color: #bdbdbd;
  line-height: 1.6;
  margin-bottom: 1rem;

  @media (max-width: 768px) {
    font-size: 0.875rem;
  }
`;

export const FeatureList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  li {
    font-size: 0.875rem;
    color: #989898;
    padding-left: 1.5rem;
    position: relative;

    &::before {
      content: '•';
      position: absolute;
      left: 0;
      color: #4ade80;
    }
  }
`;

export const ProcessSection = styled.div`
  margin-top: 2rem;
`;

export const ProcessTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 500;
  margin-bottom: 2rem;
  text-align: center;

  @media (max-width: 768px) {
    font-size: 1.25rem;
  }
`;

export const ProcessGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;

  @media (max-width: 968px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const ProcessStep = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 1.5rem;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 0.75rem;
  text-align: center;

  .step-number {
    font-size: 2rem;
    font-weight: 600;
    color: #4ade80;
    margin-bottom: 0.5rem;
  }

  .step-title {
    font-size: 1rem;
    font-weight: 500;
    margin-bottom: 0.5rem;
  }

  .step-description {
    font-size: 0.875rem;
    color: #bdbdbd;
    line-height: 1.5;
  }
`;

