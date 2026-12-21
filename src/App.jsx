import { useState, useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/layout/Sidebar";
import Header from "./components/layout/Header";
import DashboardPage from "./Pages/DashboardPage";
import LoginPage from "./pages/LoginPage";
import { supabase } from "./api/supabaseClient";

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: Infinity } },
});

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [session, setSession] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  let hasAuthParams = false;
  if (window.location.search.indexOf("code=") !== -1) {
    hasAuthParams = true;
  }
  if (window.location.hash.indexOf("access_token=") !== -1) {
    hasAuthParams = true;
  }

  useEffect(function () {
    const authListener = supabase.auth.onAuthStateChange(
      function (event, newSession) {
        if (newSession) {
          setSession(newSession);
          setIsLoading(false);

          if (
            window.location.search.indexOf("code=") !== -1 ||
            window.location.hash.indexOf("access_token=") !== -1
          ) {
            window.history.replaceState({}, document.title, "/");
          }
        } else {
          setSession(null);
          setIsLoading(false);
        }
      },
    );

    supabase.auth.getSession().then(function (response) {
      if (response.data.session) {
        setSession(response.data.session);
        if (
          window.location.search.indexOf("code=") !== -1 ||
          window.location.hash.indexOf("access_token=") !== -1
        ) {
          window.history.replaceState({}, document.title, "/");
        }
      }
      setIsLoading(false);
    });

    return function () {
      authListener.data.subscription.unsubscribe();
    };
  }, []);

  function toggleSidebar() {
    if (isSidebarOpen === true) {
      setIsSidebarOpen(false);
    } else {
      setIsSidebarOpen(true);
    }
  }

  if (isLoading === true) {
    return (
      <div className="h-screen flex items-center justify-center text-gray-500 text-lg">
        Completing login...
      </div>
    );
  }

  let mainContent;

  if (session === null) {
    if (hasAuthParams === true) {
      mainContent = (
        <div className="h-screen flex items-center justify-center text-gray-500 text-lg">
          Verifying Facebook login...
        </div>
      );
    } else {
      mainContent = <Navigate to="/login" />;
    }
  } else {
    mainContent = (
      <div className="flex h-screen bg-[#F8F9FA] overflow-hidden">
        <Sidebar isOpen={isSidebarOpen} />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header onToggleSidebar={toggleSidebar} />
          <main className="flex-1 overflow-y-auto p-6">
            <Routes>
              <Route path="/" element={<DashboardPage />} />
            </Routes>
          </main>
        </div>
      </div>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/*" element={mainContent} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
