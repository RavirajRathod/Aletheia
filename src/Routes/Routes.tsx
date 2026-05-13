import { lazy } from "react"
import { Routes, Route, BrowserRouter } from "react-router-dom"
import AuthLayout from "@/layouts/AuthLayout"
import HomeLayout from "@/layouts/HomeLayout"

// ─── Auth pages ─────────────────────────────────────────────────────────────
const Login          = lazy(() => import("@/pages/Auth/Login"))
const Signup         = lazy(() => import("@/pages/Auth/Signup"))
const ForgotPassword = lazy(() => import("@/pages/Auth/ForgotPassword"))
const OtpVerify      = lazy(() => import("@/pages/Auth/OtpVerify"))
const ResetPassword  = lazy(() => import("@/pages/Auth/ResetPassword"))

// ─── Home pages ─────────────────────────────────────────────────────────────
const Dashboard      = lazy(() => import("@/pages/Home/Dashboard"))

const AppRoutes = () => {

  const authRoutes = [
    { path: "/",                element: <Login /> },
    { path: "/signup",          element: <Signup /> },
    { path: "/forgot-password", element: <ForgotPassword /> },
    { path: "/verify-otp",      element: <OtpVerify /> },
    { path: "/reset-password",  element: <ResetPassword /> },
  ]

  const homeRoutes = [
    { path: "/home",            element: <Dashboard /> },
  ]

  return (
    <BrowserRouter>
      <Routes>
        {/* Auth layout */}
        <Route element={<AuthLayout />}>
          {authRoutes.map((route, i) => (
            <Route key={i} path={route.path} element={route.element} />
          ))}
        </Route>

        {/* Home layout */}
        <Route element={<HomeLayout />}>
          {homeRoutes.map((route, i) => (
            <Route key={i} path={route.path} element={route.element} />
          ))}
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default AppRoutes
