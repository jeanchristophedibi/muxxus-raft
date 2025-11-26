'use client';
import Image from 'next/image';
import {
  Wrapper,
  Inner,
  SolutionDetailCard,
  SolutionInfo,
  SolutionIcon,
  SolutionTitle,
  SolutionDescription,
  DemoContainer,
  PortfolioDemo,
  CurrencyRow,
  AccountsDemo,
  AccountCard,
  CardDemo,
  CardPreview,
  CardStats,
  TransferDemo,
  TransferFlow,
  TransferStats,
  ApiDemo,
  CodeBlock,
  ApiStats,
  TeamDemo,
  TeamHeader,
  TeamMember,
} from './styles';
import { solutionDetails } from './constants';

const renderDemo = (type: string, data: any) => {
  switch (type) {
    case 'portfolio':
      return (
        <PortfolioDemo>
          {data.currencies.map((currency: any, index: number) => (
            <CurrencyRow key={index}>
              <div className="currency-info">
                <span className="currency-flag">{currency.flag}</span>
                <div className="currency-details">
                  <span className="currency-code">{currency.code}</span>
                  <span className="currency-change">{currency.change}</span>
                </div>
              </div>
              <span className="currency-amount">{currency.amount}</span>
            </CurrencyRow>
          ))}
          <div style={{ marginTop: '1rem', textAlign: 'center' }}>
            <span style={{ fontSize: '0.875rem', color: '#989898' }}>+ Ajouter une devise</span>
          </div>
        </PortfolioDemo>
      );

    case 'accounts':
      return (
        <AccountsDemo>
          {data.accounts.map((account: any, index: number) => (
            <AccountCard key={index}>
              <div className="account-header">
                <span>{account.flag}</span>
                <span>{account.country}</span>
              </div>
              <div className="account-system">{account.system}</div>
              <div className="account-number">
                {account.type}: {account.number}
              </div>
            </AccountCard>
          ))}
        </AccountsDemo>
      );

    case 'card':
      return (
        <CardDemo>
          <CardPreview>
            <div className="card-brand">MUXXUS</div>
            <div className="card-number">•••• •••• •••• {data.cardNumber}</div>
            <div className="card-footer">
              <div>
                <div className="card-valid">VALID THRU</div>
                <div>{data.validThru}</div>
              </div>
              <div>
                <div className="card-valid">CARDHOLDER</div>
                <div className="card-holder">{data.cardholder}</div>
              </div>
            </div>
          </CardPreview>
          <CardStats>
            <div className="stat">
              <div className="stat-label">Utilisée dans</div>
              <div className="stat-value">{data.usedIn}</div>
            </div>
            <div className="stat">
              <div className="stat-label">Économies</div>
              <div className="stat-value">{data.savings}</div>
            </div>
          </CardStats>
        </CardDemo>
      );

    case 'transfer':
      return (
        <TransferDemo>
          <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
            <span style={{ fontSize: '0.875rem', color: '#989898' }}>Transfert en cours</span>
            <div style={{ fontSize: '1.25rem', fontWeight: 500, marginTop: '0.5rem' }}>
              Arrivée: {data.arrival}
            </div>
          </div>
          <TransferFlow>
            <div className="transfer-amount">
              <div className="amount">{data.from.amount}</div>
              <div className="currency">{data.from.currency}</div>
            </div>
            <div className="transfer-arrow">→</div>
            <div className="transfer-amount">
              <div className="amount">{data.to.amount}</div>
              <div className="currency">{data.to.currency}</div>
            </div>
          </TransferFlow>
          <div style={{ fontSize: '0.75rem', color: '#989898', textAlign: 'center', marginTop: '1rem' }}>
            Traitement: Conversion → Réseau → Réception
          </div>
          <TransferStats>
            <div className="stat">
              <div className="stat-label">Vitesse moyenne</div>
              <div className="stat-value">{data.averageSpeed}</div>
            </div>
            <div className="stat">
              <div className="stat-label">Succès</div>
              <div className="stat-value">{data.success}</div>
            </div>
          </TransferStats>
        </TransferDemo>
      );

    case 'api':
      return (
        <ApiDemo>
          <div style={{ fontSize: '0.875rem', color: '#989898', marginBottom: '0.5rem' }}>
            API {data.version}
          </div>
          <CodeBlock>{data.code}</CodeBlock>
          <div style={{ fontSize: '0.875rem', color: '#4ade80', textAlign: 'center' }}>
            {data.result}
          </div>
          <ApiStats>
            <div className="stat">
              <div className="stat-label">Uptime</div>
              <div className="stat-value">{data.uptime}</div>
            </div>
            <div className="stat">
              <div className="stat-label">Latence</div>
              <div className="stat-value">{data.latency}</div>
            </div>
          </ApiStats>
        </ApiDemo>
      );

    case 'team':
      return (
        <TeamDemo>
          <TeamHeader>Équipe: {data.teamSize}</TeamHeader>
          {data.members.map((member: any, index: number) => (
            <TeamMember key={index}>
              <div className="member-info">
                <div className="member-name">{member.name}</div>
                <div className="member-role">{member.role}</div>
              </div>
              <div className="member-stats">
                <div className="spent">Dépensé: {member.spent}</div>
                <div className="limit">Limite: {member.limit}</div>
              </div>
            </TeamMember>
          ))}
          <div style={{ textAlign: 'center', marginTop: '1rem' }}>
            <span style={{ fontSize: '0.875rem', color: '#989898' }}>+ Ajouter membre</span>
            <span style={{ fontSize: '0.875rem', color: '#989898', marginLeft: '1rem' }}>📊 Rapports</span>
          </div>
        </TeamDemo>
      );

    default:
      return null;
  }
};

const SolutionDetailsSection = () => {
  return (
    <Wrapper>
      <Inner>
        {solutionDetails.map((solution, index) => {
          const isReversed = index % 2 === 1; // Alterner: pair = normal, impair = inversé
          
          return (
            <SolutionDetailCard key={solution.id} reversed={isReversed}>
              <SolutionInfo>
                <SolutionIcon>
                  <Image src={solution.icon} alt={solution.title} width={24} height={24} />
                </SolutionIcon>
                <SolutionTitle>{solution.title}</SolutionTitle>
                <SolutionDescription>{solution.description}</SolutionDescription>
              </SolutionInfo>
              <DemoContainer>{renderDemo(solution.demoData.type, solution.demoData.data)}</DemoContainer>
            </SolutionDetailCard>
          );
        })}
      </Inner>
    </Wrapper>
  );
};

export default SolutionDetailsSection;

