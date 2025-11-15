import "./Note.css";
import { Trash2Icon } from "lucide-react";
import { EditNoteModal } from "../modals/EditNoteModal";
import DeleteButton from "../DeleteButton";

export default function Note({note}:{note: any }) {
  const {_id, title, content} = note;
  return (
    <div className="noteCard w-full p-3">
      <div className="book relative bg-white shadow-md rounded-md p-4">
        <p className="p-3 font-semibold text-justify text-lg">{content}</p>
        <div className="absolute bottom-2 flex space-x-3">
          <EditNoteModal note={note} />
          <DeleteButton id={_id} />
        </div>
        <div className="cover bg-gray-200 p-2 rounded-md">
          <h3>{title}</h3>
        </div>
      </div>
    </div>
  );
}
