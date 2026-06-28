import { useEffect, useState } from "react";

import api from "../api/axios";
import Navbar from "../components/landing/Navbar";
import Hero from "../components/landing/Hero";
import Features from "../components/landing/Features";
import About from "../components/landing/About";
import Statistics from "../components/landing/Statistics";
import Footer from "../components/landing/Footer";

function LandingPage() {
  const [userProfile, setUserProfile] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("accessToken");

    if (!token) {
      setIsAuthenticated(false);
      setUserProfile(null);
      return;
    }

    const fetchProfile = async () => {
      try {
        const response = await api.get("/api/accounts/profile/");
        setUserProfile(response.data);
        setIsAuthenticated(true);
      } catch (error) {
        console.error("Failed to fetch profile", error);
        setIsAuthenticated(false);
        setUserProfile(null);
      }
    };

    fetchProfile();
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <Navbar userProfile={userProfile} isAuthenticated={isAuthenticated} />
      <Hero userProfile={userProfile} isAuthenticated={isAuthenticated} />
      <Features userProfile={userProfile} isAuthenticated={isAuthenticated} />
      <Statistics userProfile={userProfile} isAuthenticated={isAuthenticated} />
      <About userProfile={userProfile} isAuthenticated={isAuthenticated} />
      <Footer />
    </div>
  );
}

export default LandingPage;
