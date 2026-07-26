

export  default function AuthLayout({children}:{children:React.ReactNode}){



     return (


         <>
       <main className="min-h-screen bg-gray-200 mx-auto w-full ">

          <div className="flex items-center justify-center  lg:py-[10rem] px-4 ">

            {children}

          </div>

       </main>
         
         
         </>


     )


}