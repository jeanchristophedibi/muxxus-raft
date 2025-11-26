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

export const SolutionDetailCard = styled.div<{ reversed?: boolean }>`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  padding: 3rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);

  ${(props) =>
    props.reversed &&
    `
    grid-template-columns: 1fr 1fr;
    
    > *:first-child {
      order: 2;
    }
    
    > *:last-child {
      order: 1;
    }
  `}

  &:last-child {
    border-bottom: none;
  }

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    gap: 2rem;
    padding: 2rem 0;

    > *:first-child {
      order: 1 !important;
    }
    
    > *:last-child {
      order: 2 !important;
    }
  }
`;

export const SolutionInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

export const SolutionIcon = styled.div`
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 0.75rem;
  margin-bottom: 0.5rem;
`;

export const SolutionTitle = styled.h3`
  font-size: 2rem;
  font-weight: 500;
  line-height: 1.3;

  @media (max-width: 768px) {
    font-size: 1.5rem;
  }
`;

export const SolutionDescription = styled.p`
  font-size: 1.125rem;
  color: #bdbdbd;
  line-height: 1.7;
  margin-top: 1rem;

  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

export const DemoContainer = styled.div`
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 1rem;
  padding: 2rem;
  min-height: 300px;
  display: flex;
  flex-direction: column;
  justify-content: center;

  @media (max-width: 768px) {
    padding: 1.5rem;
    min-height: 250px;
  }
`;

export const PortfolioDemo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const CurrencyRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 0.5rem;

  .currency-info {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .currency-flag {
    font-size: 1.5rem;
  }

  .currency-details {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }

  .currency-code {
    font-weight: 500;
    font-size: 0.875rem;
  }

  .currency-change {
    font-size: 0.75rem;
    color: #4ade80;
  }

  .currency-amount {
    font-size: 1.25rem;
    font-weight: 500;
  }
`;

export const AccountsDemo = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const AccountCard = styled.div`
  padding: 1rem;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 0.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  .account-header {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.875rem;
    color: #bdbdbd;
  }

  .account-system {
    font-size: 0.75rem;
    color: #989898;
    margin-top: 0.25rem;
  }

  .account-number {
    font-size: 1rem;
    font-weight: 500;
    margin-top: 0.5rem;
  }
`;

export const CardDemo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  align-items: center;
`;

export const CardPreview = styled.div`
  width: 100%;
  max-width: 400px;
  aspect-ratio: 1.58;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 1rem;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  color: white;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: -50%;
    right: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%);
  }

  .card-number {
    font-size: 1.5rem;
    letter-spacing: 0.2em;
    margin-top: auto;
  }

  .card-footer {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    margin-top: auto;
  }

  .card-valid {
    font-size: 0.75rem;
    opacity: 0.8;
  }

  .card-holder {
    font-size: 0.875rem;
  }

  .card-brand {
    font-size: 1.25rem;
    font-weight: 600;
  }
`;

export const CardStats = styled.div`
  display: flex;
  gap: 2rem;
  width: 100%;
  justify-content: center;

  .stat {
    text-align: center;
    .stat-label {
      font-size: 0.75rem;
      color: #989898;
      margin-bottom: 0.25rem;
    }
    .stat-value {
      font-size: 1.25rem;
      font-weight: 500;
    }
  }
`;

export const TransferDemo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

export const TransferFlow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;

  .transfer-amount {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    flex: 1;
    padding: 1rem;
    background: rgba(255, 255, 255, 0.03);
    border-radius: 0.5rem;

    .amount {
      font-size: 1.5rem;
      font-weight: 500;
    }

    .currency {
      font-size: 0.875rem;
      color: #bdbdbd;
    }
  }

  .transfer-arrow {
    font-size: 1.5rem;
    color: #4ade80;
  }
`;

export const TransferStats = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  margin-top: 1rem;

  .stat {
    padding: 1rem;
    background: rgba(255, 255, 255, 0.03);
    border-radius: 0.5rem;
    text-align: center;

    .stat-label {
      font-size: 0.75rem;
      color: #989898;
      margin-bottom: 0.5rem;
    }

    .stat-value {
      font-size: 1.25rem;
      font-weight: 500;
    }
  }
`;

export const ApiDemo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

export const CodeBlock = styled.pre`
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 0.5rem;
  padding: 1.5rem;
  overflow-x: auto;
  font-size: 0.875rem;
  line-height: 1.6;
  color: #e0e0e0;
  font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
`;

export const ApiStats = styled.div`
  display: flex;
  gap: 2rem;
  justify-content: center;

  .stat {
    text-align: center;
    .stat-label {
      font-size: 0.75rem;
      color: #989898;
      margin-bottom: 0.25rem;
    }
    .stat-value {
      font-size: 1rem;
      font-weight: 500;
      color: #4ade80;
    }
  }
`;

export const TeamDemo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const TeamHeader = styled.div`
  text-align: center;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 0.5rem;
  font-size: 0.875rem;
  color: #bdbdbd;
`;

export const TeamMember = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 0.5rem;

  .member-info {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;

    .member-name {
      font-weight: 500;
    }

    .member-role {
      font-size: 0.75rem;
      color: #989898;
    }
  }

  .member-stats {
    text-align: right;
    font-size: 0.875rem;

    .spent {
      color: #bdbdbd;
    }

    .limit {
      color: #989898;
      font-size: 0.75rem;
    }
  }
`;

