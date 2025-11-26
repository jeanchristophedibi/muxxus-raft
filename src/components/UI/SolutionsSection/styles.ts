'use client';
import { styled } from 'styled-components';

export const Wrapper = styled.section`
  padding: 6rem 1rem;
  max-width: 1200px;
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

export const SolutionsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

export const SolutionCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 2rem;
  border-radius: 1rem;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.1);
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

export const SolutionNumber = styled.span`
  font-size: 0.875rem;
  color: #989898;
  font-weight: 500;
  margin-bottom: 0.5rem;
`;

export const SolutionTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 500;
  margin-bottom: 0.75rem;
  line-height: 1.4;

  @media (max-width: 768px) {
    font-size: 1.25rem;
  }
`;

export const SolutionDescription = styled.p`
  font-size: 1rem;
  color: #bdbdbd;
  line-height: 1.6;

  strong {
    color: #fff;
    font-weight: 500;
  }

  @media (max-width: 768px) {
    font-size: 0.875rem;
  }
`;

