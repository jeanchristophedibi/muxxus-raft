'use client';
import {
  Wrapper,
  Inner,
  Content,
  Header,
  FeaturesGrid,
  FeatureCard,
  CTAButton,
  MobilePreview,
  PhoneMockup,
  PhoneScreen,
  ScreenHeader,
  TransferScreen,
  TransferTitle,
  TransferAmount,
  TransferArrow,
  TransferButton,
  StatsGrid,
  StatCard,
} from './styles';
import { MaskText } from '@/components';
import { useIsMobile } from '../../../../libs/useIsMobile';
import {
  desktopHeaderPhrase,
  desktopParagraphPhrase,
  mobileHeaderPhrase,
  mobileParagraphPhrase,
  features,
  stats,
} from './constants';

const MobileAppSection = () => {
  const isMobile = useIsMobile();

  return (
    <Wrapper>
      <Inner>
        <Content>
          <Header>
            <h2>Application Mobile Premium</h2>
            {isMobile ? (
              <>
                <MaskText phrases={mobileHeaderPhrase} tag="h2" />
                <MaskText phrases={mobileParagraphPhrase} tag="p" />
              </>
            ) : (
              <>
                <MaskText phrases={desktopHeaderPhrase} tag="h2" />
                <MaskText phrases={desktopParagraphPhrase} tag="p" />
              </>
            )}
          </Header>
          <FeaturesGrid>
            {features.map((feature, index) => (
              <FeatureCard key={index}>
                <div className="feature-header">
                  <span className="feature-icon">{feature.icon}</span>
                  <div className="feature-title-row">
                    <span className="feature-title">{feature.title}</span>
                    <span className="feature-subtitle">{feature.subtitle}</span>
                  </div>
                </div>
                <p className="feature-description">{feature.description}</p>
              </FeatureCard>
            ))}
          </FeaturesGrid>
          <CTAButton>Télécharger maintenant</CTAButton>
          <StatsGrid>
            {stats.map((stat, index) => (
              <StatCard key={index}>
                <div className="stat-label">{stat.label}</div>
                <div className="stat-value">{stat.value}</div>
                <div className="stat-change">{stat.change}</div>
              </StatCard>
            ))}
          </StatsGrid>
        </Content>
        <MobilePreview>
          <PhoneMockup>
            <PhoneScreen>
              <ScreenHeader>
                <span className="time">9:41</span>
                <div className="battery">
                  <span>100%</span>
                </div>
              </ScreenHeader>
              <TransferScreen>
                <TransferTitle>Transfert Express</TransferTitle>
                <div style={{ fontSize: '0.75rem', opacity: 0.7, marginBottom: '1rem' }}>
                  En ligne
                </div>
                <TransferAmount>
                  <div className="label">Vous envoyez</div>
                  <div className="amount">1,000 USD</div>
                  <div className="rate">Taux: 1 USD = 0.85 EUR</div>
                </TransferAmount>
                <TransferArrow>⚡</TransferArrow>
                <TransferAmount>
                  <div className="label">Destinataire reçoit</div>
                  <div className="amount">850 EUR</div>
                  <div className="rate">Arrivée: 2-3 minutes</div>
                </TransferAmount>
                <TransferButton>Confirmer le transfert</TransferButton>
                <div style={{ fontSize: '0.75rem', opacity: 0.7, textAlign: 'center', marginTop: '1rem' }}>
                  Frais: 2.99 USD • Économie: 85% vs banques
                </div>
              </TransferScreen>
            </PhoneScreen>
          </PhoneMockup>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '1.25rem', fontWeight: 500, marginBottom: '0.5rem' }}>MUXXUS Mobile</div>
            <div style={{ fontSize: '0.875rem', color: '#989898' }}>4.8★ Note App Store</div>
          </div>
        </MobilePreview>
      </Inner>
    </Wrapper>
  );
};

export default MobileAppSection;

