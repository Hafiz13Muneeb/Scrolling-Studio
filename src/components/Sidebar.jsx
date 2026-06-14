import React from "react"
import Button from "./Button"
import { navLinksUpper, navLinksMiddle, navLinksBottom } from "../data/NavLinks.js";

const Sidebar = () => {
  const navLinksUpr = navLinksUpper;  
  const navLinksMdl = navLinksMiddle;
  const navLinksBtm = navLinksBottom;
  
  return (
    <aside className="w-64 h-full flex flex-col min-h-screen items-center justify-between bg-[#222] text-[#fff] p-4">

    <div className="border-b border-[#fff]/20 w-full flex flex-col justify-center">
    {navLinksUpr.map((link, idx)=>{
      link.name = link.name.toUpperCase();
      return (
        <Button key={idx} text={link.name} svg={link.icon} cstmCssOfBtn="text- bg-transparent hover:bg-blur-transparent hover:text-blue-500" cstmCssOfSvg="text-[#fff]" />
      )
    })}
    </div>


    <div className="border-b border-[#fff]/20 w-full flex flex-col justify-center">
    {navLinksMdl.map((link, idx)=>{
      link.name = link.name.toUpperCase();
      return (
        <Button key={idx} text={link.name} svg={link.icon} cstmCssOfBtn="text- bg-transparent hover:bg-blur-transparent hover:text-blue-500" cstmCssOfSvg="text-[#fff]" />
      )
    })}
    </div>
    <div className="bottom">
      <Button text="Logout" svg={
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-log-out-icon lucide-log-out"><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/></svg>
      } cstmCssOfBtn="text- bg-red-800/20 hover:bg-blur-transparent  hover:text-red-600" cstmCssOfSvg="text-[#fff]" />
    </div>
    </aside>
  )
}

export default Sidebar