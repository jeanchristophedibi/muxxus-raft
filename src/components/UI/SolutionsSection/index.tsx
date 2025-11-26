'use client';
import {
  Wrapper,
  Inner,
  Header,
  SolutionsGrid,
  SolutionCard,
  SolutionNumber,
  SolutionTitle,
  SolutionDescription,
} from './styles';
import { MaskText } from '@/components';
import { useIsMobile } from '../../../../libs/useIsMobile';
import {
  desktopHeaderPhrase,
  desktopParagraphPhrase,
  mobileHeaderPhrase,
  mobileParagraphPhrase,
  solutions,
} from './constants';

const SolutionsSection = () => {
  const isMobile = useIsMobile();

  return (
    <Wrapper>
      <Inner>
        <Header>
          {isMobile ? (
            <>
              <MaskText phrases={mobileHeaderPhrase} tag="h1" />
              <MaskText phrases={mobileParagraphPhrase} tag="p" />
            </>
          ) : (
            <>
              <MaskText phrases={desktopHeaderPhrase} tag="h1" />
              <MaskText phrases={desktopParagraphPhrase} tag="p" />
            </>
          )}
        </Header>
        <SolutionsGrid>
          {solutions.map((solution, index) => (
            <SolutionCard key={index}>
              <SolutionNumber>{solution.number}</SolutionNumber>
              <SolutionTitle>{solution.title}</SolutionTitle>
              <SolutionDescription
                dangerouslySetInnerHTML={{
                  __html: solution.description.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>'),
                }}
              />
            </SolutionCard>
          ))}
        </SolutionsGrid>
      </Inner>
    </Wrapper>
  );
};

export default SolutionsSection;

