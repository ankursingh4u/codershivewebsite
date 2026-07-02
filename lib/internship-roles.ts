export const internshipRoles = [
  {
    id: "software_developer",
    title: "Software Developer Trainee",
    description:
      "6-month internship building web applications with React, Node.js, and modern cloud tools. Stipend: Rs.3,000-5,000/month with appraisal in 3 months based on performance.",
    icon: "code",
    requirements: [
      "Basic understanding of JavaScript or TypeScript",
      "Familiarity with React or similar frameworks",
      "Excel and typing skills are a must",
      "Willingness to work on core tasks and other business processes as required",
      "Problem-solving mindset and eagerness to learn",
    ],
    roleQuestion: "Rate your React/Node.js proficiency from 1 to 10.",
  },
  {
    id: "digital_marketer",
    title: "Digital Marketing Intern",
    description:
      "6-month internship driving growth through SEO, content, analytics, and paid campaigns. Stipend: Rs.3,000-5,000/month with appraisal in 3 months based on performance.",
    icon: "trend",
    requirements: [
      "Understanding of digital marketing fundamentals",
      "Experience with SEO or Meta Ads is a plus",
      "Excel and typing skills are a must",
      "Willingness to work on core tasks and other business processes as required",
      "Analytical thinking and creative content mindset",
    ],
    roleQuestion: "Do you have experience with SEO or Meta Ads?",
  },
  {
    id: "hr_intern",
    title: "HR Intern",
    description:
      "6-month internship supporting hiring, documentation, people operations, and team culture. Stipend: Rs.3,000-5,000/month with appraisal in 3 months based on performance.",
    icon: "users",
    requirements: [
      "Strong communication skills",
      "Interest in people management",
      "Excel and typing skills are a must",
      "Willingness to work on core tasks and other business processes as required",
      "Attention to detail and documentation",
    ],
    roleQuestion: "Why are you interested in HR?",
  },
  {
    id: "back_office_executive",
    title: "Back Office Intern (Accountancy)",
    description:
      "6-month internship supporting accountancy and back-office operations. Stipend: Rs.3,000-5,000/month with appraisal in 3 months based on performance.",
    icon: "calculator",
    requirements: [
      "Any graduate, fresher or experienced",
      "Good English communication skills",
      "Excel and typing skills are a must",
      "Willingness to work on core tasks and other business processes as required",
      "Hardworking with commitment to learn",
    ],
    roleQuestion: "How would you rate your MS Office proficiency?",
  },
] as const;

export function getRoleTitle(roleId: string) {
  return internshipRoles.find((role) => role.id === roleId)?.title ?? roleId;
}
