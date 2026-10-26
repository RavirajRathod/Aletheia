import { lazy, Suspense } from "react";
import { Routes, Route, BrowserRouter, Navigate, Outlet } from "react-router-dom";
import AuthLayout from "@/layouts/AuthLayout";
import HomeLayout from "@/layouts/HomeLayout";
import { useAuthStore } from "@/features/auth/store";
import { useAdminAuthStore } from "@/features/admin/store";

// ─── Loading Fallback ────────────────────────────────────────────────────────
const PageLoader = () => (
  <div className="flex h-full w-full min-h-[50vh] items-center justify-center">
    <div className="flex flex-col items-center gap-3">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      <span className="text-xs font-medium text-zinc-400">Loading...</span>
    </div>
  </div>
);

// ─── Standard User Protected & Public Route Wrappers ────────────────────────
const ProtectedRoute = () => {
  const user = useAuthStore((state) => state.user);
  return user ? <Outlet /> : <Navigate to="/" replace />;
};

const PublicRoute = () => {
  const user = useAuthStore((state) => state.user);
  return user ? <Navigate to="/home" replace /> : <Outlet />;
};

// ─── Admin Protected & Public Route Wrappers ────────────────────────────────
const AdminProtectedRoute = () => {
  const admin = useAdminAuthStore((state) => state.admin);
  return admin ? <Outlet /> : <Navigate to="/admin/login" replace />;
};

const AdminPublicRoute = () => {
  const admin = useAdminAuthStore((state) => state.admin);
  return admin ? <Navigate to="/admin/users" replace /> : <Outlet />;
};

// ─── User Auth pages ────────────────────────────────────────────────────────
const Login          = lazy(() => import("@/pages/Auth/Login"));
const Signup         = lazy(() => import("@/pages/Auth/Signup"));
const ForgotPassword = lazy(() => import("@/pages/Auth/ForgotPassword"));
const OtpVerify      = lazy(() => import("@/pages/Auth/OtpVerify"));
const ResetPassword  = lazy(() => import("@/pages/Auth/ResetPassword"));

// ─── User Home pages ────────────────────────────────────────────────────────
const Dashboard      = lazy(() => import("@/pages/Home/Dashboard"));
const Profile        = lazy(() => import("@/pages/Home/Profile"));
const SettingsPage   = lazy(() => import("@/pages/Home/Settings"));

// ─── Admin pages ────────────────────────────────────────────────────────────
const AdminLayout    = lazy(() => import("@/layouts/AdminLayout"));
const AdminLogin     = lazy(() => import("@/pages/Admin/AdminLogin"));
const AdminDashboard = lazy(() => import("@/pages/Admin/AdminDashboard"));
const UsersList      = lazy(() => import("@/pages/Admin/UsersList"));
const UserDetail     = lazy(() => import("@/pages/Admin/UserDetail"));
const RolesList      = lazy(() => import("@/pages/Admin/RolesList"));
const AdminsList     = lazy(() => import("@/pages/Admin/AdminsList"));

const AppRoutes = () => {
  const authRoutes = [
    { path: "/",                element: <Login /> },
    { path: "/signup",          element: <Signup /> },
    { path: "/forgot-password", element: <ForgotPassword /> },
    { path: "/verify-otp",      element: <OtpVerify /> },
    { path: "/reset-password",  element: <ResetPassword /> },
  ];

  const homeRoutes = [
    { path: "/home",            element: <Dashboard /> },
    { path: "/profile",         element: <Profile /> },
    { path: "/settings",        element: <SettingsPage /> },
  ];

  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* User Auth layout */}
          <Route element={<PublicRoute />}>
            <Route element={<AuthLayout />}>
              {authRoutes.map((route, i) => (
                <Route key={i} path={route.path} element={route.element} />
              ))}
            </Route>
          </Route>

          {/* User Home layout */}
          <Route element={<ProtectedRoute />}>
            <Route element={<HomeLayout />}>
              {homeRoutes.map((route, i) => (
                <Route key={i} path={route.path} element={route.element} />
              ))}
            </Route>
          </Route>

          {/* Admin Auth */}
          <Route element={<AdminPublicRoute />}>
            <Route path="/admin/login" element={<AdminLogin />} />
          </Route>

          {/* Admin Protected layout */}
          <Route element={<AdminProtectedRoute />}>
            <Route element={<AdminLayout />}>
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/users" element={<UsersList />} />
              <Route path="/admin/users/:id" element={<UserDetail />} />
              <Route path="/admin/roles" element={<RolesList />} />
              <Route path="/admin/admins" element={<AdminsList />} />
            </Route>
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default AppRoutes;
