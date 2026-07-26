import { z} from 'zod'

//*register zod schema*//

export const regsiterSchema = z.object({

    name:z.string()
          .min(2,"Name must be at least 2 characters")
          .max(80,"Name must be less than 80 characters"),


    email:z.string()
         .email("Please enter a valid email")
         .transform((email)=> email.toLowerCase()
         .trim()),


    password:z.string()
            .min(8,"password must be at least 8 characters")
            .max(100,"Name must be less than 100 characters")


})


export type RegisterInput = z.infer<typeof regsiterSchema>


 //*login zod schema*//


 export  const loginSchema = z.object({


      email:z.string().email("Please enter a valid email")
           .transform((email)=> email.toLowerCase()
           .trim()),

      password:z.string()
            .min(1,"password must be at least 8 characters"),
      
 })


 export type LoginInput = z.infer<typeof loginSchema>



