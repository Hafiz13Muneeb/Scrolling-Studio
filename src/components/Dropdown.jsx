import { useState } from "react"

const Dropdown = ({ Title })=> {

    const [isOpen, setIsOpen] = useState(true)

    return (
        <>
        { isOpen && <div className="mt-2 text-gray-300">
        <h2 className="">{Title || "Title__"} 
        <svg className="inline-block" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-down-icon lucide-chevron-down"><path d="m6 9 6 6 6-6"/></svg>
        </h2>
        </div>}
        </>
    )

}

export default Dropdown;