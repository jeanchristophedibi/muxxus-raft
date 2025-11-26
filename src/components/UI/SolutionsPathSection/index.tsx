'use client';
import { useState } from 'react';
import Image from 'next/image';
import {
  Wrapper,
  Inner,
  Header,
  TabsContainer,
  Tab,
  FeaturesGrid,
  FeatureCard,
  FeatureIcon,
  FeatureTitle,
  FeatureDescription,
  FeatureHighlights,
  CTASection,
  CTAButton,
} from './styles';
import { MaskText } from '@/components';
import { useIsMobile } from '../../../../libs/useIsMobile';
import {
  desktopHeaderPhrase,
  desktopSubheaderPhrase,
  desktopParagraphPhrase,
  enterpriseFeatures,
  individualFeatures,
} from './constants';

const SolutionsPathSection = () => {
  const [activeTab, setActiveTab] = useState<'enterprise' | 'individual'>('enterprise');
  const isMobile = useIsMobile();

  const currentFeatures = activeTab === 'enterprise' ? enterpriseFeatures : individualFeatures;
  const ctaTitle =
    activeTab === 'enterprise'
      ? 'Prêt à faire évoluer votre entreprise ?'
      : 'Prêt à simplifier vos finances ?';
  const ctaDescription =
    activeTab === 'enterprise'
      ? 'Rejoignez des milliers d\'entreprises qui font confiance à notre plateforme pour leurs opérations financières internationales.'
      : 'Rejoignez des milliers de particuliers qui gèrent leurs finances internationales avec nous.';

  return (
    <Wrapper>
      <Inner>
        <Header>
          <h2>Solutions Adaptées</h2>
          {isMobile ? (
            <>
              <MaskText phrases={['Choisissez votre', 'parcours']} tag="h1" />
              <MaskText phrases={['Solutions sur mesure', 'adaptées à vos besoins']} tag="p" />
            </>
          ) : (
            <>
              <MaskText phrases={desktopSubheaderPhrase} tag="h1" />
              <MaskText phrases={desktopParagraphPhrase} tag="p" />
            </>
          )}
        </Header>
        <TabsContainer>
          <Tab active={activeTab === 'enterprise'} onClick={() => setActiveTab('enterprise')}>
            Entreprises
          </Tab>
          <Tab active={activeTab === 'individual'} onClick={() => setActiveTab('individual')}>
            Particuliers
          </Tab>
        </TabsContainer>
        <FeaturesGrid>
          {currentFeatures.map((feature, index) => (
            <FeatureCard key={index}>
              <FeatureIcon>
                <Image src={feature.icon} alt={feature.title} width={24} height={24} />
              </FeatureIcon>
              <FeatureTitle>{feature.title}</FeatureTitle>
              <FeatureDescription>{feature.description}</FeatureDescription>
              <FeatureHighlights>
                {feature.highlights.map((highlight, i) => (
                  <li key={i}>{highlight}</li>
                ))}
              </FeatureHighlights>
            </FeatureCard>
          ))}
        </FeaturesGrid>
        <CTASection>
          <h3>{ctaTitle}</h3>
          <p>{ctaDescription}</p>
          <div className="cta-buttons">
            <CTAButton>
              {activeTab === 'enterprise' ? 'Démarrer maintenant' : 'Ouvrir un compte'}
            </CTAButton>
            {activeTab === 'enterprise' && (
              <CTAButton className="secondary">Planifier une démo →</CTAButton>
            )}
          </div>
        </CTASection>
      </Inner>
    </Wrapper>
  );
};

export default SolutionsPathSection;

