"use client"
import { Spinner } from "@/components/ui/spinner"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { PlusIcon } from "lucide-react";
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
import { zodResolver } from "@hookform/resolvers/zod";
import { addNoteAction } from "@/actions/addNote.action";
import { toast } from "react-toastify";
import { useContext, useState } from "react";
import { GetNotesContext } from "@/context/GetNotesContext";

export function AddNoteModal() {
  const {getAllNotes} = useContext(GetNotesContext);
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const form = useForm<NoteSchemaType>({
    resolver: zodResolver(noteSchema),
    defaultValues: {
      title: "",
      content: "",
    },
  });
  async function onSubmit(data: NoteSchemaType) {
    setLoading(true);
    console.log( "AddNoteModal onSubmit: "+data);
   const res= await addNoteAction(data);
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
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size={"lg"}>
          <PlusIcon /> Add Note
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add a New Note</DialogTitle>
          <DialogDescription>
            Fill in the details below to create a new note.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            {/* Title */}
            <FormField
              name="title"
              render={({ field }) => (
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
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Content</FormLabel>
                  <FormControl>
                    <Textarea
                    className="resize-none"
                      placeholder="Enter note content"
                     rows={5}
                     cols={5}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Actions */}
            <div className="flex justify-end">
              <Button disabled={loading} type="submit">Add Note {loading && <Spinner />}</Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
