import { PrismaClient } from "@/generated/prisma/client";
import { Pool } from 'pg';
import { PrismaPg } from "@prisma/adapter-pg";



const globalForPrisma = globalThis as unknown as {

    prisma: PrismaClient | undefined


}

export const prisma =  globalForPrisma.prisma ??  (()=>{

// 1. Create a standard node-postgres connection pool

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});



// 2. Wrap it in the Prisma adapter



const adapter = new PrismaPg(pool);

 
return  new PrismaClient({   
        log: process.env.NODE_ENV === "development" ? ['query','error','warn'] : ['error'],
        adapter})

})()




 if(process.env.NODE_ENV !== 'production'){


    globalForPrisma.prisma = prisma

 }      