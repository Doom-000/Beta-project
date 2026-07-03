import { useState, useEffect } from "react";
import { UserProfile } from "./types";
import LoginPage from "./components/LoginPage";
import PortfolioHome from "./components/PortfolioHome";

const STORAGE_KEY = "grid_channel_hub_user";
const LOGGED_IN_KEY = "grid_channel_hub_logged_in";

export default function App() {
  // 1. Initialize user state from Local Storage or default
  const [user, setUser] = useState<UserProfile>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse saved user state:", e);
      }
    }
    return {
      name: "Supawit",
      email: "supawit.duna@sbac.ac.th",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
      savedIds: [],
      completedIds: [],
      notes: {},
      merchCart: {},
    };
  });

  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem(LOGGED_IN_KEY) === "true";
  });

  // Save state on change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    
    // Synchronize user profile into registered users directory
    try {
      const regData = localStorage.getItem("grid_hub_registered_users");
      if (regData) {
        const regUsers = JSON.parse(regData);
        const index = regUsers.findIndex((u: any) => u.email.toLowerCase() === user.email.toLowerCase());
        if (index !== -1) {
          regUsers[index].profile = user;
          localStorage.setItem("grid_hub_registered_users", JSON.stringify(regUsers));
        }
      }
    } catch (e) {
      console.error("Failed to synchronize user state to registered accounts database:", e);
    }
  }, [user]);

  const handleLoginSuccess = (profile: UserProfile) => {
    setUser(profile);
    setIsLoggedIn(true);
    localStorage.setItem(LOGGED_IN_KEY, "true");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.setItem(LOGGED_IN_KEY, "false");
  };

  if (!isLoggedIn) {
    return <LoginPage onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <PortfolioHome
      user={user}
      onUpdateUser={setUser}
      onLogout={handleLogout}
    />
  );
}
