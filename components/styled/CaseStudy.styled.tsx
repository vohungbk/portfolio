import styled from 'styled-components'

const focusRing = `
  &:focus-visible {
    outline: 3px solid #8ab4f8;
    outline-offset: 2px;
  }
`

export const CaseStudyStyled = styled.main`
  width: 100%;
  padding: 1.5rem 5vw 4rem;
  box-sizing: border-box;
`

export const ContainerStyled = styled.div`
  max-width: 1280px;
  margin: 0 auto;
`

export const BackLinkStyled = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-height: 44px;
  color: rgb(209 213 219);
  text-decoration: none;
  transition: color 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  &:hover {
    color: rgb(255 255 255);
  }
  ${focusRing}
`

export const HeroStyled = styled.header`
  padding: 1.5rem 0 3rem;

  h1 {
    font-size: 2.25rem;
    line-height: 2.5rem;
    font-weight: 700;
    @media (min-width: 768px) {
      font-size: 3rem;
      line-height: 3.25rem;
    }
  }
  .tagline {
    margin-top: 0.5rem;
    font-size: 1.25rem;
    color: rgb(209 213 219);
  }
  .summary {
    max-width: 52rem;
    margin-top: 1.25rem;
    line-height: 1.7;
    color: rgb(209 213 219);
  }
`

export const ActionsStyled = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.5rem;

  a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    min-height: 48px;
    padding: 0 1.1rem;
    border-radius: 0.375rem;
    color: rgb(255 255 255);
    text-decoration: none;
    transition:
      background-color 0.3s cubic-bezier(0.4, 0, 0.2, 1),
      transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    ${focusRing}

    &:first-child {
      background-color: #1876d2;
      &:hover {
        background-color: #1565c0;
      }
    }
    &:not(:first-child) {
      background-color: #1b222b;
      border: 1px solid rgba(255, 255, 255, 0.2);
      &:hover {
        background-color: #262e39;
      }
    }
    @media (prefers-reduced-motion: no-preference) {
      &:hover {
        transform: translateY(-1px);
      }
    }
  }
  @media (max-width: 479px) {
    a {
      flex: 1 1 100%;
    }
  }
`

export const SectionStyled = styled.section`
  margin-top: 3rem;
  padding: 1.25rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  background-color: rgba(255, 255, 255, 0.02);

  @media (min-width: 768px) {
    margin-top: 4rem;
    padding: 2rem;
  }

  h2 {
    font-size: 1.875rem;
    line-height: 2.25rem;
    font-weight: 700;
  }
  h3 {
    font-size: 1.125rem;
    line-height: 1.5rem;
    font-weight: 600;
  }
  .lead {
    max-width: 52rem;
    margin-top: 0.75rem;
    line-height: 1.7;
    color: rgb(209 213 219);
  }
`

export const GridStyled = styled.ul<{ $min?: string }>`
  display: grid;
  grid-template-columns: repeat(
    auto-fill,
    minmax(min(100%, ${({ $min }) => $min ?? '15rem'}), 1fr)
  );
  gap: 1rem;
  margin: 1.5rem 0 0;
  padding: 0;
  list-style: none;
`

export const CardStyled = styled.li`
  min-width: 0;
  padding: 1rem 1.1rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 14px;
  background-color: rgba(255, 255, 255, 0.03);

  p,
  .role {
    margin-top: 0.4rem;
    font-size: 0.9375rem;
    line-height: 1.6;
    color: rgb(209 213 219);
  }
`

export const TwoColumnStyled = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.5rem;
  margin-top: 1.5rem;

  @media (min-width: 1024px) {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr);
    gap: 2.5rem;
    align-items: start;
  }
`

export const SubheadingStyled = styled.h3`
  margin-top: 1.5rem;
  &:first-child {
    margin-top: 0;
  }
`

export const ListStyled = styled.ul`
  margin: 0.75rem 0 0;
  padding-left: 1.25rem;
  list-style: disc;
  color: rgb(209 213 219);
  line-height: 1.6;
  li {
    margin-bottom: 0.4rem;
  }
`

export const PillListStyled = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 0.75rem 0 0;
  padding: 0;
  list-style: none;

  li {
    padding: 0.3rem 0.7rem;
    border: 1px solid rgba(255, 255, 255, 0.15);
    border-radius: 999px;
    background-color: rgba(255, 255, 255, 0.05);
    font-size: 0.875rem;
    color: rgb(229 231 235);
  }
`

export const TechItemStyled = styled(CardStyled)`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  column-gap: 0.75rem;
  align-items: center;

  svg {
    grid-row: span 2;
  }
  strong {
    font-weight: 600;
  }
  p {
    margin-top: 0.1rem;
    font-size: 0.875rem;
  }
  &[data-no-icon='true'] {
    grid-template-columns: minmax(0, 1fr);
  }
`

export const NoteStyled = styled.p`
  margin-top: 1.5rem;
  padding: 0.875rem 1rem;
  border: 1px dashed rgba(255, 255, 255, 0.25);
  border-radius: 12px;
  background-color: rgba(255, 255, 255, 0.03);
  font-size: 0.9375rem;
  line-height: 1.6;
  color: rgb(156 163 175);
`

export const FigureStyled = styled.figure<{ $wide?: boolean }>`
  min-width: 0;
  margin: 0;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 14px;
  background-color: rgb(24 24 27);

  img {
    display: block;
    width: 100%;
    height: auto;
  }
  figcaption {
    padding: 0.75rem 1rem;
    font-size: 0.875rem;
    line-height: 1.5;
    color: rgb(209 213 219);
    border-top: 1px solid rgba(255, 255, 255, 0.1);
  }
`

export const GalleryStyled = styled.ul`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1rem;
  margin: 1.5rem 0 0;
  padding: 0;
  list-style: none;

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.5rem;
    li[data-wide='true'] {
      grid-column: 1 / -1;
    }
  }
  li {
    min-width: 0;
  }
`

export const TableWrapStyled = styled.div`
  margin-top: 1.5rem;
  overflow-x: auto;
`

export const ArchitectureStyled = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1rem;
  margin-top: 1.5rem;

  @media (min-width: 1024px) {
    grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
    align-items: stretch;
  }
`

export const BoxStyled = styled.div<{ $accent?: boolean }>`
  padding: 1rem 1.1rem;
  border: 1px solid
    ${({ $accent }) =>
      $accent ? 'rgba(24, 118, 210, 0.6)' : 'rgba(255, 255, 255, 0.15)'};
  border-radius: 14px;
  background-color: ${({ $accent }) =>
    $accent ? 'rgba(24, 118, 210, 0.08)' : 'rgba(255, 255, 255, 0.03)'};

  h3 {
    margin-bottom: 0.5rem;
  }
  ul {
    margin: 0;
    padding-left: 1.25rem;
    list-style: disc;
    color: rgb(209 213 219);
    line-height: 1.6;
  }
  li {
    margin-bottom: 0.3rem;
  }
  li span {
    color: rgb(156 163 175);
  }
`

export const ConnectorStyled = styled.div`
  display: none;
  align-items: center;
  justify-content: center;
  color: rgb(156 163 175);
  font-size: 0.8125rem;
  text-align: center;
  @media (min-width: 1024px) {
    display: flex;
  }
`
