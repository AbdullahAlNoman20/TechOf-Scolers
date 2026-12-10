import {createBrowserRouter,Navigate} from 'react-router-dom'
import Root from './Root'
import Login from './Pages/Login/Login'
import PublicLayout from './Pages/Public/PublicLayout'
import Home from './Pages/Public/Home'
import CourseDetail from './Pages/Public/CourseDetail'
import Plus from './Pages/Public/Plus'
import RoleRoute from './Components/Shared/RoleRoute'
import DashboardLayout from './Components/layout/DashboardLayout'
import {ROLES} from './Components/constants/roles'
import {routesFor} from './Pages/modules/routes'
const roleRoute=r=>({path:`/app/${r}`,element:<RoleRoute role={r}><DashboardLayout/></RoleRoute>,children:routesFor(r)})
export default createBrowserRouter([{element:<Root/>,children:[{element:<PublicLayout/>,children:[{path:'/',element:<Home/>},{path:'/course/:id',element:<CourseDetail/>},{path:'/plus',element:<Plus/>}]},{path:'/login',element:<Login/>},...Object.values(ROLES).map(roleRoute),{path:'*',element:<Navigate to="/login" replace/>}]}])
