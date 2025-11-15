"use server"
import { NoteSchemaType } from "@/schema/note.schema";
import { getToken } from "next-auth/jwt";
import { cookies } from "next/headers";
import { NextRequest } from "next/server";

export async function updateNoteAction(data: NoteSchemaType,id:string) {
    try{
        const myCookies = await cookies();
        const accessToken = await getToken({req:{cookies: myCookies } as unknown as NextRequest });

        console.log("🚀 ~ addNoteAction ~ accessToken:", accessToken);

        const response= await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/notes/${id}`,{
            method:"PUT",
            headers:{
                "Content-Type":"application/json",
                token:`3b8ny__${accessToken?.token}`,
            },
            body:JSON.stringify(data),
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