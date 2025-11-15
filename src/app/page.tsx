
import Sidebar from "@/components/navigation/Sidebar";
import { AddNoteModal } from "@/components/modals/AddNoteModal";
import DisplayNotes from "@/components/DisplayNotes";



 

export default  function Home() {
  

  return (
    <>
  
      <div className="overflow-hidden flex">
        <div className="w-1/5 fixed">
          <Sidebar />
        </div>

        <div className="w-4/5 p-5 ml-auto">
          <div className="flex justify-end me-2 mb-3">
            <AddNoteModal />
          </div>
        <DisplayNotes />
        </div>
      </div>
    </>
  );
}
