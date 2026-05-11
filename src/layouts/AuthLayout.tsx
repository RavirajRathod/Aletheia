
import { Outlet } from "react-router-dom"

const AuthLayout = () => {
  return (
    <div className="relative overflow-hidden min-h-screen flex justify-center items-center bg-background px-4">
      <div className="h-96 w-96 bg-primary/20 absolute -top-48 -right-48 rounded-full blur-[120px] pointer-events-none"/> 
      <div className="h-96 w-96 bg-sky-500/20 absolute -bottom-48 -left-48 rounded-full blur-[120px] pointer-events-none"/>
      <div className="w-full max-w-md p-8 rounded-2xl border border-border bg-card/50 shadow-md shadow-black/20 ">
        <Outlet />
      </div>
    </div>
  )
}

export default AuthLayout