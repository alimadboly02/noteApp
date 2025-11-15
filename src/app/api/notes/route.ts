import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req:NextRequest,res:NextResponse){
    
        const accessToken = await getToken({req:req});
    const result = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/notes`,{
        method:"GET",
        headers:{
            "Content-Type":"application/json",
            token:`3b8ny__${accessToken?.token}`,
           
        }
    })
        const notes = await result.json();

    return NextResponse.json(notes);
}
