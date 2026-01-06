import React from "react";
import {
  Document,
  Page,
  Text,
  View,
  Link,
  Image,
} from "@react-pdf/renderer";
import { styles, colors } from "./styles";
import {
  companyInfo,
  team,
  problems,
  solution,
  marketOpportunity,
  targetMarkets,
  services,
  businessModel,
  traction,
  caseStudy,
  testimonials,
  partners,
  competitiveAdvantages,
  fundingAsk,
} from "@/lib/pitch-deck-data";

// Header component for all slides
const SlideHeader = ({ title }: { title?: string }) => (
  <View style={styles.header}>
    <Text style={styles.logo}>
      Coders<Text style={styles.logoAccent}>Hive</Text>
    </Text>
    {title && <Text style={styles.small}>{title}</Text>}
  </View>
);

// Footer component for all slides
const SlideFooter = ({ pageNumber }: { pageNumber: number }) => (
  <View style={styles.footer}>
    <Text style={styles.pageNumber}>{companyInfo.website}</Text>
    <Text style={styles.pageNumber}>{pageNumber} / 17</Text>
  </View>
);

// Slide 1: Cover
const CoverSlide = () => (
  <Page size="A4" orientation="landscape" style={styles.page}>
    <View style={[styles.container, styles.centered]}>
      <Image
        src="https://codershivewebsite.vercel.app/logo.png"
        style={{ width: 120, height: 120, marginBottom: 20, borderRadius: 60 }}
      />
      <Text style={styles.coverTitle}>
        Coders<Text style={{ color: colors.primary }}>Hive</Text>
      </Text>
      <Text style={styles.coverSubtitle}>{companyInfo.tagline}</Text>
      <Text style={styles.coverTagline}>{companyInfo.motto}</Text>
      <View style={{ marginTop: 40 }}>
        <Text style={[styles.small, { textAlign: "center" }]}>
          {companyInfo.email} | {companyInfo.phone}
        </Text>
        <Text style={[styles.small, { textAlign: "center", marginTop: 4 }]}>
          {companyInfo.website}
        </Text>
      </View>
    </View>
    <SlideFooter pageNumber={1} />
  </Page>
);

// Slide 2: Problem
const ProblemSlide = () => (
  <Page size="A4" orientation="landscape" style={styles.page}>
    <SlideHeader title="The Problem" />
    <View style={styles.container}>
      <Text style={styles.subtitle}>
        Indian Businesses Face Massive Barriers to Global Expansion
      </Text>
      <View style={[styles.grid2, { marginTop: 20 }]}>
        {problems.map((problem, index) => (
          <View key={index} style={[styles.card, styles.gridItem2]}>
            <Text style={styles.heading}>{problem.title}</Text>
            <Text style={styles.body}>{problem.description}</Text>
          </View>
        ))}
      </View>
      <View style={[styles.card, { marginTop: 16, backgroundColor: colors.backgroundLight }]}>
        <Text style={[styles.bodyLarge, { textAlign: "center" }]}>
          Result: 90% of Indian SMEs abandon global expansion plans due to complexity
        </Text>
      </View>
    </View>
    <SlideFooter pageNumber={2} />
  </Page>
);

// Slide 3: Solution
const SolutionSlide = () => (
  <Page size="A4" orientation="landscape" style={styles.page}>
    <SlideHeader title="Our Solution" />
    <View style={styles.container}>
      <Text style={styles.subtitle}>{solution.title}</Text>
      <Text style={[styles.body, { marginBottom: 20 }]}>
        End-to-end platform for Indian businesses to go global
      </Text>
      <View style={[styles.row, { justifyContent: "space-between" }]}>
        {solution.pillars.map((pillar, index) => (
          <View key={index} style={[styles.card, { width: "23%", alignItems: "center" }]}>
            <View style={[styles.badge, { marginBottom: 12 }]}>
              <Text style={styles.badgeText}>{index + 1}</Text>
            </View>
            <Text style={[styles.subheading, { textAlign: "center" }]}>{pillar.name}</Text>
            <Text style={[styles.small, { textAlign: "center", marginTop: 4 }]}>
              {pillar.description}
            </Text>
          </View>
        ))}
      </View>
    </View>
    <SlideFooter pageNumber={3} />
  </Page>
);

