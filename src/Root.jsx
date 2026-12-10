import {Outlet,useLocation} from 'react-router-dom'
import EduBackground from './Components/Shared/EduBackground'
export default function Root(){const {pathname}=useLocation();return <>{!pathname.startsWith('/app/')&&<EduBackground/>}<Outlet/></>}
