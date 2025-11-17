'use client';

import { createContext, useContext, useState, useEffect } from "react";

interface User {
  id: string;
  email: string;
  name: string;
  verified: boolean;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  verifyOtp: (code: string) => Promise<void>;
  loginWithProvider: (provider: "google" | "github" | "microsoft") => Promise<void>;
  logout: () => void;
  isLoading: boolean;
  needsVerification: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [needsVerification, setNeedsVerification] = useState(false);

  useEffect(() => {
    // Check for existing session
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    // Mock login - replace with real API call
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    const mockUser = {
      id: "1",
      email,
      name: email.split("@")[0],
      verified: true,
    };
    setUser(mockUser);
    localStorage.setItem("user", JSON.stringify(mockUser));
    setIsLoading(false);
  };

  const register = async (email: string, password: string, name: string) => {
    // Mock registration - replace with real API call
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    const mockUser = {
      id: "1",
      email,
      name,
      verified: false,
    };
    setUser(mockUser);
    setNeedsVerification(true);
    setIsLoading(false);
  };

  const verifyOtp = async (code: string) => {
    // Mock OTP verification - replace with real API call
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    if (code === "123456" || code.length === 6) {
      if (user) {
        const verifiedUser = { ...user, verified: true };
        setUser(verifiedUser);
        localStorage.setItem("user", JSON.stringify(verifiedUser));
        setNeedsVerification(false);
      }
    } else {
      throw new Error("Invalid OTP code");
    }
    setIsLoading(false);
  };

  const loginWithProvider = async (provider: "google" | "github" | "microsoft") => {
    // Mock OAuth login - replace with real OAuth flow
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    const mockUser = {
      id: "1",
      email: `user@${provider}.com`,
      name: `${provider} User`,
      verified: true,
    };
    setUser(mockUser);
    localStorage.setItem("user", JSON.stringify(mockUser));
    setIsLoading(false);
  };

  const logout = () => {
    setUser(null);
    setNeedsVerification(false);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        verifyOtp,
        loginWithProvider,
        logout,
        isLoading,
        needsVerification,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
