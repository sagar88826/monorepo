import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import { TRPCReactProvider } from "./lib/trpc/provider";
import { store } from "./store";
import { Dashboard } from "./features/dashboard/Dashboard";
import { AuthPage } from "./features/auth/AuthPage";
import { useAuth } from "./hooks/useAuth";
import "./lib/i18n"; // Initialize i18n

function AppContent() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <AuthPage />;
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

function App() {
  return (
    <Provider store={store}>
      <TRPCReactProvider>
        <div className="min-h-screen bg-background text-foreground">
          <AppContent />
        </div>
      </TRPCReactProvider>
    </Provider>
  );
}

export default App;
