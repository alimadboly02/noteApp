"use server"

import { RegisterSchemaType } from "@/schema/register.schema";

export async function registerAction(data: RegisterSchemaType) {
 try{
    const response = await fetch(`${process.env.API_BASE_URL}/users/signUp`,{
        method:"POST",
        body:JSON.stringify(data),
        headers:{
            "Content-Type":"application/json",
        }
    })
    const res = await response.json()
    console.log(res)
    return res;

 }catch(error){
    console.log(error)
 }
}