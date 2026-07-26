import {GoogleGenAI} from "@google/genai"

export async function generateGeminiText(prompt: string) {


    const  apiKey  = process.env.GEMINI_API_KEY
    const  model =  process.env.GEMINI_MODEL || "gemini-2.0-flash"

     if(!apiKey){
        throw new Error("Missing GEMINI_API_KEY")
     }

     const ai = new GoogleGenAI({ apiKey })

     const response = await ai.models.generateContent({

        model,  
        contents: prompt,


     })


     const text =  response.text?.trim();

     if(!text){

        throw new Error("Gemini returned empty response")
     }

     return text

}

