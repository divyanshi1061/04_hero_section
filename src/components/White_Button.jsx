import React from 'react'

function White_Button({icon,text}) {
  return (
    <button className="flex items-center gap-2 px-8 py-4 border border-gray-300 shadow-2xl text-2xl font-bold  rounded-full">
      {icon}
      {text} 
      
     
    </button>
  )
}

export default White_Button