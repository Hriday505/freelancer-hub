"use client"
import { ChangeEvent, DragEvent, FormEvent, useId, useState } from "react"
import { useMutation } from "@tanstack/react-query"
import { extractResume, generateProfileDraft } from "../api/profile-api"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  CheckCircle2,
  FileText,
  LoaderCircle,
  ShieldCheck,
  Sparkles,
  Upload,
} from "lucide-react"


export default function ProfileSetupFlow(){
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isDragging, setIsDragging] = useState(false)

  const fileInputId = useId()
  const router = useRouter()

  const extractResumeMutation = useMutation({ mutationFn: extractResume })
  const generateDraftMutation = useMutation({ mutationFn: generateProfileDraft })

  function applySelectedFile(file: File | null) {
    if (!file) {
      setSelectedFile(null)
      return
    }

    if (file.type !== "application/pdf") {
      setError("Please upload a PDF resume only")
      return
    }

    setSelectedFile(file)
    setError(null)
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    applySelectedFile(event.target.files?.[0] ?? null)
  }

  function handleDragOver(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault()
    setIsDragging(true)
  }

  function handleDragLeave(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault()
    setIsDragging(false)
  }

  function handleDrop(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault()
    setIsDragging(false)

    const file = event.dataTransfer.files?.[0] ?? null
    applySelectedFile(file)
  }

  async function handleGenerateProfile(event: FormEvent) {
    event.preventDefault()

    try {
      setError(null)

      if (!selectedFile) {
        setError("Please select a resume PDF first")
        return
      }

      const extracted = await extractResumeMutation.mutateAsync(selectedFile)
      const generated = await generateDraftMutation.mutateAsync(extracted.resumeText)

      sessionStorage.setItem(
        "job_profile_draft",
        JSON.stringify(generated.profileDraft)
      )

      router.push("/profile/review")
    } catch (error) {
      setError(error instanceof Error ? error.message : "Something went wrong")
    }
  }

  const isProcessing =
    extractResumeMutation.isPending || generateDraftMutation.isPending

  const currentStepLabel = extractResumeMutation.isPending
    ? "Extracting clean text from your PDF"
    : generateDraftMutation.isPending
      ? "Generating your AI profile draft"
      : "Ready to create your profile"

  const fileSizeLabel = selectedFile
    ? `${(selectedFile.size / (1024 * 1024)).toFixed(2)} MB`
    : null

  return (
    <main className="min-h-[calc(100vh-10rem)]">
      
      <div className="relative  mx-auto  rounded-[2rem] border border-emerald-100 bg-[radial-gradient(circle_at_top,_rgba(190,242,223,0.75),_rgba(241,248,244,0.96)_42%,_white_72%)] p-4 shadow-[0_30px_80px_-45px_rgba(20,83,45,0.4)] sm:p-6 lg:p-8">
        <div className="pointer-events-none absolute inset-x-10 top-0 h-24 rounded-full bg-emerald-100/70 blur-3xl " />

        <div className="relative grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(320px,0.9fr)]">
          <Card className="rounded-[1.75rem] border border-white/70 bg-white/85 py-0 shadow-[0_22px_60px_-38px_rgba(15,23,42,0.45)] backdrop-blur ">
            <CardContent className="p-0">
              <form
                onSubmit={handleGenerateProfile}
                className="grid gap-6 p-5 sm:p-7 lg:p-8"
              >
                <div className="space-y-3">
                  <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium tracking-[0.18em] text-emerald-700 uppercase">
                    Resume Upload
                  </span>
                  <div className="space-y-2">
                    <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                      Drop in your PDF and we will shape the first profile draft
                    </h1>
                    <p className="max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
                      A calm, quick first step. Upload your resume, let the app
                      extract the details, and then review everything before it
                      gets saved.
                    </p>
                  </div>
                </div>

                <input
                  id={fileInputId}
                  type="file"
                  accept="application/pdf"
                  className="sr-only"
                  onChange={handleFileChange}
                />

                <label
                  htmlFor={fileInputId}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`group flex min-h-[320px] cursor-pointer flex-col items-center justify-center rounded-[1.5rem] border border-dashed px-6 py-10 text-center transition-all sm:px-8 ${
                    isDragging
                      ? "border-emerald-400 bg-emerald-50/80 shadow-inner"
                      : "border-emerald-200 bg-[linear-gradient(180deg,rgba(248,252,250,0.98),rgba(241,248,244,0.9))] hover:border-emerald-300 hover:bg-emerald-50/70"
                  }`}
                >
                  <div className="flex size-18 items-center justify-center rounded-[1.25rem] bg-white shadow-[0_20px_40px_-28px_rgba(16,185,129,0.9)] ring-1 ring-emerald-100">
                    <Upload className="size-8 text-emerald-500" />
                  </div>

                  <div className="mt-6 space-y-3">
                    <h2 className="text-xl font-medium text-slate-900 sm:text-2xl">
                      Drag and drop your resume here
                    </h2>
                    <p className="mx-auto max-w-md text-sm leading-6 text-slate-500 sm:text-base">
                      Or browse from your device. Only PDF files are accepted,
                      and keeping the file under 5MB works best.
                    </p>
                  </div>

                  <div className="mt-7">
                    <span className="inline-flex h-11 items-center justify-center rounded-xl bg-emerald-500 px-6 text-sm font-medium text-white shadow-[0_18px_30px_-18px_rgba(16,185,129,0.95)] transition-transform group-hover:scale-[1.02]">
                      Browse PDF
                    </span>
                  </div>
                </label>

                <div className="grid gap-3 rounded-[1.35rem] border border-emerald-100 bg-emerald-50/60 p-4 sm:grid-cols-3">
                  <div>
                    <p className="text-xs font-medium tracking-[0.18em] text-slate-500 uppercase">
                      Accepted
                    </p>
                    <p className="mt-1 text-sm text-slate-700">PDF resumes only</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium tracking-[0.18em] text-slate-500 uppercase">
                      Best size
                    </p>
                    <p className="mt-1 text-sm text-slate-700">Up to 5 MB</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium tracking-[0.18em] text-slate-500 uppercase">
                      Next step
                    </p>
                    <p className="mt-1 text-sm text-slate-700">Review before save</p>
                  </div>
                </div>

                {error && (
                  <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {error}
                  </div>
                )}

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm text-slate-500">
                    Your file is processed only to generate your profile draft.
                  </p>
                  <Button
                    type="submit"
                    size="lg"
                    disabled={isProcessing}
                    className="h-11 rounded-xl bg-emerald-600 px-5 text-sm text-white hover:bg-emerald-500"
                  >
                    {isProcessing ? "Generating profile..." : "Generate profile"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          <div className="grid gap-4">
            <Card className="rounded-[1.75rem] border border-white/70 bg-white/85 py-0 shadow-[0_22px_60px_-38px_rgba(15,23,42,0.45)] backdrop-blur">
              <CardContent className="space-y-4 p-5 sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium tracking-[0.18em] text-slate-500 uppercase">
                      Current file
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-slate-900">
                      {selectedFile ? selectedFile.name : "No resume selected yet"}
                    </h3>
                  </div>
                  <div className="rounded-full bg-emerald-50 p-2 text-emerald-600">
                    <FileText className="size-5" />
                  </div>
                </div>

                <div className="rounded-2xl bg-slate-50 p-4">
                  {selectedFile ? (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <p className="text-sm font-medium text-slate-900">
                            PDF ready for processing
                          </p>
                          <p className="text-sm text-slate-500">{fileSizeLabel}</p>
                        </div>
                        <CheckCircle2 className="size-5 text-emerald-500" />
                      </div>
                      <div className="h-2 rounded-full bg-emerald-100">
                        <div className="h-2 w-4/5 rounded-full bg-emerald-500" />
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm leading-6 text-slate-500">
                      Select your resume to see file details here before you
                      generate the profile.
                    </p>
                  )}
                </div>

                <div className="rounded-2xl border border-emerald-100 bg-[linear-gradient(180deg,rgba(236,253,245,0.9),rgba(255,255,255,0.98))] p-4">
                  <div className="flex items-center gap-3">
                    {isProcessing ? (
                      <LoaderCircle className="size-5 animate-spin text-emerald-600" />
                    ) : (
                      <Sparkles className="size-5 text-emerald-600" />
                    )}
                    <div>
                      <p className="text-sm font-medium text-slate-900">
                        {currentStepLabel}
                      </p>
                      <p className="text-sm text-slate-500">
                        We parse the resume first, then build a structured draft
                        for your review.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-[1.75rem] border border-white/70 bg-white/80 py-0 shadow-[0_22px_60px_-42px_rgba(15,23,42,0.38)]">
              <CardContent className="space-y-4 p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-sky-50 p-2 text-sky-600">
                    <ShieldCheck className="size-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-slate-900">
                      Clean and user-friendly flow
                    </h3>
                    <p className="text-sm text-slate-500">
                      Upload, review, then save. Nothing gets committed directly
                      from the PDF.
                    </p>
                  </div>
                </div>

                <ul className="space-y-3 text-sm text-slate-600">
                  <li className="flex items-start gap-3">
                    <span className="mt-1 size-2 rounded-full bg-emerald-400" />
                    The resume text is extracted first so the draft can be reviewed.
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1 size-2 rounded-full bg-emerald-400" />
                    You can edit skills, links, target roles, and career goals before saving.
                  </li>
                 
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </main>
  )
}


