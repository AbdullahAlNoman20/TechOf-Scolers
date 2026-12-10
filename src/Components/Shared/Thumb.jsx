import Ph from './Ph'
export default function Thumb({c,h='h-36'}){return <Ph src={`courses/course-${c.id}.jpg`} alt={c.title} className={`${h} w-full rounded-xl`}/>}
