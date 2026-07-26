"use client"
import {Button} from "@/components/ui/button"
import {useMutation , useQuery, useQueryClient} from "@tanstack/react-query"
import {getJobSearchBlueprint, generateJobSearchBlueprint} from "@/features/job-search-blueprint/api/job-search-blueprint-api"



export default function JobSearchBluePrint(){


    // 2. Access the query client instance
    const queryClient = useQueryClient();

    // 3. useQuery: Fetches and caches the data automatically

    const {data: jobSearchBlueprint, isLoading, isError} = useQuery({
        queryKey: ['jobSearchBlueprint'],
        queryFn: getJobSearchBlueprint,
        
    })

    // 4. useMutation: Handles the server side-effect (POST request)

    const  generateBlueprintMutation  = useMutation({
        mutationFn: generateJobSearchBlueprint,
         // The magic step: Refresh the query data on success
        onSuccess: (data) => {
            // Update the query cache with the new data
            queryClient.setQueryData(['jobSearchBlueprint'], data);
        }
    })


    // const handleGenerateBlueprint = async (e: React.FormEvent<HTMLFormElement>) => {
    //     e.preventDefault();
    //     // Implementation for generating blueprint

    //     if (generateBlueprintMutation.isPending) {
    //         return 
    //         // Prevent multiple submissions
    //     }

    //      generateBlueprintMutation.mutate()
    // }


     if(isLoading){

        return <div>Loading...</div>
     }

     if(isError){

        return <div>Error fetching data</div>
     }

  if(!jobSearchBlueprint){

 return <div className="rounded-3xl border border-emerald-100 bg-gradient-to-br from-emerald-50 via-white to-white p-8 text-center shadow-sm">
  <p className="text-sm font-medium text-emerald-700">
    Job Search Blueprint
  </p>

  <h1 className="mt-3 text-2xl font-semibold text-slate-900">
    Generate your job direction
  </h1>

  <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-600">
    JobPilot AI will analyze your profile, job preference, skills, and preferred
    locations to create your recommended roles, search keywords, skill gaps,
    and action plan.
  </p>

  <Button
    onClick={() => generateBlueprintMutation.mutate()}
    disabled={generateBlueprintMutation.isPending}
    className="mt-6 rounded-xl bg-emerald-600 text-white hover:bg-emerald-500"
  >
    {generateBlueprintMutation.isPending
      ? "Generating Blueprint..."
      : "Generate Job Search Blueprint"}
  </Button>

  <div className="mt-8 grid gap-4 md:grid-cols-3">
    <div className="rounded-2xl border border-emerald-100 bg-white p-4">
      <h3 className="font-medium text-slate-900">Recommended Roles</h3>
      <p className="mt-2 text-sm text-slate-500">
        Find roles that match your current profile.
      </p>
    </div>

    <div className="rounded-2xl border border-emerald-100 bg-white p-4">
      <h3 className="font-medium text-slate-900">Skill Gaps</h3>
      <p className="mt-2 text-sm text-slate-500">
        Understand what to improve before applying.
      </p>
    </div>

    <div className="rounded-2xl border border-emerald-100 bg-white p-4">
      <h3 className="font-medium text-slate-900">Search Strategy</h3>
      <p className="mt-2 text-sm text-slate-500">
        Get keywords and locations to target.
      </p>
    </div>
  </div>
</div>
     }


    return (

  <div>
  <div className="space-y-6 ">
  {/* Header */}
  <section className="rounded-3xl border   border-emerald-100 bg-gradient-to-br from-emerald-50 via-white to-white  shadow-sm">
    <div className="flex  flex-col gap-4 md:flex-row md:items-center md:justify-between m-16">
      <div className="">
        <p className="text-sm font-medium text-emerald-700">
          AI Job Search Blueprint
        </p>
        <h1 className="mt-2 text-2xl font-semibold text-slate-900 md:text-3xl">
          Your job direction is ready
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
          Based on your profile, job intent, skills, and preferred locations,
          JobPilot AI created a practical job search strategy for you.
        </p>
      </div>

      <Button
        onClick={() => generateBlueprintMutation.mutate()}
        disabled={generateBlueprintMutation.isPending}
        className="rounded-xl bg-emerald-600 text-white hover:bg-emerald-500"
      >
        {generateBlueprintMutation.isPending
          ? "Regenerating..."
          : "Regenerate Blueprint"}
      </Button>
    </div>
  </section>

  {/* Top cards */}
  <section className="grid gap-4 lg:grid-cols-3">
    <div className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm">
      <p className="text-sm font-medium text-slate-500">Readiness Score</p>
      <div className="mt-4 flex items-end gap-2">
        <span className="text-5xl font-bold text-emerald-600">
          {jobSearchBlueprint.readinessScore}
        </span>
        <span className="pb-2 text-lg font-medium text-slate-400">/100</span>
      </div>
      <p className="mt-4 text-sm leading-6 text-slate-600">
        Your current job-search readiness based on profile strength, skills,
        target role, and location preference.
      </p>
    </div>

    <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm lg:col-span-2">
      <p className="text-sm font-medium text-slate-500">Blueprint Summary</p>
      <p className="mt-3 text-sm leading-7 text-slate-700">
        {jobSearchBlueprint.summary}
      </p>
    </div>
  </section>

  {/* Recommended roles */}
  <section className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
    <div className="mb-5 flex items-center justify-between">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">
          Recommended Roles
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Roles where you have the strongest chance right now.
        </p>
      </div>
    </div>

    <div className="grid gap-4">
      {jobSearchBlueprint.recommendedRoles.slice(0, 3).map((role) => (
        <div
          key={role.roleTitle}
          className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4"
        >
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="font-semibold text-slate-900">
                {role.roleTitle}
              </h3>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                {role.reason}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700">
                {role.fitScore}% fit
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
                {role.hiringChance}
              </span>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {role.searchKeywords.slice(0, 5).map((keyword) => (
              <span
                key={keyword}
                className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-600 ring-1 ring-slate-200"
              >
                {keyword}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  </section>

  {/* Middle grid */}
  <section className="grid gap-4 lg:grid-cols-2">
    <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">
        Search Keywords
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        Use these keywords on job portals.
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {jobSearchBlueprint.searchKeywords.map((keyword) => (
          <span
            key={keyword}
            className="rounded-full bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700"
          >
            {keyword}
          </span>
        ))}
      </div>
    </div>

    <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">
        Skill Gaps
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        Improve these to increase your hiring chance.
      </p>

      <div className="mt-5 space-y-3">
        {jobSearchBlueprint.skillGaps.slice(0, 4).map((gap) => (
          <div
            key={gap.skill}
            className="rounded-2xl bg-slate-50 p-4"
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-medium text-slate-900">{gap.skill}</h3>
              <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-medium text-orange-700">
                {gap.importance}
              </span>
            </div>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              {gap.reason}
            </p>

          </div>
        ))}
      </div>
    </div>
  </section>

  {/* Bottom grid */}
  <section className="grid gap-4 lg:grid-cols-2">
    <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">
        Location Strategy
      </h2>

      <div className="mt-5 space-y-4">
        <div>
          <p className="text-sm font-medium text-slate-500">Best work modes</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {jobSearchBlueprint.locationStrategy.bestWorkModes.map((mode) => (
              <span
                key={mode}
                className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700"
              >
                {mode}
              </span>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-medium text-slate-500">Best locations</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {jobSearchBlueprint.locationStrategy.bestLocations.map((location) => (
              <span
                key={location}
                className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700"
              >
                {location}
              </span>
            ))}
          </div>
        </div>

        <p className="text-sm leading-6 text-slate-600">
          {jobSearchBlueprint.locationStrategy.remoteAdvice}
        </p>
      </div>
    </div>

    <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">
        Your Action Plan
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        Follow these steps before applying heavily.
      </p>

      <ol className="mt-5 space-y-3">
        {jobSearchBlueprint.actionPlan.map((item, index) => (
          <li key={item} className="flex gap-3">
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-sm font-semibold text-emerald-700">
              {index + 1}
            </span>
            <p className="pt-1 text-sm leading-6 text-slate-700">{item}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
</div>

        </div>


    )

}