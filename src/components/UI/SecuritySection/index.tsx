'use client';
import Image from 'next/image';
import {
  Wrapper,
  Inner,
  Header,
  FeaturesGrid,
  FeatureCard,
  FeatureHeader,
  FeatureIcon,
  FeatureTitleRow,
  FeatureTitle,
  FeatureSubtitle,
  FeatureDescription,
  FeatureList,
  ProcessSection,
  ProcessTitle,
  ProcessGrid,
  ProcessStep,
} from './styles';
import { MaskText } from '@/components';
import { useIsMobile } from '../../../../libs/useIsMobile';
import {
  desktopHeaderPhrase,
  desktopSubheaderPhrase,
  desktopParagraphPhrase,
  securityFeatures,
  securityProcess,
} from './constants';

const SecuritySection = () => {
  const isMobile = useIsMobile();

  return (
    <Wrapper>
      <Inner>
        <Header>
          <h2>Sécurité & Conformité Mondiale</h2>
          {isMobile ? (
            <>
              <MaskText phrases={['Votre argent', 'en sécurité']} tag="h1" />
              <MaskText
                phrases={[
                  'Régulé, sécurisé et protégé',
                  'par les plus hautes normes de l\'industrie financière.',
                ]}
                tag="p"
              />
            </>
          ) : (
            <>
              <MaskText phrases={desktopSubheaderPhrase} tag="h1" />
              <MaskText phrases={desktopParagraphPhrase} tag="p" />
            </>
          )}
        </Header>
        <FeaturesGrid>
          {securityFeatures.map((feature, index) => (
            <FeatureCard key={index}>
              <FeatureHeader>
                <FeatureIcon>
                  <Image src={feature.icon} alt={feature.title} width={24} height={24} />
                </FeatureIcon>
                <FeatureTitleRow>
                  <FeatureTitle>{feature.title}</FeatureTitle>
                  <FeatureSubtitle>{feature.subtitle}</FeatureSubtitle>
                </FeatureTitleRow>
              </FeatureHeader>
              <FeatureDescription>{feature.description}</FeatureDescription>
              <FeatureList>
                {feature.features.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </FeatureList>
            </FeatureCard>
          ))}
        </FeaturesGrid>
        <ProcessSection>
          <ProcessTitle>Notre processus de sécurité</ProcessTitle>
          <ProcessGrid>
            {securityProcess.map((step, index) => (
              <ProcessStep key={index}>
                <div className="step-number">{step.step}</div>
                <div className="step-title">{step.title}</div>
                <div className="step-description">{step.description}</div>
              </ProcessStep>
            ))}
          </ProcessGrid>
        </ProcessSection>
      </Inner>
    </Wrapper>
  );
};

export default SecuritySection;

