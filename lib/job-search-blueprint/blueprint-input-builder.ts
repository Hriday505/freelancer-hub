import { ProfileInput, } from "../validations/profile";


type UserjobTypeResponse = {

  profile: ProfileInput["profile"];
  jobPreference: ProfileInput["jobPreference"];
  preferredLocations: ProfileInput["preferredLocations"];

};


export function buildJobSearchBlueprintInput({profile, jobPreference, preferredLocations}:UserjobTypeResponse){


    
return {

      candidateProfile:{
          
        professionalTitle: profile.professionalTitle,
        totalExperienceYears: profile.totalExperienceYears,
        inferredExperienceLevel: profile.inferredExperienceLevel,
        currentRole: profile.currentRole,
         currentLocation: profile.currentLocation,

         primarySkills: cleanArray(profile.primarySkills),
         tools: cleanArray(profile.tools),
         languages: cleanArray(profile.languages),
         domainSkills: cleanArray(profile.domainSkills),
         certifications: cleanArray(profile.certifications),

          careerGoal: profile.careerGoal,

      },


      jobIntent: {
      targetJobTitle: jobPreference.targetJobTitle,
      suggestedJobTitles: cleanArray(jobPreference.suggestedJobTitles),
      targetExperienceLevel: jobPreference.targetExperienceLevel,

      jobSearchStatus: jobPreference.jobSearchStatus,
      availability: jobPreference.availability,

      preferredWorkModes: cleanArray(jobPreference.preferredWorkModes),
      preferredJobTypes: cleanArray(jobPreference.preferredJobTypes),

      careerSwitchIntent: jobPreference.careerSwitchIntent,
      relocationPreference: jobPreference.relocationPreference,
      visaSponsorshipNeed: jobPreference.visaSponsorshipNeed,

      preferredIndustries: cleanArray(jobPreference.preferredIndustries),
      preferredLanguages: cleanArray(jobPreference.preferredLanguages),
    },


     locationPreference: preferredLocations.map((location) => ({
      workMode: location.workMode,
      remoteScope: location.remoteScope,
      countryName: location.countryName,
      stateName: location.stateName,
      cityName: location.cityName,
      priority: location.priority,
    })),


}
    
                

}


function  cleanArray(values? : string[]){


    if(!Array.isArray(values)) return [];

    return [... new Set(values.map((value)=> value.trim()).filter(Boolean))]

}