import { lazy} from "react"
import { Routes, Route, BrowserRouter} from "react-router-dom"
import AuthLayout from "@/layouts/AuthLayout"

const Login = lazy(() => import("@/pages/Auth/Login"))

const AppRoutes = () => {

  const authRoutes = [
    { 
      path: "/",
      element: <Login />,
    },
  ]
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AuthLayout />} >
        {authRoutes.map((route, index) => (
          <Route key={index} path={route.path} element={route.element} />
        ))}
        </Route>
      </Routes>
    </BrowserRouter>
  )
    
}

export default AppRoutes

