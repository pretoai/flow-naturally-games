
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MarketingLayout } from "@/layouts/MarketingLayout";
import { AppLayout } from "@/layouts/AppLayout";
import { useAccessibility } from "@/hooks/useAccessibility";
import { useState } from "react";

// Pages
import { Landing } from "./pages/Landing";
import { Register } from "./pages/Register";
import { SignIn } from "./pages/SignIn";
import { Dashboard } from "./pages/Dashboard";
import { Family } from "./pages/Family";
import { Billing } from "./pages/Billing";
import { ErrorPage } from "./pages/ErrorPage";
import { Settings } from "./pages/Settings";
import { Support } from "./pages/Support";
import { ProgressTracking } from "./pages/ProgressTracking";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => {
  const { isHighContrast } = useAccessibility();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Marketing Site Routes - Use MarketingLayout */}
            <Route path="/" element={
              <MarketingLayout isHighContrast={isHighContrast}>
                <Landing isHighContrast={isHighContrast} />
              </MarketingLayout>
            } />
            <Route path="/register" element={
              <MarketingLayout isHighContrast={isHighContrast}>
                <Register isHighContrast={isHighContrast} />
              </MarketingLayout>
            } />
            <Route path="/signin" element={
              <MarketingLayout isHighContrast={isHighContrast}>
                <SignIn isHighContrast={isHighContrast} />
              </MarketingLayout>
            } />

            {/* App Routes - Use AppLayout */}
            <Route path="/dashboard" element={
              <AppLayout isHighContrast={isHighContrast}>
                <Dashboard isHighContrast={isHighContrast} />
              </AppLayout>
            } />
            <Route path="/family" element={
              <AppLayout isHighContrast={isHighContrast}>
                <Family isHighContrast={isHighContrast} />
              </AppLayout>
            } />
            <Route path="/progress" element={
              <AppLayout isHighContrast={isHighContrast}>
                <ProgressTracking isHighContrast={isHighContrast} />
              </AppLayout>
            } />
            <Route path="/settings" element={
              <AppLayout isHighContrast={isHighContrast}>
                <Settings isHighContrast={isHighContrast} />
              </AppLayout>
            } />
            <Route path="/support" element={
              <AppLayout isHighContrast={isHighContrast}>
                <Support isHighContrast={isHighContrast} />
              </AppLayout>
            } />
            <Route path="/billing" element={
              <AppLayout isHighContrast={isHighContrast}>
                <Billing isHighContrast={isHighContrast} />
              </AppLayout>
            } />
            <Route path="/error" element={
              <AppLayout isHighContrast={isHighContrast}>
                <ErrorPage isHighContrast={isHighContrast} />
              </AppLayout>
            } />
            
            {/* Catch-all route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
