import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth/current-user";
import { jobSearchBlueprintOutputSchema } from "@/lib/validations/job-search-blueprint";
import buildJobSearchBlueprintPrompt from "@/lib/ai/prompts/job-search-blueprint-prompt";
import { generateGeminiText } from "@/lib/ai/prompts/service/gemini-service";
import { parseRawAiJson } from "@/lib/ai/utilities/parse-ai-json";
import { buildJobSearchBlueprintInput } from "@/lib/job-search-blueprint/blueprint-input-builder";
import { normalizeJobSearchBlueprintOutput } from "@/lib/job-search-blueprint/normalize-blueprint-output";

function serializeBlueprintRecord(blueprint: {
  id: string;
  userId: string;
  summery: string | null;
  readinessScore: number;
  recommendedRoles: unknown;
  searchKeywords: unknown;
  avoidRoles: unknown;
  strongestSkills: unknown;
  skillGaps: unknown;
  locationStrategy: unknown;
  actionPlan: unknown;
  warnings: unknown;
  aiModel: string | null;
  aiVersion: string | null;
  generatedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}) {
  return {
    id: blueprint.id,
    userId: blueprint.userId,
    summary: blueprint.summery ?? "",
    readinessScore: blueprint.readinessScore,
    recommendedRoles: blueprint.recommendedRoles,
    searchKeywords: blueprint.searchKeywords,
    avoidRoles: blueprint.avoidRoles,
    strongestSkills: blueprint.strongestSkills,
    skillGaps: blueprint.skillGaps,
    locationStrategy: blueprint.locationStrategy,
    actionPlan: blueprint.actionPlan,
    warnings: blueprint.warnings,
    aiModel: blueprint.aiModel,
    aiVersion: blueprint.aiVersion,
    generatedAt: blueprint.generatedAt,
    createdAt: blueprint.createdAt,
    updatedAt: blueprint.updatedAt,
  };
}

export async function POST() {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "You must be logged in to generate a job search blueprint",
        },
        { status: 401 }
      );
    }

    const userData = await prisma.user.findUnique({
      where: {
        id: user.id,
      },
      select: {
        profile: true,
        jobPreference: true,
        preferredLocations: {
          orderBy: {
            priority: "asc",
          },
        },
      },
    });

    if (!userData?.profile) {
      return NextResponse.json(
        {
          success: false,
          message: "Complete your profile first",
        },
        { status: 400 }
      );
    }

    if (!userData.jobPreference) {
      return NextResponse.json(
        {
          success: false,
          message: "Complete your job preference first",
        },
        { status: 400 }
      );
    }

    if (!userData.preferredLocations.length) {
      return NextResponse.json(
        {
          success: false,
          message: "Add at least one preferred location first",
        },
        { status: 400 }
      );
    }

    const jobSearchBlueprintInput = buildJobSearchBlueprintInput({
      profile: userData.profile,
      jobPreference: userData.jobPreference,
      preferredLocations: userData.preferredLocations,

    });

    const prompt = buildJobSearchBlueprintPrompt({

      jobsearch: jobSearchBlueprintInput,

    });

    const aiResponse = await generateGeminiText(prompt);

    const parsedResponse = parseRawAiJson(aiResponse);

    const validatedBlueprint =jobSearchBlueprintOutputSchema.parse(parsedResponse);

    const   normalizedBlueprint  =  normalizeJobSearchBlueprintOutput(validatedBlueprint);

    const jobSearchBlueprint =  jobSearchBlueprintOutputSchema.parse(normalizedBlueprint)

    const savedBlueprint = await prisma.jobSearchBlueprint.upsert({
      where: {
        userId: user.id,
      },
      
      update: {
        summery: jobSearchBlueprint.summary,
        readinessScore: jobSearchBlueprint.readinessScore,
        recommendedRoles: jobSearchBlueprint.recommendedRoles,
        searchKeywords: jobSearchBlueprint.searchKeywords,
        avoidRoles: jobSearchBlueprint.avoidRoles,
        strongestSkills: jobSearchBlueprint.strongestSkills,
        skillGaps: jobSearchBlueprint.skillGaps,
        locationStrategy: jobSearchBlueprint.locationStrategy,
        actionPlan: jobSearchBlueprint.actionPlan,
        warnings: jobSearchBlueprint.warnings,
        aiModel: process.env.GEMINI_MODEL ?? "gemini-2.0-flash",
        aiVersion: "job-search-blueprint-v1",
        generatedAt: new Date(),
      },
      create: {
        userId: user.id,
        summery: jobSearchBlueprint.summary,
        readinessScore: jobSearchBlueprint.readinessScore,
        recommendedRoles: jobSearchBlueprint.recommendedRoles,
        searchKeywords: jobSearchBlueprint.searchKeywords,
        avoidRoles: jobSearchBlueprint.avoidRoles,
        strongestSkills: jobSearchBlueprint.strongestSkills,
        skillGaps: jobSearchBlueprint.skillGaps,
        locationStrategy: jobSearchBlueprint.locationStrategy,
        actionPlan: jobSearchBlueprint.actionPlan,
        warnings: jobSearchBlueprint.warnings,
        aiModel: process.env.GEMINI_MODEL ?? "gemini-2.0-flash",
        aiVersion: "job-search-blueprint-v1",
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Job search blueprint generated successfully",
        data: serializeBlueprintRecord(savedBlueprint),
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("job search blueprint generate error", error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong while generating blueprint",
      },
      { status: 500 }
    );
  }
}


export async function  GET(){


  try{


     const user = await getCurrentUser();

  if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "You must be logged in to view job search blueprint",
        },
        { status: 401 }
      );
    }

   
    
    const  blueprint = await prisma.jobSearchBlueprint.findUnique({
          where:{userId:user.id}        
    })


    if(!blueprint){


      return NextResponse.json(
        {
          success: true,
          message: "No job search blueprint found",
          data:null
        },
        { status: 200}
      );
    }



    return NextResponse.json(
        {
          success:true,
          message: "successfully found data",
          data: serializeBlueprintRecord(blueprint)
        },
        { status: 200 }
      );



  }catch{

    
    return NextResponse.json(
        {
          success: false,
          message: "something went wrong",
        },
        { status: 500 }
      );



  }
 

}
