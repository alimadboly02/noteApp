"use client"
import React, { useContext } from 'react'
import { Trash2Icon } from 'lucide-react'
import { deleteNoteAction } from '@/actions/deletNote.action';
import { toast } from 'react-toastify';
import { GetNotesContext } from '@/context/GetNotesContext';

export default function DeleteButton({id}:{id:string}) {
    const {getAllNotes} = useContext(GetNotesContext)
    async function deleteNote(){
        const tostId = toast.loading("Please wait...")
        const res= await deleteNoteAction(id);
        if(res.ok){
            getAllNotes();
            toast.update(tostId , { render: res.msg, type: "success", isLoading: false,autoClose: 5000,closeOnClick:true });
        }else{
            toast.update(tostId , { render: res.msg, type: "error", isLoading: false ,autoClose: 5000,closeOnClick:true});
        }
    }
  return (
    <> 
    <button onClick={deleteNote} >
<Trash2Icon className="text-xl cursor-pointer text-red-500" />
    </button>
    </>
  )
}
