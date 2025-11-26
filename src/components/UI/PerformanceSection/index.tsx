'use client';
import {
  Wrapper,
  Inner,
  Header,
  MainStatsGrid,
  MainStatCard,
} from './styles';
import { MaskText } from '@/components';
import { useIsMobile } from '../../../../libs/useIsMobile';
import {
  desktopHeaderPhrase,
  desktopParagraphPhrase,
  mainStats,
} from './constants';

const PerformanceSectionComponent = () => {
  const isMobile = useIsMobile();

  return (
    <Wrapper>
      <Inner>
        <Header>
          {isMobile ? (
            <>
              <MaskText phrases={['Des chiffres', 'qui parlent']} tag="h1" />
              <MaskText
                phrases={[
                  'Notre croissance témoigne',
                  'de la confiance que nous accordent entrepreneurs et entreprises.',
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
        <MainStatsGrid>
          {mainStats.map((stat, index) => (
            <MainStatCard key={index}>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
              <div className="stat-description">{stat.description}</div>
            </MainStatCard>
          ))}
        </MainStatsGrid>
      </Inner>
    </Wrapper>
  );
};

export default PerformanceSectionComponent;

