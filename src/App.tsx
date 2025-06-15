
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useAccessibility } from "@/hooks/useAccessibility";
import { useState } from "react";

// Pages
import { Landing } from "./pages/Landing";
import { Register } from "./pages/Register";
import { SignIn } from "./pages/SignIn";
import { Dashboard } from "./pages/Dashboard";
import { Billing } from "./pages/Billing";
import { ErrorPage } from "./pages/ErrorPage";
import { Settings } from "./pages/Settings";
import { Support } from "./pages/Support";
import { ProgressTracking } from "./pages/ProgressTracking";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => {
  const { isHighContrast, toggleHighContrast } = useAccessibility();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleSignOut = () => {
    setIsAuthenticated(false);
    console.log('User signed out');
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <div className={`min-h-screen flex flex-col ${
            isHighContrast ? 'bg-black text-white' : 'bg-white text-gray-900'
          }`}>
            <Header
              isHighContrast={isHighContrast}
              onToggleContrast={toggleHighContrast}
              isAuthenticated={isAuthenticated}
              onSignOut={handleSignOut}
            />
            
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Landing isHighContrast={isHighContrast} />} />
                <Route path="/register" element={<Register isHighContrast={isHighContrast} />} />
                <Route path="/signin" element={<SignIn isHighContrast={isHighContrast} />} />
                <Route path="/dashboard" element={<Dashboard isHighContrast={isHighContrast} />} />
                <Route path="/billing" element={<Billing isHighContrast={isHighContrast} />} />
                <Route path="/settings" element={<Settings isHighContrast={isHighContrast} />} />
                <Route path="/support" element={<Support isHighContrast={isHighContrast} />} />
                <Route path="/progress" element={<ProgressTracking isHighContrast={isHighContrast} />} />
                <Route path="/error" element={<ErrorPage isHighContrast={isHighContrast} />} />
                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            
            <Footer isHighContrast={isHighContrast} />
          </div>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
