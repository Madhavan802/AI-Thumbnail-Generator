

export const SoftBackdrop = () => {
  return (
    
            <div className='fixed inset-0 -z-1 pointer-events-none'>
                <div className='absolute left-1/2 top-20 -translate-x-1/2 w-245 h-115 bg-linear-to-tr from-emerald-200/70 to-transparent rounded-full blur-3xl' />
                <div className='absolute right-12 bottom-10 w-105 h-55 bg-linear-to-bl from-teal-100/80 to-transparent rounded-full blur-2xl' />
            </div>
    
  )
}
