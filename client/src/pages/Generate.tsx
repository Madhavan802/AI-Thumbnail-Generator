import { useCallback, useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { colorSchemes, type ThumbnailStyle, type AspectRatio, type IThumbnail } from "../assets/assets";
import { SoftBackdrop } from "../components/SoftBackdrop";
import { AspectRatioSelector } from "../components/AspectRatioSelector";
import { StyleSelector } from "../components/StyleSelector";
import { ColorSchemeSelector } from "../components/ColorSchemeSelector";
import { PreviewPanel } from "../components/previewPanel";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import api from "../configs/api";

const Generate=()=>{
   
    const {id}=useParams();
    const {pathname}=useLocation();
    const navigate=useNavigate();
    const {isLoggedIn}=useAuth();

    const [title,setTitle]=useState('')
    const [additionalDetails,setAdditionalDetails]=useState('')

    const [thumbnail,setThumbnail]=useState<IThumbnail | null>(null)

    const [loading,setLoading]=useState(false)

    const [aspectRatio,setAspectRatio]=useState<AspectRatio>('16:9')

    const [colorSchemeId,setColorSchemeId]=useState<string>(colorSchemes[0].id)


    const [style,setStyle]=useState<ThumbnailStyle>('Bold & Graphic')

    const [styleDropdownOpen,setStyleDropdownOpen]=useState(false)
  
    const handleGenerate=async()=>{
        if(!isLoggedIn){
            navigate('/login');
            return;
        }
        if(!title.trim()){
            toast.error('Title is required');
            return;
        }

        setLoading(true);

        const payload={
            title: title.trim(),
            prompt:additionalDetails.trim(),
            style,
            aspect_ratio:aspectRatio,
            color_scheme:colorSchemeId,
            text_overlay:true
        };

        try{
            const {data}=await api.post('/api/thumbnail/generate',payload);

            if(data.thumbnail){
                navigate(`/generate/${data.thumbnail._id}`);
                toast.success(data.message);
            }
        }catch(error){
            const message = error && typeof error === 'object' && 'response' in error
                ? (error as {response?: {data?: {message?: string}}}).response?.data?.message
                : error instanceof Error ? error.message : 'Failed to generate thumbnail';
            toast.error(message || 'Failed to generate thumbnail');
            setLoading(false);
        }

    }
    
    const fetchThumbnail=useCallback(async()=>{
           try{
              const {data}=await api.get(`/api/user/thumbnail/${id}`);
              const fetchedThumbnail=data?.thumbnail as IThumbnail | undefined;
              setThumbnail(fetchedThumbnail ?? null);
              setLoading(Boolean(fetchedThumbnail?.isGenerating));
              setAdditionalDetails(fetchedThumbnail?.user_prompt ?? '');
              setTitle(fetchedThumbnail?.title ?? '');
              setColorSchemeId(fetchedThumbnail?.color_scheme ?? colorSchemes[0].id);
              setAspectRatio(fetchedThumbnail?.aspect_ratio ?? '16:9');
              setStyle(fetchedThumbnail?.style ?? 'Bold & Graphic');

           }catch(error){
               console.log(error);
               setLoading(false);
               const message = error && typeof error === 'object' && 'response' in error
                   ? (error as {response?: {data?: {message?: string}}}).response?.data?.message
                   : error instanceof Error ? error.message : 'Failed to load thumbnail';
               toast.error(message || 'Failed to load thumbnail');
           }
    },[id])

    useEffect(()=>{
        if(isLoggedIn && id){
          void fetchThumbnail();
        }
        if(id && loading && isLoggedIn){
             const interval=setInterval(()=>{
              void fetchThumbnail();
             },5000);
             return ()=> clearInterval(interval);
        }
    }
     ,[id, loading, isLoggedIn, fetchThumbnail])


     useEffect(()=>{
         if(!id && thumbnail){
          setThumbnail(null)
         }
     },[pathname])

    return (
        <>
        <SoftBackdrop />
        <div className="pt-24 min-h-screen">
            <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-28 lg:pb-8">
                 <div className="grid lg:grid-cols-[400px_1fr] gap-8">

                    {/*LEFT PANEL */}
                    <div className={`space-y-6 ${id && 'pointer-events-none'}`}>

                      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xl space-y-6">
                      
                        <div>
                            <h2 className="text-xl font-bold text-slate-900 mb-1">Create Your Thumbnail</h2>
                            <p className="text-sm text-slate-500">Describe your vision and let AI bring it to life</p>
                        </div>

                        <div className="space-y-5">
                         {/*Title INPUT */}
                          <div className="space-y-2">
                            <label className="block text-sm font-medium">Title or Topic</label>
                            <input type="text" value={title} onChange={(e)=>setTitle(e.target.value)} maxLength={100} placeholder="e.g.,10 Tips for Better sleep" className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"/>
                            <div className="flex justify-end">
                                <span className="text-xs text-slate-400">{title.length}/100</span>
                            </div>
                          </div>

                          {/*AspectRatioSelector */}

                          <AspectRatioSelector value={aspectRatio} onChange={setAspectRatio}/>
                          {/* styleSelector */}

                          <StyleSelector value={style} 
                          onChange={setStyle}
                          isOpen={styleDropdownOpen} setIsOpen={setStyleDropdownOpen}/>


                          {/*ColorSchemeSelector*/}
                          <ColorSchemeSelector value={colorSchemeId} onChange={setColorSchemeId}/>

          

                          {/* DETAILS */}
                          <div className="space-y-2">
                            <label className="block text-sm font-medium">
                              Additional Prompts

                              <span className="text-slate-400 text-xs">(optional)</span>
                            </label>
                            <textarea value={additionalDetails} onChange={(e)=>setAdditionalDetails(e.target.value)}rows={3}  placeholder="Add any specific elements,mood,or style preference..."  className="w-full px-4 py-3 rounded-lg 
                            border border-slate-200 bg-slate-50
                            text-slate-900
                            placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"></textarea>
                          </div>
                        </div>

                        {/* BUTTON */}

                        {!id && (
                            <button onClick={handleGenerate} disabled={loading}  className="text-[15px] w-full py-3.5 rounded-xl font-medium bg-emerald-600 hover:bg-emerald-700 text-white disabled:cursor-not-allowed transition-colors">
                                {loading ? 'Generating...': 'Generate Thumbnail'}
                            </button>
                        )}


                      </div>
                    </div>
                    {/*RIGHT PANEL*/}
                    <div>
                         <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xl">
                             <h2 className="text-lg font-semibold text-slate-900 mb-4">Preview</h2>
                             <PreviewPanel thumbnail={thumbnail} isLoading={loading} aspectRatio={aspectRatio} />
                         </div>
                    </div>
                 </div>
            </main>
            
        </div>
        </>
    )
}
export default Generate;