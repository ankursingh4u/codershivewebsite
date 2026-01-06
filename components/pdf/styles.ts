import { StyleSheet } from "@react-pdf/renderer";

// Brand colors
export const colors = {
  primary: "#7C3AED",
  primaryDark: "#6D28D9",
  secondary: "#EC4899",
  background: "#0A1628",
  backgroundLight: "#0F172A",
  card: "#111827",
  foreground: "#FFFFFF",
  muted: "#94A3B8",
  border: "#374151",
  success: "#10B981",
  cyan: "#06B6D4",
};

// Page dimensions (A4 Landscape)
export const pageSize = {
  width: 842,
  height: 595,
};

export const styles = StyleSheet.create({
  // Page
  page: {
    backgroundColor: colors.background,
    padding: 40,
    fontFamily: "Helvetica",
  },

  // Layout
  container: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
  },

  row: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
  },

  column: {
    display: "flex",
    flexDirection: "column",
  },

  centered: {
    alignItems: "center",
    justifyContent: "center",
  },

  spaceBetween: {
    justifyContent: "space-between",
  },

  // Typography
  title: {
    fontSize: 36,
    fontWeight: "bold",
    color: colors.foreground,
    marginBottom: 16,
  },

  subtitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: colors.foreground,
    marginBottom: 12,
  },

  heading: {
    fontSize: 20,
    fontWeight: "bold",
    color: colors.foreground,
    marginBottom: 8,
  },

  subheading: {
    fontSize: 16,
    fontWeight: "bold",
    color: colors.foreground,
    marginBottom: 6,
  },

  body: {
    fontSize: 12,
    color: colors.muted,
    lineHeight: 1.5,
  },

  bodyLarge: {
    fontSize: 14,
    color: colors.muted,
    lineHeight: 1.6,
  },

  small: {
    fontSize: 10,
    color: colors.muted,
  },

  gradientText: {
    color: colors.primary,
  },

  // Header/Footer
  header: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },

  logo: {
    fontSize: 18,
    fontWeight: "bold",
    color: colors.foreground,
  },

  logoAccent: {
    color: colors.primary,
  },

  footer: {
    position: "absolute",
    bottom: 20,
    left: 40,
    right: 40,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  pageNumber: {
    fontSize: 10,
    color: colors.muted,
  },

  // Cards
  card: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },

  cardSmall: {
    backgroundColor: colors.card,
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },

  // Stats
  statBox: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.border,
    width: 140,
    marginRight: 12,
  },

  statValue: {
    fontSize: 28,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: 4,
  },

  statLabel: {
    fontSize: 11,
    fontWeight: "bold",
    color: colors.foreground,
    textAlign: "center",
  },

  statDescription: {
    fontSize: 9,
    color: colors.muted,
    textAlign: "center",
    marginTop: 2,
  },

  // Grid layouts
  grid2: {
    display: "flex",
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
  },

  grid3: {
    display: "flex",
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },

  grid4: {
    display: "flex",
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },

  gridItem2: {
    width: "48%",
  },

  gridItem3: {
    width: "31%",
  },

  gridItem4: {
    width: "23%",
  },

  // Bullets
  bulletList: {
    marginLeft: 12,
  },

  bulletItem: {
    display: "flex",
    flexDirection: "row",
    marginBottom: 8,
  },

  bullet: {
    width: 6,
    height: 6,
    backgroundColor: colors.primary,
    borderRadius: 3,
    marginRight: 8,
    marginTop: 4,
  },

  bulletText: {
    flex: 1,
    fontSize: 12,
    color: colors.muted,
  },

  // Tags/Badges
  badge: {
    backgroundColor: colors.primary,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 8,
  },

  badgeText: {
    fontSize: 10,
    color: colors.foreground,
    fontWeight: "bold",
  },

  // Divider
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 16,
  },

  // Market flags (country codes)
  flag: {
    fontSize: 24,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: 8,
  },

  // Cover slide specific
  coverTitle: {
    fontSize: 48,
    fontWeight: "bold",
    color: colors.foreground,
    textAlign: "center",
    marginBottom: 12,
  },

  coverSubtitle: {
    fontSize: 24,
    color: colors.primary,
    textAlign: "center",
    marginBottom: 32,
  },

  coverTagline: {
    fontSize: 16,
    color: colors.muted,
    textAlign: "center",
  },

  // Testimonial
  quote: {
    fontSize: 14,
    color: colors.foreground,
    fontStyle: "italic",
    marginBottom: 12,
    lineHeight: 1.6,
  },

  quoteAuthor: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: "bold",
  },

  quoteRole: {
    fontSize: 10,
    color: colors.muted,
  },

  // Team
  teamMember: {
    alignItems: "center",
    width: 200,
    marginRight: 24,
  },

  teamAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary,
    marginBottom: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  teamInitials: {
    fontSize: 28,
    fontWeight: "bold",
    color: colors.foreground,
  },

  teamName: {
    fontSize: 16,
    fontWeight: "bold",
    color: colors.foreground,
    marginBottom: 4,
  },

  teamRole: {
    fontSize: 14,
    color: colors.primary,
    marginBottom: 4,
  },

  teamBio: {
    fontSize: 10,
    color: colors.muted,
    textAlign: "center",
  },

  // Progress bar for use of funds
  progressBar: {
    height: 8,
    backgroundColor: colors.card,
    borderRadius: 4,
    marginBottom: 8,
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
    backgroundColor: colors.primary,
    borderRadius: 4,
  },

  // Partner logos
  partnerBox: {
    backgroundColor: colors.card,
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginRight: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },

  partnerText: {
    fontSize: 11,
    color: colors.muted,
    fontWeight: "bold",
  },
});
