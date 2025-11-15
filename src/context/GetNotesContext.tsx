"use client"

import { NoteData } from "@/types/note";
import { createContext, useEffect, useState } from "react";
 
interface NoteContextType{
    Loading:boolean,
    notes:NoteData[],
    getAllNotes:()=> void
}


 export const GetNotesContext = createContext<NoteContextType>({
    Loading:false,
    notes:[],
    getAllNotes:()=>{},
});

export default function GetNotesContextProvider({children}:{children:React.ReactNode}) {
  const [Loading, setLoading] = useState<boolean>(true)
      const [notes, setNotes] = useState<NoteData[]>([])
      const getAllNotes = async ()=>{
    const res = await fetch(`/api/notes`,{
        method:"GET",
        headers:{
          "Content-Type":"application/json",
        }
      });
    const data = await res.json();
    if(res.ok){
        setNotes(data.notes || [] as NoteData[]);
     
    }
   
    setLoading(false);
    
    }
      useEffect(() => {
    
            getAllNotes();
        
      }, [])


    return (
        <GetNotesContext.Provider value={{Loading,notes,getAllNotes}}>
            {children}
        </GetNotesContext.Provider>
    )
    
}