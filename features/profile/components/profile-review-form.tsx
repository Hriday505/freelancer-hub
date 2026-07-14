"use client";

import type { ReactNode } from "react";
import { useState,useEffect } from "react";
import { useRouter } from "next/navigation";
import { getcountries, getstates,getcities, type CountryOption, type StateOption, type CityOption } from "@/features/locations/api/location-api";
import {
  Controller,
  type Control,
  type FieldPath,
  type  UseFormReturn,
  useFieldArray,
  useForm,
  useWatch,
 
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import {
  Availability,
  CareerSwitchIntent,
  ExperienceLevel,
  JobSearchStatus,
  PreferredJobType,
  RelocationPreference,
  VisaSponsorshipNeed,
  WorkMode,
} from "@/generated/prisma/enums";

import { type ProfileInput } from "@/lib/validations/profile";
import { ProfileDraftOutput } from "@/lib/validations/resumedraft";
import {
  profileReviewSchema,
  type ProfileReviewInput,
} from "@/lib/validations/profile-review";
import { saveProfile } from "@/features/profile/api/profile-api";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  BriefcaseBusiness,
  FileText,
  Globe,
  MapPin,
  Settings2,
  UserRound,
} from "lucide-react";



type Props = {
  profileDraft: ProfileDraftOutput;
};

const inputClassName =
  "h-11 rounded-xl border-emerald-100 bg-white/90 px-4 text-sm shadow-none placeholder:text-slate-400 focus-visible:border-emerald-300 focus-visible:ring-4 focus-visible:ring-emerald-100";

const textareaClassName =
  "flex min-h-[120px] w-full rounded-2xl border border-emerald-100 bg-white/90 px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus-visible:border-emerald-300 focus-visible:ring-4 focus-visible:ring-emerald-100";

const selectClassName =
  "h-11 w-full rounded-xl border border-emerald-100 bg-white/90 px-4 text-sm text-slate-900 outline-none focus-visible:border-emerald-300 focus-visible:ring-4 focus-visible:ring-emerald-100";

function normalizeStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];

  return value
    .map((item) => {
      if (typeof item === "string") return item;
      if (item && typeof item === "object") return JSON.stringify(item);
      return String(item ?? "");
    })
    .map((item) => item.trim())
    .filter(Boolean);
}

