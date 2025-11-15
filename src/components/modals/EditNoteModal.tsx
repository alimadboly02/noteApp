"use client";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { EditIcon } from "lucide-react";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { noteSchema, NoteSchemaType } from "@/schema/note.schema";
import { NoteData } from "@/types/note";
import { zodResolver } from "@hookform/resolvers/zod";
import { useContext, useState } from "react";
import { updateNoteAction } from "@/actions/udateNote.action";
import { toast } from "react-toastify";
import { GetNotesContext } from "@/context/GetNotesContext";
import { Spinner } from "../ui/spinner";

export function EditNoteModal({note}:{note:NoteData}) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const {getAllNotes} = useContext(GetNotesContext);

  const form = useForm<NoteSchemaType>({
    defaultValues:{
      content:note.content,
      title:note.title,  
    },
    resolver: zodResolver(noteSchema),
  });
  async function onSubmit(data:NoteSchemaType) {
    setLoading(true);
   try { 
    
    const res = await updateNoteAction(data ,note._id);
     
    if(res.ok){
         toast.success("Note added successfully");
        form.reset();
        setOpen(false);
         getAllNotes();
       }
       else{
       
         toast.error("Add note failed: "+res.msg);
       }
        setLoading(false);
  }
   
   
   catch(error){
    console.log(error)
   }
   
  }
  return (
    <Dialog open={open} onOpenChange={
      ()=>{
        form.reset();
        setOpen(!open);
      }
    }>
      <DialogTrigger>
        <EditIcon className="text-xl cursor-pointer text-blue-500" />
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Note</DialogTitle>
          <DialogDescription>
            Update the note details below and save your changes.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
            {/* Title */}
            <FormField
              name="title"
              render={({field}) => (
                <FormItem>
                  <FormLabel>Title</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter note title" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Content */}
            <FormField
              name="content"
              render={({field}) => (
                <FormItem>
                  <FormLabel>Content</FormLabel>
                  <FormControl>
                    <Textarea className="resize-none" placeholder="Enter note content" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Actions */}
            <div className="flex justify-end">
              <Button disabled={loading} type="submit">{
                loading&& <Spinner/>}Save</Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
