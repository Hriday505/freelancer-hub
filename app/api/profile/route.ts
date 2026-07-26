import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth/current-user";
   
import {   profileFormSchema} from '@/lib/validations/profile'
import {prisma } from '@/lib/prisma'

export  async function POST(request:Request){



    try{


         const user = await getCurrentUser();

         if(!user){

            return  NextResponse.json({success:false,message:'You must be logged in to save your profile'},{status:401})
         
         }


          const response = await  request.json();

          const validate =   profileFormSchema.safeParse(response);

          if(!validate.success){


           return NextResponse.json({success:false,message:validate.error.issues[0]?.message || 'Invalid profile data'},{status:400})
   
   
        }

         const data = validate.data

         const profileData = {

              fullName: data.profile.fullName,
              phone: data.profile.phone,

              professionalTitle: data.profile.professionalTitle,
              totalExperienceYears: data.profile.totalExperienceYears,

              inferredExperienceLevel: data.profile.inferredExperienceLevel,

              currentCompany: data.profile.currentCompany,
              currentRole: data.profile.currentRole,
              currentLocation: data.profile.currentLocation,

              portfolioUrl: data.profile.portfolioUrl,
              linkedinUrl: data.profile.linkedinUrl,
             githubUrl: data.profile.githubUrl,

             resumeText: data.profile.resumeText,

             education: data.profile.education,

             primarySkills: data.profile.primarySkills,
             tools: data.profile.tools,
             languages: data.profile.languages,
             domainSkills: data.profile.domainSkills,
             certifications: data.profile.certifications,
             careerGoal: data.profile.careerGoal,
         }


         const jobPreferenceData = {
             targetJobTitle: data.jobPreference.targetJobTitle,
             suggestedJobTitles: data.jobPreference.suggestedJobTitles,

             targetExperienceLevel: data.jobPreference.targetExperienceLevel,

             jobSearchStatus: data.jobPreference.jobSearchStatus,

             availability: data.jobPreference.availability,

             customAvailabilityDays:  data.jobPreference.availability === "CUSTOM" ? data.jobPreference.customAvailabilityDays : null,

             preferredWorkModes: data.jobPreference.preferredWorkModes,
             preferredJobTypes: data.jobPreference.preferredJobTypes,
 
             careerSwitchIntent: data.jobPreference.careerSwitchIntent,

             relocationPreference: data.jobPreference.relocationPreference,
             visaSponsorshipNeed: data.jobPreference.visaSponsorshipNeed,

             preferredIndustries: data.jobPreference.preferredIndustries,
             preferredLanguages: data.jobPreference.preferredLanguages,

             expectedSalaryText: data.jobPreference.expectedSalaryText,
             isSalaryPrivate: data.jobPreference.isSalaryPrivate,
         
         
         };



         const preferredLocationsData = data.preferredLocations.map((location, index) => {
         
            return {
                      userId: user.id,
                      countryCode: location.countryCode || null,
                      countryName: location.countryName || null,

                       stateCode: location.stateCode || null,
                       stateName: location.stateName || null,

                       cityName: location.cityName || null,

                       workMode: location.workMode,

                        remoteScope:  location.workMode === "REMOTE" || location.workMode === "FLEXIBLE"? location.remoteScope || null : null,
                        priority: location.priority || index + 1,
            };

         });





        const [savedProfile, savedJobPreferance] = await prisma.$transaction([
         
          prisma.profile.upsert({
            where:{userId:user.id},
            update:profileData,
            create:{userId:user.id,...profileData}
          }),
          prisma.jobPreference.upsert({
            where:{userId:user.id},
            update:jobPreferenceData,
            create:{userId:user.id,...jobPreferenceData}
          }),
        ])

        await prisma.$transaction([
          prisma.preferredLocation.deleteMany({
            where: { userId: user.id },
          }),
          prisma.preferredLocation.createMany({
            data: preferredLocationsData,
          }),
        ])

        const savedLocationsPreferance = await prisma.preferredLocation.findMany({
          where: { userId: user.id },
          orderBy: { priority: "asc" },
        })



        return NextResponse.json({success:true,message: "Profile saved successfully",savedProfile,savedJobPreferance,savedLocationsPreferance},{status:200})



    }catch(error){

          console.error("Save profile error:", error)
          return NextResponse.json({success:false,message:'something went wrong'},{status:500})


    }



}




export async function GET() {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "You must be logged in to view your profile",
        },
        { status: 401 }
      );
    }

    const profileData = await prisma.user.findUnique({
      where: {
        id: user.id,
      },
      select: {
        profile: {
          select: {
            fullName: true,
            phone: true,

            professionalTitle: true,
            totalExperienceYears: true,
            inferredExperienceLevel: true,

            currentCompany: true,
            currentRole: true,
            currentLocation: true,

            portfolioUrl: true,
            linkedinUrl: true,
            githubUrl: true,

            resumeFileUrl: true,
            resumeFileName: true,
            resumeText: true,

            education: true,

            primarySkills: true,
            tools: true,
            languages: true,
            domainSkills: true,
            certifications: true,

            careerGoal: true,

            createdAt: true,
            updatedAt: true,
          },
        },

        jobPreference: {
          select: {
            targetJobTitle: true,
            suggestedJobTitles: true,
            targetExperienceLevel: true,

            jobSearchStatus: true,
            availability: true,
            customAvailabilityDays: true,

            preferredWorkModes: true,
            preferredJobTypes: true,

            careerSwitchIntent: true,
            relocationPreference: true,
            visaSponsorshipNeed: true,

            preferredIndustries: true,
            preferredLanguages: true,

            expectedSalaryText: true,
            isSalaryPrivate: true,

            createdAt: true,
            updatedAt: true,
          },
        },

        preferredLocations: {
          select: {
            id: true,

            countryCode: true,
            countryName: true,

            stateCode: true,
            stateName: true,

            cityName: true,

            workMode: true,
            remoteScope: true,

            priority: true,

            createdAt: true,
            updatedAt: true,
          },
          orderBy: {
            priority: "asc",
          },
        },
      },
    });

    if (!profileData || !profileData.profile) {
      return NextResponse.json(
        {
          success: false,
          message: "No profile found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Profile fetched successfully",
        data: {
          profile: profileData.profile,
          jobPreference: profileData.jobPreference,
          preferredLocations: profileData.preferredLocations,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.log("profile fetch error", error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong",
      },
      { status: 500 }
    );
  }
}
