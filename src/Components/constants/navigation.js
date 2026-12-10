import {LayoutDashboard,BookOpen,PlayCircle,Video,LifeBuoy,ClipboardCheck,PenTool,ShieldCheck,Sparkles,MessagesSquare,FileText,BarChart3,Settings,Briefcase} from 'lucide-react'
import {ROLES as R} from './roles'
const ALL=Object.values(R),ST=[R.TEACHER,R.ADMIN,R.SUPER]
export const NAV=[
{to:'dashboard',icon:LayoutDashboard,roles:ALL},{to:'courses',icon:BookOpen,roles:ALL},{to:'learn',icon:PlayCircle,roles:[R.STUDENT]},{to:'live',icon:Video,roles:ALL},{to:'doubts',icon:LifeBuoy,roles:ALL},
{to:'exams',icon:ClipboardCheck,roles:[R.STUDENT,...ST]},{to:'assignments',icon:FileText,roles:[R.STUDENT,...ST]},{to:'circle',icon:MessagesSquare,roles:ALL},{to:'studio',icon:PenTool,roles:ST},
{to:'insights',icon:BarChart3,roles:[...ST,R.SUPPORT]},{to:'business',icon:Briefcase,roles:[R.ADMIN,R.SUPER]},{to:'admin',icon:ShieldCheck,roles:[R.ADMIN,R.SUPER]},{to:'ai',icon:Sparkles,roles:ALL},{to:'settings',icon:Settings,roles:ALL}]
export const can=(u,n)=>n.roles.includes(u.role)||(u.perms||[]).includes(n.to)