// Slide 4: Market Opportunity
const MarketSlide = () => (
  <Page size="A4" orientation="landscape" style={styles.page}>
    <SlideHeader title="Market Opportunity" />
    <View style={styles.container}>
      <Text style={styles.subtitle}>Massive & Growing Market</Text>
      <View style={[styles.row, { marginTop: 24, justifyContent: "center" }]}>
        <View style={[styles.statBox, { width: 200 }]}>
          <Text style={[styles.statValue, { fontSize: 36 }]}>{marketOpportunity.tam.value}</Text>
          <Text style={styles.statLabel}>{marketOpportunity.tam.label}</Text>
          <Text style={styles.statDescription}>{marketOpportunity.tam.description}</Text>
        </View>
        <View style={[styles.statBox, { width: 200 }]}>
          <Text style={[styles.statValue, { fontSize: 36, color: colors.secondary }]}>
            {marketOpportunity.sam.value}
          </Text>
          <Text style={styles.statLabel}>{marketOpportunity.sam.label}</Text>
          <Text style={styles.statDescription}>{marketOpportunity.sam.description}</Text>
        </View>
        <View style={[styles.statBox, { width: 200 }]}>
          <Text style={[styles.statValue, { fontSize: 36, color: colors.cyan }]}>
            {marketOpportunity.som.value}
          </Text>
          <Text style={styles.statLabel}>{marketOpportunity.som.label}</Text>
          <Text style={styles.statDescription}>{marketOpportunity.som.description}</Text>
        </View>
      </View>
      <View style={[styles.card, { marginTop: 24, backgroundColor: colors.backgroundLight }]}>
        <Text style={[styles.bodyLarge, { textAlign: "center" }]}>
          {marketOpportunity.growth}
        </Text>
      </View>
    </View>
    <SlideFooter pageNumber={4} />
  </Page>
);

// Slide 5: Target Markets
const TargetMarketsSlide = () => (
  <Page size="A4" orientation="landscape" style={styles.page}>
    <SlideHeader title="Target Markets" />
    <View style={styles.container}>
      <Text style={styles.subtitle}>Four Key Markets for Indian Expansion</Text>
      <View style={[styles.row, { marginTop: 16, justifyContent: "space-between" }]}>
        {targetMarkets.map((market, index) => (
          <View key={index} style={[styles.card, { width: "23%" }]}>
            <Text style={styles.flag}>{market.flag}</Text>
            <Text style={styles.subheading}>{market.country}</Text>
            <View style={styles.divider} />
            {market.offerings.map((offering, i) => (
              <View key={i} style={styles.bulletItem}>
                <View style={styles.bullet} />
                <Text style={styles.bulletText}>{offering}</Text>
              </View>
            ))}
            <View style={{ marginTop: 8 }}>
              <Text style={[styles.small, { color: colors.primary }]}>
                Timeline: {market.timeline}
              </Text>
            </View>
          </View>
        ))}
      </View>
    </View>
    <SlideFooter pageNumber={5} />
  </Page>
);

// Slide 6: Service - Incorporation
const IncorporationSlide = () => (
  <Page size="A4" orientation="landscape" style={styles.page}>
    <SlideHeader title="Pillar 1" />
    <View style={styles.container}>
      <Text style={styles.subtitle}>{services.incorporation.title}</Text>
      <Text style={[styles.body, { marginBottom: 20 }]}>
        Company formation in US, UK, UAE & Singapore - fully compliant
      </Text>
      <View style={styles.grid2}>
        {services.incorporation.items.map((item, index) => (
          <View key={index} style={[styles.card, styles.gridItem2]}>
            <Text style={styles.subheading}>{item.name}</Text>
            <Text style={styles.body}>{item.description}</Text>
          </View>
        ))}
      </View>
      <View style={[styles.row, { marginTop: 16, justifyContent: "center" }]}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Delaware LLC</Text>
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>C-Corp</Text>
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>UK Ltd</Text>
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>UAE Free Zone</Text>
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>SG Pte Ltd</Text>
        </View>
      </View>
    </View>
    <SlideFooter pageNumber={6} />
  </Page>
);

