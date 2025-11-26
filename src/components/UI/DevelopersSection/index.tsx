'use client';
import {
  Wrapper,
  Inner,
  Header,
  FeaturesGrid,
  FeatureCard,
  CodeSection,
  CodeBlock,
  TestimonialSection,
  StatsGrid,
  StatCard,
  TrustedSection,
} from './styles';
import { MaskText } from '@/components';
import { useIsMobile } from '../../../../libs/useIsMobile';
import {
  desktopHeaderPhrase,
  desktopParagraphPhrase,
  features,
  codeExample,
  testimonial,
  stats,
} from './constants';

const DevelopersSection = () => {
  const isMobile = useIsMobile();

  return (
    <Wrapper>
      <Inner>
        <Header>
          {isMobile ? (
            <>
              <MaskText phrases={['Built for developers,', 'by developers']} tag="h1" />
              <MaskText
                phrases={[
                  'MUXXUS was born out of frustration',
                  'with existing solutions on the market.',
                ]}
                tag="p"
              />
            </>
          ) : (
            <>
              <MaskText phrases={desktopHeaderPhrase} tag="h1" />
              <MaskText phrases={desktopParagraphPhrase} tag="p" />
            </>
          )}
        </Header>
        <FeaturesGrid>
          {features.map((feature, index) => (
            <FeatureCard key={index}>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </FeatureCard>
          ))}
        </FeaturesGrid>
        <CodeSection>
          <CodeBlock>{codeExample}</CodeBlock>
        </CodeSection>
        <TestimonialSection>
          <div className="testimonial-quote">&ldquo;{testimonial.quote}&rdquo;</div>
          <div className="testimonial-author">{testimonial.author}</div>
          <div className="testimonial-role">{testimonial.role}</div>
        </TestimonialSection>
        <TrustedSection>
          <h3>Trusted by creators worldwide</h3>
          <StatsGrid>
            {stats.map((stat, index) => (
              <StatCard key={index}>
                <div className="stat-label">{stat.label}</div>
                <div className="stat-value">{stat.value}</div>
              </StatCard>
            ))}
          </StatsGrid>
        </TrustedSection>
      </Inner>
    </Wrapper>
  );
};

export default DevelopersSection;

