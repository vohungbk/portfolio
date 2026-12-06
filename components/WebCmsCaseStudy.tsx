import Image from 'next/image'
import Link from 'next/link'
import { FC } from 'react'
import { BiArrowBack, BiLinkExternal } from 'react-icons/bi'
import { FaGithub } from 'react-icons/fa'
import {
  WEB_CMS_GITHUB,
  WEB_CMS_URL,
  adminDashboard,
  architecture,
  dashboardImage,
  gallery,
  keyFeatures,
  overview,
  pageBuilder,
  pageBuilderImage,
  techStack,
} from '../shared/webCmsProject'
import type { CaseStudyImage } from '../shared/webCmsProject'
import {
  ActionsStyled,
  ArchitectureStyled,
  BackLinkStyled,
  BoxStyled,
  CardStyled,
  CaseStudyStyled,
  ConnectorStyled,
  ContainerStyled,
  FigureStyled,
  GalleryStyled,
  GridStyled,
  HeroStyled,
  ListStyled,
  NoteStyled,
  PillListStyled,
  SectionStyled,
  SubheadingStyled,
  TechItemStyled,
  TwoColumnStyled,
} from './styled/CaseStudy.styled'

const ExternalLinks: FC = () => (
  <ActionsStyled>
    <a
      href={WEB_CMS_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Live Demo: Web CMS (opens in a new tab)"
    >
      <BiLinkExternal size={22} aria-hidden="true" />
      <span>Live Demo</span>
    </a>
    <a
      href={WEB_CMS_GITHUB}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="View GitHub: Web CMS source code (opens in a new tab)"
    >
      <FaGithub size={22} aria-hidden="true" />
      <span>View GitHub</span>
    </a>
  </ActionsStyled>
)

const Screenshot: FC<{ image: CaseStudyImage; priority?: boolean }> = ({
  image,
  priority,
}) => (
  <FigureStyled>
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      sizes={
        image.wide
          ? '(min-width: 1280px) 1180px, 90vw'
          : '(min-width: 1280px) 570px, (min-width: 768px) 45vw, 90vw'
      }
      priority={priority}
    />
    <figcaption>{image.caption}</figcaption>
  </FigureStyled>
)

const WebCmsCaseStudy: FC = () => (
  <CaseStudyStyled>
    <ContainerStyled>
      <Link href="/#projects" passHref legacyBehavior>
        <BackLinkStyled>
          <BiArrowBack size={20} aria-hidden="true" />
          Back to projects
        </BackLinkStyled>
      </Link>

      <HeroStyled>
        <h1>Web CMS</h1>
        <p className="tagline">CMS-Powered Business Website</p>
        <p className="summary">
          A full-stack business website built with Next.js, Payload CMS,
          PostgreSQL and TypeScript, with a content admin for editors.
        </p>
        <ExternalLinks />
      </HeroStyled>

      <SectionStyled aria-labelledby="overview-heading">
        <h2 id="overview-heading">Project overview</h2>
        <p className="lead">{overview.summary}</p>
        <GridStyled $min="18rem">
          {overview.facts.map((fact) => (
            <CardStyled key={fact.label}>
              <h3>{fact.label}</h3>
              <p>{fact.value}</p>
            </CardStyled>
          ))}
        </GridStyled>
        <NoteStyled>{overview.demoNote}</NoteStyled>
      </SectionStyled>

      <SectionStyled aria-labelledby="features-heading">
        <h2 id="features-heading">Key features</h2>
        <GridStyled>
          {keyFeatures.map((feature) => (
            <CardStyled key={feature.title}>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </CardStyled>
          ))}
        </GridStyled>
      </SectionStyled>

      <SectionStyled aria-labelledby="architecture-heading">
        <h2 id="architecture-heading">Technical architecture</h2>
        <p className="lead">{architecture.intro}</p>
        <ArchitectureStyled>
          <BoxStyled $accent>
            <h3>One Next.js application</h3>
            <ul>
              {architecture.inApp.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </BoxStyled>
          <ConnectorStyled aria-hidden="true">connects to</ConnectorStyled>
          <BoxStyled>
            <h3>External services</h3>
            <ul>
              {architecture.external.map((item) => (
                <li key={item.name}>
                  {item.name} <span>({item.role})</span>
                </li>
              ))}
            </ul>
          </BoxStyled>
        </ArchitectureStyled>
        <GridStyled $min="18rem">
          {architecture.flows.map((flow) => (
            <CardStyled key={flow.title}>
              <h3>{flow.title}</h3>
              <p>{flow.text}</p>
            </CardStyled>
          ))}
        </GridStyled>
        <SubheadingStyled>Engineering practices</SubheadingStyled>
        <ListStyled>
          {architecture.practices.map((practice) => (
            <li key={practice}>{practice}</li>
          ))}
        </ListStyled>
      </SectionStyled>

      <SectionStyled aria-labelledby="admin-heading">
        <h2 id="admin-heading">CMS Admin Dashboard</h2>
        <p className="lead">{adminDashboard.intro}</p>
        <TwoColumnStyled>
          <div>
            <SubheadingStyled>Collections</SubheadingStyled>
            <PillListStyled aria-label="CMS collections">
              {adminDashboard.collections.map((name) => (
                <li key={name}>{name}</li>
              ))}
              <li>Site Settings (global)</li>
            </PillListStyled>
            <GridStyled $min="14rem">
              {adminDashboard.points.map((point) => (
                <CardStyled key={point.title}>
                  <h3>{point.title}</h3>
                  <p>{point.text}</p>
                </CardStyled>
              ))}
            </GridStyled>
          </div>
          <Screenshot image={dashboardImage} />
        </TwoColumnStyled>
      </SectionStyled>

      <SectionStyled aria-labelledby="builder-heading">
        <h2 id="builder-heading">Page Builder / Content Editor</h2>
        <p className="lead">{pageBuilder.intro}</p>
        <TwoColumnStyled>
          <Screenshot image={pageBuilderImage} />
          <div>
            <SubheadingStyled>Block types</SubheadingStyled>
            <GridStyled $min="13rem">
              {pageBuilder.blocks.map((block) => (
                <CardStyled key={block.name}>
                  <h3>{block.name}</h3>
                  <p>{block.use}</p>
                </CardStyled>
              ))}
            </GridStyled>
            <SubheadingStyled>SEO fields</SubheadingStyled>
            <p className="lead">{pageBuilder.seo}</p>
          </div>
        </TwoColumnStyled>
      </SectionStyled>

      <SectionStyled aria-labelledby="gallery-heading">
        <h2 id="gallery-heading">Screenshots</h2>
        <p className="lead">
          All screenshots come from the running application with the demo
          content.
        </p>
        <GalleryStyled>
          {gallery.map((image) => (
            <li key={image.src} data-wide={image.wide ? 'true' : undefined}>
              <Screenshot image={image} />
            </li>
          ))}
        </GalleryStyled>
      </SectionStyled>

      <SectionStyled aria-labelledby="stack-heading">
        <h2 id="stack-heading">Tech stack</h2>
        {techStack.map((group) => (
          <div key={group.group}>
            <SubheadingStyled>{group.group}</SubheadingStyled>
            <GridStyled $min="16rem">
              {group.items.map((item) => (
                <TechItemStyled
                  key={item.name}
                  data-no-icon={item.Icon ? undefined : 'true'}
                >
                  {item.Icon && (
                    <item.Icon
                      size={28}
                      color={item.color}
                      aria-hidden="true"
                    />
                  )}
                  <strong>{item.name}</strong>
                  <p>{item.detail}</p>
                </TechItemStyled>
              ))}
            </GridStyled>
          </div>
        ))}
      </SectionStyled>

      <SectionStyled aria-labelledby="links-heading">
        <h2 id="links-heading">Live Demo and source code</h2>
        <p className="lead">
          Open the running demo site, or read the source code and the
          documentation on GitHub.
        </p>
        <ExternalLinks />
      </SectionStyled>
    </ContainerStyled>
  </CaseStudyStyled>
)

export default WebCmsCaseStudy
