"use client";

import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import Button from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { internshipRoles } from "@/lib/internship-roles";

type ApplicationFormData = {
  name: string;
  email: string;
  phone: string;
  college: string;
  roleInterest: string;
  skills: string;
  portfolioUrl: string;
  githubUrl: string;
  resumeUrl: string;
  message: string;
  roleAnswer: string;
  resumeFile: FileList;
};

export default function InternshipApplicationForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<ApplicationFormData>({
    defaultValues: {
      roleInterest: "",
    },
  });

  const selectedRoleId = watch("roleInterest");
  const selectedRole = useMemo(
    () => internshipRoles.find((role) => role.id === selectedRoleId),
    [selectedRoleId]
  );

  const onSubmit = async (data: ApplicationFormData) => {
    setStatus("submitting");
    setError("");

    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      if (key === "resumeFile") return;
      formData.append(key, typeof value === "string" ? value : "");
    });
    if (data.resumeFile?.[0]) {
      formData.append("resumeFile", data.resumeFile[0]);
    }

    const response = await fetch("/api/internship-applications", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      const body = await response.json().catch(() => ({}));
      setError(body.error || "Could not submit your application.");
      setStatus("error");
      return;
    }

    reset();
    setStatus("success");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="glass rounded-2xl p-6 lg:p-8 space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#F472B6]">
          Apply Now
        </p>
        <h2 className="mt-2 text-2xl font-bold text-white">Start your CodersHive application</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <Input
          label="Full Name *"
          {...register("name", { required: "Name is required" })}
          error={errors.name?.message}
        />
        <Input
          label="Email *"
          type="email"
          {...register("email", { required: "Email is required" })}
          error={errors.email?.message}
        />
        <Input
          label="Phone *"
          {...register("phone", { required: "Phone is required" })}
          error={errors.phone?.message}
        />
        <Input
          label="College / Institution *"
          {...register("college", { required: "College is required" })}
          error={errors.college?.message}
        />
      </div>

      <Select
        label="Role Interest *"
        options={[
          { value: "", label: "Select an open position" },
          ...internshipRoles.map((role) => ({ value: role.id, label: role.title })),
        ]}
        {...register("roleInterest", { required: "Select a role" })}
        error={errors.roleInterest?.message}
      />

      {selectedRole && (
        <Textarea
          label={`${selectedRole.roleQuestion} *`}
          {...register("roleAnswer", { required: "This answer is required" })}
          error={errors.roleAnswer?.message}
        />
      )}

      <Textarea
        label="Skills *"
        placeholder="React, Excel, content writing, recruitment, Tally..."
        {...register("skills", { required: "Share at least a few skills" })}
        error={errors.skills?.message}
      />

      <div className="grid md:grid-cols-3 gap-5">
        <Input label="Portfolio URL" type="url" {...register("portfolioUrl")} />
        <Input label="GitHub URL" type="url" {...register("githubUrl")} />
        <Input label="Resume URL" type="url" {...register("resumeUrl")} />
      </div>
      <Input label="Resume PDF Upload" type="file" accept="application/pdf" {...register("resumeFile")} />

      <Textarea
        label="Message"
        placeholder="Tell us why you want to work with CodersHive."
        {...register("message")}
      />

      {status === "success" && (
        <p className="rounded-lg border border-green-500/30 bg-green-500/10 p-3 text-sm text-green-300">
          Application received. The CodersHive team will review it shortly.
        </p>
      )}
      {status === "error" && (
        <p className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">
          {error}
        </p>
      )}

      <Button type="submit" className="w-full" disabled={status === "submitting"}>
        {status === "submitting" ? "Submitting..." : "Submit Application"}
      </Button>
    </form>
  );
}
