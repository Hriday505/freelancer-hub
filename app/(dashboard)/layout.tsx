import {redirect} from 'next/navigation';
import { getCurrentUser} from '@/lib/auth/current-user';
import {LogoutButton } from  '@/features/auth/components/logout-button'



export default async function  DashboardLayout({children}:{children:React.ReactNode}){


      const user = await getCurrentUser()

        if(!user){

            redirect('/login')
        }


    return  (
         
        <>
        
        <div className="min-h-screen" bg-grey-500>

            <header className='border-b bg-whitre px-6 py-6'>

               <div className="mx-auto flex  items-center justify-between">
               
               <div className='flex justify-between gap-8'>

                  <h1 className="text-2xl font-semibold">JobPilot AI</h1>
                     <p className="text-md text-gray-500 leading-8">
                     Welcome, {user.name || user.email}
                    </p>

               </div>

               <div>

                    <LogoutButton></LogoutButton>
               </div>
                
               </div>
            </header>
             
             <main className="px-6 py-8 mx-auto w-full ">
                {children}
             </main>

        </div>
        
        </>

    )


}
