"use client"
import React, { useContext, useEffect, useState } from 'react'
import { Spinner } from './ui/spinner';
import { NoteData } from '@/types/note';
import Note from './note/Note';
import GetNotesContextProvider, { GetNotesContext } from '@/context/GetNotesContext';

;

export default function DisplayNotes() {
   
    const context = useContext(GetNotesContext);
    if(!context.Loading){
        context.getAllNotes();
     }
  return (
    <>
       {context.Loading ? (
            <div className="flex justify-center items-center h-screen">
              <div className="">
                <Spinner className="h-16 w-16"/>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
              {context.notes.map((note) => (
                <Note key={note._id} note={note} />
                
              ))}
              </div>)}
    </>
  )
}