// Slide 7: Service - Payments
const PaymentsSlide = () => (
  <Page size="A4" orientation="landscape" style={styles.page}>
    <SlideHeader title="Pillar 2" />
    <View style={styles.container}>
      <Text style={styles.subtitle}>{services.payments.title}</Text>
      <Text style={[styles.body, { marginBottom: 20 }]}>
        Multi-currency accounts with full FIRC compliance for Indian businesses
      </Text>
      <View style={styles.grid2}>
        {services.payments.items.map((item, index) => (
          <View key={index} style={[styles.card, styles.gridItem2]}>
            <Text style={styles.subheading}>{item.name}</Text>
            <Text style={styles.body}>{item.description}</Text>
          </View>
        ))}
      </View>
      <View style={[styles.card, { marginTop: 16, backgroundColor: colors.backgroundLight }]}>
        <Text style={[styles.bodyLarge, { textAlign: "center" }]}>
          Accept payments in USD, GBP, AED, SGD - settle to INR seamlessly
        </Text>
      </View>
    </View>
    <SlideFooter pageNumber={7} />
  </Page>
);

// Slide 8: Service - Infrastructure
const InfrastructureSlide = () => (
  <Page size="A4" orientation="landscape" style={styles.page}>
    <SlideHeader title="Pillar 3" />
    <View style={styles.container}>
      <Text style={styles.subtitle}>{services.infrastructure.title}</Text>
      <Text style={[styles.body, { marginBottom: 20 }]}>
        Build world-class digital infrastructure for international markets
      </Text>
      <View style={styles.grid2}>
        {services.infrastructure.items.map((item, index) => (
          <View key={index} style={[styles.card, styles.gridItem2]}>
            <Text style={styles.subheading}>{item.name}</Text>
            <Text style={styles.body}>{item.description}</Text>
          </View>
        ))}
      </View>
    </View>
    <SlideFooter pageNumber={8} />
  </Page>
);

// Slide 9: Service - Marketing
const MarketingSlide = () => (
  <Page size="A4" orientation="landscape" style={styles.page}>
    <SlideHeader title="Pillar 4" />
    <View style={styles.container}>
      <Text style={styles.subtitle}>{services.marketing.title}</Text>
      <Text style={[styles.body, { marginBottom: 20 }]}>
        Reach and convert international customers with localized strategies
      </Text>
      <View style={styles.grid2}>
        {services.marketing.items.map((item, index) => (
          <View key={index} style={[styles.card, styles.gridItem2]}>
            <Text style={styles.subheading}>{item.name}</Text>
            <Text style={styles.body}>{item.description}</Text>
          </View>
        ))}
      </View>
    </View>
    <SlideFooter pageNumber={9} />
  </Page>
);

// Slide 10: Business Model
const BusinessModelSlide = () => (
  <Page size="A4" orientation="landscape" style={styles.page}>
    <SlideHeader title="Business Model" />
    <View style={styles.container}>
      <Text style={styles.subtitle}>Revenue Streams</Text>
      <View style={[styles.grid2, { marginTop: 16 }]}>
        {businessModel.revenueStreams.map((stream, index) => (
          <View key={index} style={[styles.card, styles.gridItem2]}>
            <Text style={styles.subheading}>{stream.name}</Text>
            <Text style={styles.body}>{stream.description}</Text>
          </View>
        ))}
      </View>
      <View style={[styles.row, { marginTop: 20, justifyContent: "space-between" }]}>
        <View style={[styles.card, { width: "48%" }]}>
          <Text style={styles.subheading}>Pricing</Text>
          <Text style={styles.body}>{businessModel.pricing}</Text>
        </View>
        <View style={[styles.card, { width: "48%" }]}>
          <Text style={styles.subheading}>Payment Terms</Text>
          <Text style={styles.body}>{businessModel.paymentTerms}</Text>
        </View>
      </View>
    </View>
    <SlideFooter pageNumber={10} />
  </Page>
);

