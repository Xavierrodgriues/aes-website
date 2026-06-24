import React, { createContext, useContext, useState, useCallback } from "react";
import { supabase } from "../lib/supabaseClient.js";

const TOKEN_KEY = "aes_admin_token";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => window.localStorage.getItem(TOKEN_KEY) || null);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  // Credentials are checked by the `admin-login` Supabase Edge Function,
  // not in the browser, so they can't be read out of this bundle's code.
  const login = useCallback(async (username, password) => {
    setPending(true);
    setError("");
    try {
      const { data, error: fnError } = await supabase.functions.invoke("admin-login", {
        body: { username, password }
      });

      if (fnError || !data?.token) {
        setError(data?.error || "Incorrect username or password.");
        setPending(false);
        return false;
      }

      window.localStorage.setItem(TOKEN_KEY, data.token);
      setToken(data.token);
      setPending(false);
      return true;
    } catch (err) {
      console.error("Login request failed", err);
      setError("Couldn't reach the login service. Check your connection and try again.");
      setPending(false);
      return false;
    }
  }, []);

  const logout = useCallback(() => {
    window.localStorage.removeItem(TOKEN_KEY);
    setToken(null);
  }, []);

  const value = { isAdmin: !!token, token, login, logout, error, pending };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside an AuthProvider");
  return ctx;
}

