

const Login = () => {
  return (
    <div className="flex flex-col items-center text-center space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-white">Welcome <span className="text-primary">Back.</span></h1>
        <p className="text-zinc-400">Enter your credentials to access your account</p>
      </div>
      <div className="w-full h-48 rounded-xl border border-dashed border-zinc-700 bg-zinc-800/30 flex items-center justify-center text-zinc-500">
        Login Form Placeholder
      </div>
      <div className="text-sm text-foreground">
        Don't have an account? <span className="text-primary hover:underline cursor-pointer">Sign up</span>
      </div>
    </div>
  )
}

export default Login