export default function ProfileReview({ profileDraft }: Props) {
  const router = useRouter();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const draft = profileDraft as Partial<ProfileReviewInput["profile"]> & {
    education?: unknown;
  };

  const form = useForm<ProfileReviewInput>({
    resolver: zodResolver(profileReviewSchema),
    defaultValues: {
      profile: {
        fullName: draft.fullName ?? "",
        professionalTitle: draft.professionalTitle ?? "",
        phone: draft.phone ?? "",
        totalExperienceYears: draft.totalExperienceYears ?? 0,
        inferredExperienceLevel: draft.inferredExperienceLevel ?? undefined,

        currentCompany: draft.currentCompany ?? "",
        currentRole: draft.currentRole ?? "",
        currentLocation: draft.currentLocation ?? "",

        portfolioUrl: draft.portfolioUrl ?? "",
        linkedinUrl: draft.linkedinUrl ?? "",
        githubUrl: draft.githubUrl ?? "",

        resumeText: draft.resumeText ?? "",

        primarySkills: normalizeStringArray(draft.primarySkills),
        tools: normalizeStringArray(draft.tools),
        education: normalizeStringArray(draft.education),
        languages: normalizeStringArray(draft.languages),
        domainSkills: normalizeStringArray(draft.domainSkills),
        certifications: normalizeStringArray(draft.certifications),

        careerGoal: draft.careerGoal ?? "",
      },

      jobPreference: {
        targetJobTitle: draft.professionalTitle ?? "",
        suggestedJobTitles: draft.professionalTitle
          ? [draft.professionalTitle]
          : [],
        targetExperienceLevel: draft.inferredExperienceLevel ?? undefined,

        jobSearchStatus: undefined,
        availability: undefined,
        customAvailabilityDays: undefined,

        preferredWorkModes: [],
        preferredJobTypes: [],

        careerSwitchIntent: undefined,
        relocationPreference: undefined,
        visaSponsorshipNeed: undefined,

        preferredIndustries: normalizeStringArray(draft.domainSkills),
        preferredLanguages: normalizeStringArray(draft.languages),

        expectedSalaryText: "",
        isSalaryPrivate: true,
      },

      preferredLocations: [
        {
          countryCode: "",
          countryName: "",
          stateCode: "",
          stateName: "",
          cityName: "",
          workMode: "UNKNOWN",
          remoteScope: "",
          priority: 1,
        },
      ],
    },
  });

  const {
    fields: locationFields,
    append: appendLocation,
    remove: removeLocation,
  } = useFieldArray({
    control: form.control,
    name: "preferredLocations",
  });

  const watchedAvailability = useWatch({
    control: form.control,
    name: "jobPreference.availability",
  });

  const watchedPreferredLocations =
    useWatch({
      control: form.control,
      name: "preferredLocations",
    }) ?? [];

  const saveProfileMutation = useMutation({
    mutationFn: saveProfile,
  });

  async function onSubmit(values: ProfileReviewInput) {
    try {
      setErrorMessage(null);

      const payload: ProfileInput = {
        ...values,
        jobPreference: {
          ...values.jobPreference,
          customAvailabilityDays:
            values.jobPreference.availability === "CUSTOM"
              ? values.jobPreference.customAvailabilityDays
              : undefined,
        },
        preferredLocations: values.preferredLocations.map((location, index) => ({
          ...location,
          priority: location.priority || index + 1,
          remoteScope:
            location.workMode === "REMOTE" || location.workMode === "FLEXIBLE"
              ? location.remoteScope
              : undefined,
        })),
      };

      await saveProfileMutation.mutateAsync(payload);

      sessionStorage.removeItem("job_profile_draft");
      router.push("/dashboard");
      router.refresh();
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Something went wrong"
      );
    }
  }

  return (
    <main className="min-h-[calc(100vh-10rem)]">
      <div className="relative overflow-hidden rounded-[2rem] border border-emerald-100 bg-[radial-gradient(circle_at_top,_rgba(190,242,223,0.75),_rgba(241,248,244,0.96)_42%,_white_72%)] p-4 shadow-[0_30px_80px_-45px_rgba(20,83,45,0.4)] sm:p-6 lg:p-8">
        <div className="pointer-events-none absolute inset-x-10 top-0 h-24 rounded-full bg-emerald-100/70 blur-3xl" />

        <div className="relative grid gap-6">
          <Card className="rounded-[1.75rem] border border-white/70 bg-white/85 py-0 shadow-[0_22px_60px_-38px_rgba(15,23,42,0.45)] backdrop-blur">
            <CardContent className="p-0">
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="grid gap-8 p-5 sm:p-7 lg:p-8"
              >
                <div className="space-y-3">
                  <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium tracking-[0.18em] text-emerald-700 uppercase">
                    Profile Review
                  </span>

                  <div className="space-y-2">
                    <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                      Review the draft and make it truly yours
                    </h1>
                    <p className="max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
                      We pulled the main details from your resume. Now confirm
                      your profile, job preference, and preferred locations so
                      JobPilot AI can match better jobs later.
                    </p>
                  </div>
                </div>

                <Section
                  icon={<UserRound className="size-5 text-emerald-600" />}
                  title="Basic profile"
                  description="This is the candidate profile extracted from the resume."
                >
                  <div className="grid gap-4 md:grid-cols-2">
                    <Field
                      label="Full name"
                      error={form.formState.errors.profile?.fullName?.message}
                    >
                      <Input
                        className={inputClassName}
                        placeholder="Your full name"
                        {...form.register("profile.fullName")}
                      />
                    </Field>

                    <Field
                      label="Phone"
                      error={form.formState.errors.profile?.phone?.message}
                    >
                      <Input
                        className={inputClassName}
                        placeholder="+91 9876543210"
                        {...form.register("profile.phone")}
                      />
                    </Field>

                    <Field
                      label="Professional title"
                      error={
                        form.formState.errors.profile?.professionalTitle
                          ?.message
                      }
                    >
                      <Input
                        className={inputClassName}
                        placeholder="Frontend Developer, HR Executive, Sales Manager"
                        {...form.register("profile.professionalTitle")}
                      />
                    </Field>

                    <Field
                      label="Total experience"
                      error={
                        form.formState.errors.profile?.totalExperienceYears
                          ?.message
                      }
                    >
                      <Input
                        type="number"
                        className={inputClassName}
                        placeholder="4"
                        {...form.register("profile.totalExperienceYears", {
                          valueAsNumber: true,
                        })}
                      />
                    </Field>

                    <EnumSelect
                      control={form.control}
                      name="profile.inferredExperienceLevel"
                      label="Inferred experience level"
                      placeholder="Select current level"
                      options={Object.values(ExperienceLevel)}
                      error={
                        form.formState.errors.profile?.inferredExperienceLevel
                          ?.message
                      }
                    />

                    <Field label="Current location">
                      <Input
                        className={inputClassName}
                        placeholder="Kolkata, India"
                        {...form.register("profile.currentLocation")}
                      />
                    </Field>

                    <Field label="Current company">
                      <Input
                        className={inputClassName}
                        placeholder="Your current company"
                        {...form.register("profile.currentCompany")}
                      />
                    </Field>

                    <Field label="Current role">
                      <Input
                        className={inputClassName}
                        placeholder="Software Engineer"
                        {...form.register("profile.currentRole")}
                      />
                    </Field>
                  </div>
                </Section>

                <Separator className="bg-emerald-100" />

                <Section
                  icon={<Globe className="size-5 text-emerald-600" />}
                  title="Links and presence"
                  description="Add links so recruiters can verify your work and public profile."
                >
                  <div className="grid gap-4 md:grid-cols-3">
                    <Field
                      label="Portfolio URL"
                      error={
                        form.formState.errors.profile?.portfolioUrl?.message
                      }
                    >
                      <Input
                        className={inputClassName}
                        placeholder="https://yourportfolio.com"
                        {...form.register("profile.portfolioUrl")}
                      />
                    </Field>

                    <Field
                      label="LinkedIn URL"
                      error={form.formState.errors.profile?.linkedinUrl?.message}
                    >
                      <Input
                        className={inputClassName}
                        placeholder="https://linkedin.com/in/you"
                        {...form.register("profile.linkedinUrl")}
                      />
                    </Field>

                    <Field
                      label="GitHub URL"
                      error={form.formState.errors.profile?.githubUrl?.message}
                    >
                      <Input
                        className={inputClassName}
                        placeholder="https://github.com/you"
                        {...form.register("profile.githubUrl")}
                      />
                    </Field>
                  </div>
                </Section>

                <Separator className="bg-emerald-100" />

                <Section
                  icon={<FileText className="size-5 text-emerald-600" />}
                  title="Resume, skills, and professional strengths"
                  description="These fields are general for developers, HR, managers, sales, finance, marketing, and other roles."
                >
                  <div className="grid gap-4">
                    <Field
                      label="Resume text"
                      error={form.formState.errors.profile?.resumeText?.message}
                    >
                      <textarea
                        className={`${textareaClassName} min-h-[220px]`}
                        placeholder="Extracted resume text"
                        {...form.register("profile.resumeText")}
                      />
                    </Field>

                    <div className="grid gap-4 md:grid-cols-2">
                      <CommaArrayField
                        control={form.control}
                        name="profile.primarySkills"
                        label="Primary skills"
                        placeholder="React, Recruitment, Sales, Payroll, Operations"
                        error={
                          form.formState.errors.profile?.primarySkills?.message
                        }
                      />

                      <CommaArrayField
                        control={form.control}
                        name="profile.tools"
                        label="Tools"
                        placeholder="Git, Excel, Zoho, Jira, Tally, Figma"
                        error={form.formState.errors.profile?.tools?.message}
                      />

                      <CommaArrayField
                        control={form.control}
                        name="profile.languages"
                        label="Languages"
                        placeholder="English, Hindi, Bengali"
                        error={form.formState.errors.profile?.languages?.message}
                      />

                      <CommaArrayField
                        control={form.control}
                        name="profile.domainSkills"
                        label="Domain skills"
                        placeholder="SaaS, HR Operations, Finance, Retail, Logistics"
                        error={
                          form.formState.errors.profile?.domainSkills?.message
                        }
                      />

                      <CommaArrayField
                        control={form.control}
                        name="profile.certifications"
                        label="Certifications"
                        placeholder="AWS Certified, HR Generalist, PMP"
                        error={
                          form.formState.errors.profile?.certifications?.message
                        }
                      />

                      <CommaArrayField
                        control={form.control}
                        name="profile.education"
                        label="Education"
                        placeholder="B.Tech CSE, MBA HR, B.Com"
                        error={form.formState.errors.profile?.education?.message}
                      />
                    </div>

                    <Field
                      label="Career goal"
                      error={form.formState.errors.profile?.careerGoal?.message}
                    >
                      <textarea
                        className={`${textareaClassName} min-h-[140px]`}
                        placeholder="Only keep this if your resume clearly mentions a career objective or professional summary."
                        {...form.register("profile.careerGoal")}
                      />
                    </Field>
                  </div>
                </Section>

                <Separator className="bg-emerald-100" />

                <Section
                  icon={
                    <BriefcaseBusiness className="size-5 text-emerald-600" />
                  }
                  title="Job preference"
                  description="This is what the user wants now. It is separate from resume-extracted profile data."
                >
                  <div className="grid gap-4 md:grid-cols-2">
                    <Field
                      label="Target job title"
                      error={
                        form.formState.errors.jobPreference?.targetJobTitle
                          ?.message
                      }
                    >
                      <Input
                        className={inputClassName}
                        placeholder="Next.js Developer, HR Manager, Sales Executive"
                        {...form.register("jobPreference.targetJobTitle")}
                      />
                    </Field>

                    <CommaArrayField
                      control={form.control}
                      name="jobPreference.suggestedJobTitles"
                      label="AI suggested job titles"
                      placeholder="Frontend Developer, React Developer, UI Developer"
                      error={
                        form.formState.errors.jobPreference?.suggestedJobTitles
                          ?.message
                      }
                    />

                    <EnumSelect
                      control={form.control}
                      name="jobPreference.targetExperienceLevel"
                      label="Target experience level"
                      placeholder="Select target level"
                      options={Object.values(ExperienceLevel)}
                      error={
                        form.formState.errors.jobPreference
                          ?.targetExperienceLevel?.message
                      }
                    />

                    <EnumSelect
                      control={form.control}
                      name="jobPreference.jobSearchStatus"
                      label="Job search status"
                      placeholder="Select job search status"
                      options={Object.values(JobSearchStatus)}
                      error={
                        form.formState.errors.jobPreference?.jobSearchStatus
                          ?.message
                      }
                    />

                    <EnumSelect
                      control={form.control}
                      name="jobPreference.availability"
                      label="Availability / notice period"
                      placeholder="Select availability"
                      options={Object.values(Availability)}
                      error={
                        form.formState.errors.jobPreference?.availability
                          ?.message
                      }
                    />

                    {watchedAvailability === "CUSTOM" && (
                      <Field
                        label="Custom availability days"
                        error={
                          form.formState.errors.jobPreference
                            ?.customAvailabilityDays?.message
                        }
                      >
                        <Input
                          type="number"
                          className={inputClassName}
                          placeholder="45"
                          {...form.register(
                            "jobPreference.customAvailabilityDays"
                          )}
                        />
                      </Field>
                    )}

                    <EnumSelect
                      control={form.control}
                      name="jobPreference.careerSwitchIntent"
                      label="Career switch intent"
                      placeholder="Select career switch intent"
                      options={Object.values(CareerSwitchIntent)}
                      error={
                        form.formState.errors.jobPreference?.careerSwitchIntent
                          ?.message
                      }
                    />

                    <EnumSelect
                      control={form.control}
                      name="jobPreference.relocationPreference"
                      label="Relocation preference"
                      placeholder="Select relocation preference"
                      options={Object.values(RelocationPreference)}
                      error={
                        form.formState.errors.jobPreference
                          ?.relocationPreference?.message
                      }
                    />

                    <EnumSelect
                      control={form.control}
                      name="jobPreference.visaSponsorshipNeed"
                      label="Visa sponsorship needed"
                      placeholder="Select visa sponsorship"
                      options={Object.values(VisaSponsorshipNeed)}
                      error={
                        form.formState.errors.jobPreference
                          ?.visaSponsorshipNeed?.message
                      }
                    />

                    <Field label="Expected salary">
                      <Input
                        className={inputClassName}
                        placeholder="₹8 LPA, ₹50,000/month, Negotiable"
                        {...form.register("jobPreference.expectedSalaryText")}
                      />
                    </Field>

                    <CommaArrayField
                      control={form.control}
                      name="jobPreference.preferredIndustries"
                      label="Preferred industries"
                      placeholder="IT, Healthcare, Finance, Education, Retail"
                      error={
                        form.formState.errors.jobPreference
                          ?.preferredIndustries?.message
                      }
                    />

                    <CommaArrayField
                      control={form.control}
                      name="jobPreference.preferredLanguages"
                      label="Preferred work languages"
                      placeholder="English, Hindi, Bengali"
                      error={
                        form.formState.errors.jobPreference?.preferredLanguages
                          ?.message
                      }
                    />
                  </div>

                  <CheckboxArrayField
                    control={form.control}
                    name="jobPreference.preferredWorkModes"
                    label="Preferred work modes"
                    options={Object.values(WorkMode).filter(
                      (mode) => mode !== "UNKNOWN"
                    )}
                    error={
                      form.formState.errors.jobPreference?.preferredWorkModes
                        ?.message
                    }
                  />

                  <CheckboxArrayField
                    control={form.control}
                    name="jobPreference.preferredJobTypes"
                    label="Preferred job types"
                    options={Object.values(PreferredJobType)}
                    error={
                      form.formState.errors.jobPreference?.preferredJobTypes
                        ?.message
                    }
                  />

                  <Controller
                    control={form.control}
                    name="jobPreference.isSalaryPrivate"
                    render={({ field }) => (
                      <label className="flex items-center gap-3 rounded-2xl border border-emerald-100 bg-white/70 px-4 py-3 text-sm text-slate-700">
                        <input
                          type="checkbox"
                          checked={field.value}
                          onChange={(event) =>
                            field.onChange(event.target.checked)
                          }
                          className="size-4 rounded border-emerald-200"
                        />
                        Keep salary preference private
                      </label>
                    )}
                  />
                </Section>

                <Separator className="bg-emerald-100" />

                <Section
                  icon={<MapPin className="size-5 text-emerald-600" />}
                  title="Preferred locations"
                  description="Add one or more locations. The order works as priority."
                >
                  <div className="grid gap-4">
                    {locationFields.map((field, index) => {
                      const currentWorkMode =
                        watchedPreferredLocations[index]?.workMode;

                      return (
                        <div
                          key={field.id}
                          className="rounded-2xl border border-emerald-100 bg-emerald-50/30 p-4"
                        >
                          <div className="mb-4 flex items-center justify-between gap-3">
                            <h3 className="text-sm font-semibold text-slate-800">
                              Preferred location {index + 1}
                            </h3>

                            {locationFields.length > 1 && (
                              <button
                                type="button"
                                onClick={() => removeLocation(index)}
                                className="text-sm font-medium text-red-600 hover:text-red-500"
                              >
                                Remove
                              </button>
                            )}
                          </div>

                          <div className="grid gap-4 md:grid-cols-2">
                            <EnumSelect
                              control={form.control}
                              name={`preferredLocations.${index}.workMode`}
                              label="Work mode"
                              placeholder="Select work mode"
                              options={Object.values(WorkMode)}
                              error={
                                form.formState.errors.preferredLocations?.[
                                  index
                                ]?.workMode?.message
                              }
                            />

                            <Field
                              label="Priority"
                              error={
                                form.formState.errors.preferredLocations?.[
                                  index
                                ]?.priority?.message
                              }
                            >
                              <Input
                                type="number"
                                className={inputClassName}
                                placeholder="1"
                                {...form.register(
                                  `preferredLocations.${index}.priority`,
                                  {
                                    valueAsNumber: true,
                                  }
                                )}
                              />
                            </Field>

                            {(currentWorkMode === "REMOTE" ||
                              currentWorkMode === "FLEXIBLE") && (
                              <Field
                                label="Remote scope"
                                error={
                                  form.formState.errors.preferredLocations?.[
                                    index
                                  ]?.remoteScope?.message
                                }
                              >
                                <Input
                                  className={inputClassName}
                                  placeholder="Global, India only, Europe timezone"
                                  {...form.register(
                                    `preferredLocations.${index}.remoteScope`
                                  )}
                                />
                              </Field>
                            )}

                            {(currentWorkMode === "HYBRID" ||
                              currentWorkMode === "ONSITE" ||
                              currentWorkMode === "FLEXIBLE" ||
                              currentWorkMode === "UNKNOWN") && (
                              <>
                             
                                <LocationSelectFields form={form} index={index} />

                              </>
                            )}
                          </div>
                        </div>
                      );
                    })}

                    <Button
                      type="button"
                      variant="outline"
                      onClick={() =>
                        appendLocation({
                          countryCode: "",
                          countryName: "",
                          stateCode: "",
                          stateName: "",
                          cityName: "",
                          workMode: "UNKNOWN",
                          remoteScope: "",
                          priority: locationFields.length + 1,
                        })
                      }
                      className="h-11 rounded-xl border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                    >
                      + Add another location
                    </Button>
                  </div>
                </Section>

                {errorMessage && (
                  <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {errorMessage}
                  </div>
                )}

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm text-slate-500">
                    Review once more before saving. You can refine this later
                    too.
                  </p>

                  <Button
                    type="submit"
                    size="lg"
                    disabled={saveProfileMutation.isPending}
                    className="h-11 rounded-xl bg-emerald-600 px-5 text-sm text-white hover:bg-emerald-500"
                  >
                    {saveProfileMutation.isPending
                      ? "Saving profile..."
                      : "Save profile"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}

function Section({
  title,
  description,
  icon,
  children,
}: {
  title: string;
  description: string;
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="space-y-5">
      <div className="flex items-start gap-3">
        <div className="rounded-full bg-emerald-50 p-2">{icon}</div>
        <div>
          <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
          <p className="mt-1 text-sm leading-6 text-slate-500">
            {description}
          </p>
        </div>
      </div>

      {children}
    </section>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label className="text-sm font-medium text-slate-700">{label}</Label>
      {children}
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}

function EnumSelect({
  control,
  name,
  label,
  placeholder,
  options,
  error,
}: {
  control: Control<ProfileReviewInput>;
  name: FieldPath<ProfileReviewInput>;
  label: string;
  placeholder: string;
  options: string[];
  error?: string;
}) {
  return (
    <Field label={label} error={error}>
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <select
            className={selectClassName}
            value={(field.value as string | undefined) ?? ""}
            onChange={(event) =>
              field.onChange(event.target.value || undefined)
            }
          >
            <option value="">{placeholder}</option>
            {options.map((option) => (
              <option key={option} value={option}>
                {option.replaceAll("_", " ")}
              </option>
            ))}
          </select>
        )}
      />
    </Field>
  );
}

