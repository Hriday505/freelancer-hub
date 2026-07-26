    import {cookies} from 'next/headers'
    import { getSessionByToken,SESSION_COOKIE_NAME} from '@/lib/auth/session'


    export  async function  getCurrentUser(){


        const cookiesStore = await cookies();
        const sessionToken = cookiesStore.get(SESSION_COOKIE_NAME)?.value


        if(!sessionToken){
            return null
        }


        const session = await getSessionByToken(sessionToken)

        if(!session){
            return null
        }
        


          return session.user



    }