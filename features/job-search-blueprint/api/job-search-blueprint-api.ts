import {JobSearchBlueprintOutput} from '@/lib/validations/job-search-blueprint'


export type JobSearchBlueprintRecord = JobSearchBlueprintOutput & {
  id: string;
  userId: string;
  aiModel: string | null;
  aiVersion: string | null;
  generatedAt: string;
  createdAt: string;
  updatedAt: string;
};



type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
};


export async function   handleApiResponse<T>(response:Response):Promise<T>{


   const result = (await response.json()) as ApiResponse<T>;

   if(!response.ok || !result.success){

      throw new Error(result.message || "Something went wrong")

   }


   return result.data

}


export async function generateJobSearchBlueprint(){


    const response = await fetch('/api/job-search-blueprint/generate',{

           method:"POST" ,
           headers:{

            "Content-Type":'application/json'

           },

    });


    return  handleApiResponse<JobSearchBlueprintRecord>(response)



}




export async function getJobSearchBlueprint(){



const response = await fetch('/api/job-search-blueprint/generate',{ method: "GET",})


  return handleApiResponse<JobSearchBlueprintRecord | null>(response);


}