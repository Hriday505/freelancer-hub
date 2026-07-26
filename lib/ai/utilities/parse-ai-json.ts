
export function parseRawAiJson<T = unknown>(rawText:string): T {

    const stringCleaning = rawText.replace(/```json|```/g, '').trim();

    const  fisrtIndex = stringCleaning.indexOf('{');

    if(fisrtIndex === -1){
        throw new Error("Invalid JSON format: Missing opening brace '{'")
    }

    const lastIndex = stringCleaning.lastIndexOf('}');

      if( lastIndex === -1){
    
        throw new Error("Invalid JSON format: Missing closing brace '}'")

      }

    const jsonString = stringCleaning.substring(fisrtIndex, lastIndex + 1);

     try {
    const parsedJson = JSON.parse(jsonString);

    if (!parsedJson || typeof parsedJson !== "object") {
      throw new Error("Parsed AI response is not a valid JSON object");
    }

    return parsedJson as T;
  } catch {
    throw new Error("Invalid AI JSON format: Unable to parse JSON");
  }

}