import Ph from '../Shared/Ph'
export default function Banner({src,className='',children}){
 return <section className={`relative overflow-hidden rounded-3xl bg-navy text-white ${className}`}>
 <Ph hd src={src} className="absolute inset-0 h-full w-full"/><div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/80 to-navy/30 md:bg-gradient-to-r"/>
 <div className="relative flex h-full min-h-[inherit] flex-col justify-end p-6 md:p-8">{children}</div></section>}