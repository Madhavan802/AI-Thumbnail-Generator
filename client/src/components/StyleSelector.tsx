import type React from "react";
import { thumbnailStyles, type ThumbnailStyle } from "../assets/assets"
import { ChevronDownIcon, CpuIcon, ImageIcon, PenToolIcon, SparkleIcon, SquareIcon } from "lucide-react";


export const StyleSelector = ({value,onChange,isOpen,setIsOpen}:{
    value:ThumbnailStyle;
    onChange:(style:ThumbnailStyle)=>void;
    isOpen:boolean; setIsOpen:(open:boolean)=>void
}) => {
   
  const styleDescriptions:Record<ThumbnailStyle,string>={
    "Bold & Graphic":"High contrast,bold typography,   striking visuals",
    "Minimalist":"High contrast,bold typography, striking visuals",
    "Photorealistic":"Photo-based, natural looking",
    "Illustrated":"Hand-drawn, artistic, creative",
    "Tech/Futuristic":"Modern, sleek, tech-inspired",
  }

  const styleIcons:Record<ThumbnailStyle,React.ReactNode>={
    "Bold & Graphic":<SparkleIcon className="h-4 w-4"/>,
    "Minimalist":<SquareIcon className="h-4 w-4"/>,
    "Photorealistic":<ImageIcon className="h-4 w-4" />,
    "Illustrated": <PenToolIcon className="h-4 w-4" />,
    "Tech/Futuristic":<CpuIcon className="h-4 w-4" />,
  }


  return (
     <div className="relative space-y-3 dark">
       <label className='block text-sm font-medium text-slate-800'>Thumbnail Style</label>

       <button type="button" onClick={()=>setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between rounded-md border px-4 py-3 text-left transition bg-slate-50 border-slate-200 text-slate-800 hover:bg-white"
        >
          <div className="space-y-1">
               <div className="flex items-center gap-2 font-medium">
                {styleIcons[value]}
                <span>{value}</span>
               </div>
               <p className="text-xs text-slate-500">{styleDescriptions[value]}</p>
          </div>
          <ChevronDownIcon className={['h-5 w-5 text-slate-400 transition-transform',isOpen && 'rotate-180'].join(' ')}/>
       </button>

       {isOpen && (
        <div className="absolute bottom-0 z-50 mt-1 w-full rounded-md border border-slate-200 bg-white shadow-lg">
            {thumbnailStyles.map((style)=>(
                <button key={style}
                type='button'
                onClick={()=> {onChange(style);
                  setIsOpen(false);  
                }}
                className="flex w-full items-start gap-3 px-4 py-3 text-left transition hover:bg-emerald-50"
                >
                <div className="mt-0.5">{styleIcons[style]}</div>
                <div>
                    <p className="font-medium">{style}</p>
                    <p className="text-xs text-slate-500">{styleDescriptions[style]}</p>
                </div>
                </button>
            ))}

        </div>
       )}
     </div>
  )
}
