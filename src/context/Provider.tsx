"use client"
import React from 'react'
import GetNotesContextProvider from './GetNotesContext'


export default function Provider({children}:{children:React.ReactNode}) {
  return (
    <GetNotesContextProvider>
        {children}
    </GetNotesContextProvider>
  )
}
