import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import {RouterProvider} from 'react-router-dom'
import './index.css'
import Router from './Router'
import {AuthProvider} from './Components/context/AuthContext'
import {LangProvider} from './Components/context/LangContext'
import {ToastProvider} from './Components/context/ToastContext'
createRoot(document.getElementById('root')).render(<StrictMode><LangProvider><ToastProvider><AuthProvider><RouterProvider router={Router}/></AuthProvider></ToastProvider></LangProvider></StrictMode>)
