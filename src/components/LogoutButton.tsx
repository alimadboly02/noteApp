"use client"
import { LogOutIcon } from 'lucide-react'
import { signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Spinner } from './ui/spinner';



export default function LogoutButton() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    async function logout(){
        setLoading(true);
        await signOut();
        router.push("/login");
        setLoading(false);
    }
   
  return (
    <>
     
    <button onClick={()=>{
        logout()
  
      
    }} className="flex items-center">
                {loading ? <Spinner/> : < LogOutIcon />}
            
                <span className="pl-2 hidden sm:inline">Logout</span>


                
    </button>
    
    </>
  )
}