function CommaArrayField({
  control,
  name,
  label,
  placeholder,
  error,
}: {
  control: Control<ProfileReviewInput>;
  name: FieldPath<ProfileReviewInput>;
  label: string;
  placeholder: string;
  error?: string;
}) {
  return (
    <Field label={label} error={error}>
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <textarea
            className={textareaClassName}
            placeholder={placeholder}
            value={Array.isArray(field.value) ? field.value.join(", ") : ""}
            onChange={(event) =>
              field.onChange(
                event.target.value
                  .split(",")
                  .map((item) => item.trim())
                  .filter(Boolean)
              )
            }
          />
        )}
      />
    </Field>
  );
}

function CheckboxArrayField({
  control,
  name,
  label,
  options,
  error,
}: {
  control: Control<ProfileReviewInput>;
  name: FieldPath<ProfileReviewInput>;
  label: string;
  options: string[];
  error?: string;
}) {
  return (
    <Field label={label} error={error}>
      <Controller
        control={control}
        name={name}
        render={({ field }) => {
          const selectedValues = Array.isArray(field.value) ? field.value : [];

          return (
            <div className="flex flex-wrap gap-2">
              {options.map((option) => {
                const checked = selectedValues.includes(option);

                return (
                  <label
                    key={option}
                    className={`cursor-pointer rounded-full border px-3 py-2 text-sm transition ${
                      checked
                        ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                        : "border-emerald-100 bg-white text-slate-600 hover:bg-emerald-50"
                    }`}
                  >
                    <input
                      type="checkbox"
                      className="sr-only"
                      checked={checked}
                      onChange={(event) => {
                        if (event.target.checked) {
                          field.onChange([...selectedValues, option]);
                        } else {
                          field.onChange(
                            selectedValues.filter((value) => value !== option)
                          );
                        }
                      }}
                    />
                    {option.replaceAll("_", " ")}
                  </label>
                );
              })}
            </div>
          );
        }}
      />
    </Field>
  );
}



