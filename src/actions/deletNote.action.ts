"use server"

import { getToken } from "next-auth/jwt";
import { cookies } from "next/headers";
import { NextRequest } from "next/server";


export async function deleteNoteAction(id:string) {
 
    try{
        const myCookies = await cookies();
        const accessToken = await getToken({req:{cookies: myCookies } as unknown as NextRequest });

        console.log("🚀 ~ addNoteAction ~ accessToken:", accessToken);

        const response= await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/notes/${id}`,{
            method:"DELETE",
            headers:{
                "Content-Type":"application/json",
                token:`3b8ny__${accessToken?.token}`,
            },
        })
        const res= await response.json();
        console.log("🚀 ~ addNoteAction ~ res:", res)
        return {
            ok:response.ok,
            msg:res?.msg,
        };

    }catch(err){
        throw new Error((err as Error).message || "Add note failed");
    }

}