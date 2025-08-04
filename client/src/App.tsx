import { Switch, Route, useLocation } from "wouter";
import { useEffect, useState } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { MainNavigation } from "@/components/layout/main-navigation";
import { authService, type AuthUser } from "@/lib/auth";

// Pages
import Login from "@/pages/login";
import Dashboard from "@/pages/dashboard";
import BambooDashboard from "@/pages/bamboo-dashboard";
import Candidates from "@/pages/candidates";
import Employees from "@/pages/employees";
import CandidateApplication from "@/pages/candidate-application";
import NotFound from "@/pages/not-found";

// Protected Route Component
function ProtectedRoute({ 
  children, 
  allowedRoles = [] 
}: { 
  children: React.ReactNode;
  allowedRoles?: string[];
}) {
  const [, navigate] = useLocation();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const currentUser = authService.getUser();
    
    if (!currentUser || !authService.isAuthenticated()) {
      navigate("/login");
      return;
    }

    if (allowedRoles.length > 0 && !allowedRoles.includes(currentUser.role)) {
      navigate("/dashboard");
      return;
    }

    setUser(currentUser);
    setIsLoading(false);
  }, [navigate, allowedRoles]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}

// Public Route Component (redirects to dashboard if authenticated)
function PublicRoute({ children }: { children: React.ReactNode }) {
  const [, navigate] = useLocation();

  useEffect(() => {
    if (authService.isAuthenticated()) {
      navigate("/dashboard");
    }
  }, [navigate]);

  return <>{children}</>;
}

// Root Redirect Component
function RootRedirect() {
  const [, navigate] = useLocation();
  
  useEffect(() => {
    if (authService.isAuthenticated()) {
      navigate("/dashboard");
    } else {
      navigate("/login");
    }
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-gray-600">Redirecting...</p>
      </div>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      {/* Public Routes */}
      <Route path="/login">
        <PublicRoute>
          <Login />
        </PublicRoute>
      </Route>
      
      <Route path="/apply">
        <CandidateApplication />
      </Route>

      {/* Protected Routes */}
      <Route path="/dashboard">
        <ProtectedRoute allowedRoles={["admin", "employee"]}>
          <div className="flex">
            <MainNavigation />
            <div className="flex-1">
              <BambooDashboard />
            </div>
          </div>
        </ProtectedRoute>
      </Route>

      <Route path="/candidates">
        <ProtectedRoute allowedRoles={["admin"]}>
          <div className="flex">
            <MainNavigation />
            <div className="flex-1">
              <Candidates />
            </div>
          </div>
        </ProtectedRoute>
      </Route>

      <Route path="/employees">
        <ProtectedRoute allowedRoles={["admin", "employee"]}>
          <div className="flex">
            <MainNavigation />
            <div className="flex-1">
              <Employees />
            </div>
          </div>
        </ProtectedRoute>
      </Route>

      {/* Root route - redirect based on authentication */}
      <Route path="/" component={RootRedirect} />

      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