function LocationSelectFields({
  form,
  index,
}: {
  form: UseFormReturn<ProfileReviewInput>;
  index: number;
}) {
  const [countries, setCountries] = useState<CountryOption[]>([]);
  const [states, setStates] = useState<StateOption[]>([]);
  const [cities, setCities] = useState<CityOption[]>([]);

  const countryCode = useWatch({  
    control: form.control,
    name: `preferredLocations.${index}.countryCode`,
  });

  const stateCode = useWatch({
    control: form.control,
    name: `preferredLocations.${index}.stateCode`,
  });

  const cityName = useWatch({
    control: form.control,
    name: `preferredLocations.${index}.cityName`,
  });

  // 1. Load countries once when component mounts
  useEffect(() => {
    async function loadCountries() {
      try {
        const data = await getcountries();
        setCountries(data);
      } catch (error) {
        console.log("Failed to load countries", error);
      }
    }

    loadCountries();
  }, []);

  // 2. Load states whenever country changes
  useEffect(() => {
    async function loadStates() {
      if (!countryCode) {
        setStates([]);
        setCities([]);
        return;
      }

      try {
        const data = await getstates(countryCode);
        setStates(data);
      } catch (error) {
        console.log("Failed to load states", error);
      }
    }

    loadStates();
  }, [countryCode]);

  // 3. Load cities whenever country or state changes
  useEffect(() => {
    async function loadCities() {
      if (!countryCode || !stateCode) {
        setCities([]);
        return;
      }

      try {
        const data = await getcities(countryCode, stateCode);
        setCities(data);
      } catch (error) {
        console.log("Failed to load cities", error);
      }
    }

    loadCities();
  }, [countryCode, stateCode]);

  function handleCountryChange(value: string) {
    const selectedCountry = countries.find(
      (country) => country.countryCode === value
    );

    form.setValue(
      `preferredLocations.${index}.countryCode`,
      selectedCountry?.countryCode ?? ""
    );

    form.setValue(
      `preferredLocations.${index}.countryName`,
      selectedCountry?.countryName ?? ""
    );

    form.setValue(`preferredLocations.${index}.stateCode`, "");
    form.setValue(`preferredLocations.${index}.stateName`, "");
    form.setValue(`preferredLocations.${index}.cityName`, "");

    setStates([]);
    setCities([]);
  }

  function handleStateChange(value: string) {
    const selectedState = states.find((state) => state.stateCode === value);

    form.setValue(
      `preferredLocations.${index}.stateCode`,
      selectedState?.stateCode ?? ""
    );

    form.setValue(
      `preferredLocations.${index}.stateName`,
      selectedState?.stateName ?? ""
    );

    form.setValue(`preferredLocations.${index}.cityName`, "");

    setCities([]);
  }

  function handleCityChange(value: string) {
    form.setValue(`preferredLocations.${index}.cityName`, value);
  }

  return (
    <>
      <Field
        label="Country"
        error={
          form.formState.errors.preferredLocations?.[index]?.countryName
            ?.message
        }
      >
        <select
          className={selectClassName}
          value={countryCode ?? ""}
          onChange={(event) => handleCountryChange(event.target.value)}
        >
          <option value="">Select country</option>

          {countries.map((country) => (
            <option key={country.countryCode} value={country.countryCode}>
              {country.countryName}
            </option>
          ))}
        </select>
      </Field>

      <Field
        label="State / Region"
        error={
          form.formState.errors.preferredLocations?.[index]?.stateName?.message
        }
      >
        <select
          className={selectClassName}
          value={stateCode ?? ""}
          onChange={(event) => handleStateChange(event.target.value)}
          disabled={!countryCode}
        >
          <option value="">Select state / region</option>

          {states.map((state) => (
            <option key={state.stateCode} value={state.stateCode}>
              {state.stateName}
            </option>
          ))}
        </select>
      </Field>

      <Field
        label="City"
        error={
          form.formState.errors.preferredLocations?.[index]?.cityName?.message
        }
      >
        <select
          className={selectClassName}
          value={cityName ?? ""}
          onChange={(event) => handleCityChange(event.target.value)}
          disabled={!countryCode || !stateCode}
        >
          <option value="">Select city</option>

          {cities.map((city) => (
            <option key={city.cityName} value={city.cityName}>
              {city.cityName}
            </option>
          ))}
        </select>
      </Field>
    </>
  );
}