import { Outlet } from "react-router-dom";
import authPanel from "@/assets/auth-panel.png";

const AuthLayout = () => {
  return (
    <div className="h-screen overflow-y-auto bg-background relative">
      {/* Ambient glows */}
      <div className="h-96 w-96 bg-primary/20 absolute top-0 right-0 rounded-full blur-[120px] pointer-events-none" />
      <div className="h-96 w-96 bg-sky-500/20 absolute bottom-0 left-0 rounded-full blur-[120px] pointer-events-none" />

      <div className="min-h-full flex items-center justify-center p-4">
        {/* Card */}
        <div className="relative z-10 w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 rounded-2xl overflow-hidden border border-border shadow-2xl shadow-black/40 bg-card/50">

          {/* Left — image panel */}
          <div className="relative overflow-hidden h-48 md:h-auto">
            <img
              src={authPanel}
              alt="Aletheia editorial"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            <div className="absolute bottom-0 z-10 p-8 ">
              <h2 className="text-2xl font-bold text-white leading-tight">
                Join the <span className="text-primary">Aletheia</span>
                <br />
                Editorial.
              </h2>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Where deep thought meets obsidian canvas. Create your archive of
                truth today.
              </p>
            </div>
          </div>

          {/* Right — form panel */}
          <div className="flex items-center justify-center py-10 px-8 bg-card/80">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
