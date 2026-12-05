import { RectangleHorizontal, RectangleVertical, Square } from 'lucide-react'
import { aspectRatios,type AspectRatio } from '../assets/assets'
import { button } from 'motion/react-client';

export const AspectRatioSelector = ({value,onChange}:{value:AspectRatio; onChange:(ratio:AspectRatio)=>void}) => {

   const iconMap={
    '16:9':<RectangleHorizontal className='size-6'/>,
    '1:1':<Square className='size-6'/>,
    '9:16':<RectangleVertical className='size-6'/>
   } as Record<AspectRatio,React.ReactNode>

  return (
    <div className='space-y-3 dark'>
        <label className='block text-sm font-medium text-slate-800'>Aspect Ratio</label>

        <div className='flex flex-wrap gap-2'>
           {aspectRatios.map((ratio)=>{
            const selected=value===ratio;

            return (
                 <button key={ratio} type='button' onClick={()=>onChange(ratio)} 
                 
                 className={`flex items-center gap-2 rounded-md border px-5 py-2.5 text-sm transition border-slate-200 ${selected? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-500' :'hover:bg-slate-50'}`}>
                    {iconMap[ratio]}
                    <span className='tracking-widest'>{ratio}</span>
                 </button>
            )
           })}
        </div>
    </div>
  )
}
