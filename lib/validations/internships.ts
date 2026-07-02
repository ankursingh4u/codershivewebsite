import { z } from "zod";
import { internshipRoles } from "@/lib/internship-roles";

const roleIds: string[] = internshipRoles.map((role) => role.id);
const optionalUrl = z
  .string()
  .trim()
  .optional()
  .or(z.literal(""))
  .refine((value) => !value || /^https:\/\//i.test(value), {
    message: "Use a valid https:// URL",
  });

export const internshipApplicationSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(180),
  phone: z.string().trim().min(7).max(30),
  college: z.string().trim().min(2).max(180),
  roleInterest: z.string().refine((value) => roleIds.includes(value), {
    message: "Select a valid role",
  }),
  skills: z.string().trim().min(2).max(1000),
  portfolioUrl: optionalUrl,
  githubUrl: optionalUrl,
  resumeUrl: optionalUrl,
  message: z.string().trim().max(1500).optional().or(z.literal("")),
  roleAnswer: z.string().trim().max(1000).optional().or(z.literal("")),
});

export const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(8).max(200),
});

export const employeeProfileSchema = z
  .object({
    id: z.string().optional(),
    name: z.string().trim().min(2).max(120),
    slug: z
      .string()
      .trim()
      .min(2)
      .max(80)
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers, and hyphens"),
    role: z.string().trim().min(2).max(120),
    batchLabel: z.string().trim().min(2).max(120),
    photoUrl: optionalUrl,
    shortBio: z.string().trim().min(10).max(1000),
    skills: z.string().trim().min(2).max(500),
    workType: z.enum(["PDF", "WEBSITE"]),
    workUrl: optionalUrl,
    isPublic: z.boolean().default(true),
  })
  .refine((data) => data.workType === "PDF" || Boolean(data.workUrl), {
    message: "Website work profiles require a https:// work URL",
    path: ["workUrl"],
  });

export const applicationStatusSchema = z.object({
  id: z.string().min(1),
  status: z.enum(["NEW", "REVIEWING", "SHORTLISTED", "REJECTED", "HIRED"]),
});