// Slide 11: Traction
const TractionSlide = () => (
  <Page size="A4" orientation="landscape" style={styles.page}>
    <SlideHeader title="Traction" />
    <View style={styles.container}>
      <Text style={styles.subtitle}>Proven Results</Text>
      <View style={[styles.row, { marginTop: 24, justifyContent: "center", flexWrap: "wrap" }]}>
        {traction.map((item, index) => (
          <View key={index} style={styles.statBox}>
            <Text style={styles.statValue}>{item.value}</Text>
            <Text style={styles.statLabel}>{item.label}</Text>
            <Text style={styles.statDescription}>{item.description}</Text>
          </View>
        ))}
      </View>
    </View>
    <SlideFooter pageNumber={11} />
  </Page>
);

// Slide 12: Case Study
const CaseStudySlide = () => (
  <Page size="A4" orientation="landscape" style={styles.page}>
    <SlideHeader title="Case Study" />
    <View style={styles.container}>
      <Text style={styles.subtitle}>{caseStudy.title}</Text>
      <Text style={[styles.bodyLarge, { marginBottom: 20 }]}>{caseStudy.description}</Text>
      <View style={[styles.row, { justifyContent: "center", marginBottom: 20 }]}>
        {caseStudy.metrics.map((metric, index) => (
          <View key={index} style={styles.statBox}>
            <Text style={styles.statValue}>{metric.value}</Text>
            <Text style={styles.statLabel}>{metric.label}</Text>
          </View>
        ))}
      </View>
      <View style={styles.card}>
        <Text style={styles.subheading}>Services Used</Text>
        <View style={[styles.row, { marginTop: 8, flexWrap: "wrap" }]}>
          {caseStudy.services.map((service, index) => (
            <View key={index} style={styles.badge}>
              <Text style={styles.badgeText}>{service}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
    <SlideFooter pageNumber={12} />
  </Page>
);

// Slide 13: Testimonials
const TestimonialsSlide = () => (
  <Page size="A4" orientation="landscape" style={styles.page}>
    <SlideHeader title="Testimonials" />
    <View style={styles.container}>
      <Text style={styles.subtitle}>What Our Clients Say</Text>
      <View style={[styles.grid3, { marginTop: 16 }]}>
        {testimonials.map((testimonial, index) => (
          <View key={index} style={[styles.card, styles.gridItem3]}>
            <Text style={styles.quote}>&quot;{testimonial.quote}&quot;</Text>
            <Text style={styles.quoteAuthor}>{testimonial.author}</Text>
            <Text style={styles.quoteRole}>
              {testimonial.role}, {testimonial.company}
            </Text>
          </View>
        ))}
      </View>
    </View>
    <SlideFooter pageNumber={13} />
  </Page>
);

// Slide 14: Partners
const PartnersSlide = () => (
  <Page size="A4" orientation="landscape" style={styles.page}>
    <SlideHeader title="Partners" />
    <View style={styles.container}>
      <Text style={styles.subtitle}>Strategic Partnerships</Text>
      <Text style={[styles.body, { marginBottom: 24 }]}>
        Direct integrations with leading global platforms
      </Text>
      <View style={[styles.row, { flexWrap: "wrap", justifyContent: "center" }]}>
        {partners.map((partner, index) => (
          <View key={index} style={styles.partnerBox}>
            <Text style={styles.partnerText}>{partner}</Text>
          </View>
        ))}
      </View>
      <View style={[styles.card, { marginTop: 24, backgroundColor: colors.backgroundLight }]}>
        <Text style={[styles.bodyLarge, { textAlign: "center" }]}>
          Official partners enabling seamless global expansion
        </Text>
      </View>
    </View>
    <SlideFooter pageNumber={14} />
  </Page>
);

// Slide 15: Competitive Advantage
const CompetitiveSlide = () => (
  <Page size="A4" orientation="landscape" style={styles.page}>
    <SlideHeader title="Why Us" />
    <View style={styles.container}>
      <Text style={styles.subtitle}>Our Competitive Advantage</Text>
      <View style={{ marginTop: 12 }}>
        {competitiveAdvantages.map((advantage, index) => (
          <View key={index} style={[styles.cardSmall, { marginBottom: 6, padding: 10 }]}>
            <View style={styles.row}>
              <View style={[styles.badge, { marginRight: 10 }]}>
                <Text style={styles.badgeText}>{index + 1}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.subheading, { marginBottom: 2, fontSize: 14 }]}>{advantage.title}</Text>
                <Text style={[styles.body, { fontSize: 10 }]}>{advantage.description}</Text>
              </View>
            </View>
          </View>
        ))}
      </View>
    </View>
    <SlideFooter pageNumber={15} />
  </Page>
);

// Slide 16: Team
const TeamSlide = () => (
  <Page size="A4" orientation="landscape" style={styles.page}>
    <SlideHeader title="Team" />
    <View style={styles.container}>
      <Text style={styles.subtitle}>Leadership Team</Text>
      <Text style={[styles.body, { marginBottom: 24, textAlign: "center" }]}>
        Combined 30+ years in Fintech and Global Payments
      </Text>
      <View style={[styles.row, { justifyContent: "center" }]}>
        {team.map((member, index) => (
          <View key={index} style={styles.teamMember}>
            <View style={styles.teamAvatar}>
              <Text style={styles.teamInitials}>
                {member.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </Text>
            </View>
            <Text style={styles.teamName}>{member.name}</Text>
            <Text style={styles.teamRole}>{member.role}</Text>
            <Text style={styles.teamBio}>{member.background}</Text>
            {member.linkedin && (
              <Link src={`https://${member.linkedin}`}>
                <Text style={[styles.small, { color: colors.cyan, marginTop: 4 }]}>
                  LinkedIn
                </Text>
              </Link>
            )}
          </View>
        ))}
      </View>
    </View>
    <SlideFooter pageNumber={16} />
  </Page>
);

// Slide 17: The Ask
const AskSlide = () => (
  <Page size="A4" orientation="landscape" style={styles.page}>
    <SlideHeader title="Investment" />
    <View style={styles.container}>
      <Text style={styles.subtitle}>The Ask</Text>
      <View style={[styles.row, { marginTop: 16, justifyContent: "space-between" }]}>
        <View style={[styles.card, { width: "45%" }]}>
          <Text style={[styles.heading, { color: colors.primary }]}>
            Seeking {fundingAsk.amount}
          </Text>
          <Text style={[styles.subheading, { marginTop: 16 }]}>Use of Funds</Text>
          {fundingAsk.useOfFunds.map((item, index) => (
            <View key={index} style={{ marginTop: 12 }}>
              <View style={[styles.row, styles.spaceBetween]}>
                <Text style={styles.body}>{item.category}</Text>
                <Text style={[styles.body, { color: colors.foreground }]}>{item.percentage}%</Text>
              </View>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: `${item.percentage}%` }]} />
              </View>
            </View>
          ))}
        </View>
        <View style={[styles.card, { width: "45%" }]}>
          <Text style={styles.subheading}>12-Month Milestones</Text>
          <View style={{ marginTop: 12 }}>
            {fundingAsk.milestones.map((milestone, index) => (
              <View key={index} style={styles.bulletItem}>
                <View style={[styles.bullet, { backgroundColor: colors.success }]} />
                <Text style={styles.bulletText}>{milestone}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>
      <View style={[styles.card, { marginTop: 20, backgroundColor: colors.primary }]}>
        <Text style={[styles.bodyLarge, { textAlign: "center", color: colors.foreground }]}>
          Contact: {companyInfo.email} | {companyInfo.phone}
        </Text>
      </View>
    </View>
    <SlideFooter pageNumber={17} />
  </Page>
);

// Main Document
const PitchDeckDocument = () => (
  <Document
    title="CodersHive Investor Pitch Deck"
    author="CodersHive"
    subject="Investment Opportunity - Take Your Indian Business Global"
    keywords="startup, pitch deck, investment, global expansion, fintech"
  >
    <CoverSlide />
    <ProblemSlide />
    <SolutionSlide />
    <MarketSlide />
    <TargetMarketsSlide />
    <IncorporationSlide />
    <PaymentsSlide />
    <InfrastructureSlide />
    <MarketingSlide />
    <BusinessModelSlide />
    <TractionSlide />
    <CaseStudySlide />
    <TestimonialsSlide />
    <PartnersSlide />
    <CompetitiveSlide />
    <TeamSlide />
    <AskSlide />
  </Document>
);

export default PitchDeckDocument;
