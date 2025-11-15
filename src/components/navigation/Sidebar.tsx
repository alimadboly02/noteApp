import { HomeIcon, LogOutIcon, StickyNoteIcon } from "lucide-react";
import React from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import LogoutButton from "../LogoutButton";
export default function Sidebar() {
  return (
    <div className="p-0 min-h-screen bg-gray-900 
    md:w-auto 
    w-fit  text-white">
      <ul className="list-none">
        <li className="p-3 pr-2  lg:flex  items-center">

          <div className="flex items-center">
            <StickyNoteIcon className="text-cyan-500 text-2xl" />
            <p className="pl-3 text-lg hidden sm:inline">Notes</p>
          </div>
        </li>

        <li className="p-3 pr-5 hover:bg-gray-800">
          <Tooltip>
            <TooltipTrigger>
              <a href="/#" className="flex items-center">
                <HomeIcon />
                <span className="pl-2 hidden sm:inline">Home</span>
              </a>
            </TooltipTrigger>
            <TooltipContent>
              <p>Home</p>
            </TooltipContent>
          </Tooltip>
        </li>
        <li className="p-3 pr-5 hover:bg-gray-800">

           
             <div>
              <LogoutButton/>
             </div>
            
            
        </li>
      </ul>
    </div>
  );
}
