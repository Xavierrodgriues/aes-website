import React, { createContext, useContext, useEffect, useRef, useState, useCallback } from "react";
import defaultContent from "../data/defaultContent.js";
import { setIn, removeAt, addItem, moveItem } from "../utils/updateHelpers.js";
import { supabase, CONTENT_TABLE, CONTENT_ROW_ID } from "../lib/supabaseClient.js";
import { useAuth } from "./AuthContext.jsx";

const SAVE_DEBOUNCE_MS = 700;

const ContentContext = createContext(null);

export function ContentProvider({ children }) {
  const { token } = useAuth();

  const [content, setContent] = useState(null);
  // "loading" | "ready" | "offline" (couldn't reach Supabase, using local defaults)
  const [loadStatus, setLoadStatus] = useState("loading");
  // "idle" | "saving" | "saved" | "error"
  const [saveStatus, setSaveStatus] = useState("idle");
  const [saveError, setSaveError] = useState("");
  const [lastSavedAt, setLastSavedAt] = useState(null);

  const contentRef = useRef(null);
  const saveTimerRef = useRef(null);

  useEffect(() => {
    contentRef.current = content;
  }, [content]);

  // Initial load: read the single content row directly from Supabase.
  // Row Level Security allows anyone to SELECT this row, so every visitor
  // — not just the admin — gets the current, live content.
  useEffect(() => {
    let cancelled = false;

    supabase
      .from(CONTENT_TABLE)
      .select("data")
      .eq("id", CONTENT_ROW_ID)
      .single()
      .then(({ data, error }) => {
        if (cancelled) return;
        if (error || !data?.data) {
          throw error || new Error("No content row found.");
        }
        const merged = { ...defaultContent, ...data.data };
        setContent(merged);
        contentRef.current = merged;
        setLoadStatus("ready");
      })
      .catch((err) => {
        if (cancelled) return;
        console.error("Could not load content from Supabase, using local defaults.", err);
        setContent(defaultContent);
        contentRef.current = defaultContent;
        setLoadStatus("offline");
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // Writes always go through the save-content Edge Function, which checks
  // the admin token and then uses the service-role key server-side. The
  // browser never holds any credential capable of writing on its own.
  const pushToServer = useCallback(
    (explicitContent) => {
      const payload = explicitContent ?? contentRef.current;
      if (!payload) return Promise.resolve(false);

      if (!token) {
        setSaveStatus("error");
        setSaveError("You're not signed in as admin, so this can't be saved.");
        return Promise.resolve(false);
      }

      setSaveStatus("saving");
      return supabase.functions
        .invoke("save-content", { body: { token, content: payload } })
        .then(({ data, error }) => {
          if (error || !data?.ok) {
            throw error || new Error(data?.error || "Save failed.");
          }
          setSaveStatus("saved");
          setSaveError("");
          setLastSavedAt(new Date());
          return true;
        })
        .catch((err) => {
          console.error("Could not save content to Supabase.", err);
          setSaveStatus("error");
          setSaveError(
            "Couldn't reach the save service. Your edits are kept in this tab only until it's back."
          );
          return false;
        });
    },
    [token]
  );

  const scheduleSave = useCallback(() => {
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => {
      pushToServer();
    }, SAVE_DEBOUNCE_MS);
  }, [pushToServer]);

  const updateField = useCallback(
    (path, value) => {
      setContent((prev) => setIn(prev, path, value));
      scheduleSave();
    },
    [scheduleSave]
  );

  const addToList = useCallback(
    (path, item) => {
      setContent((prev) => addItem(prev, path, item));
      scheduleSave();
    },
    [scheduleSave]
  );

  const removeFromList = useCallback(
    (path, index) => {
      setContent((prev) => removeAt(prev, path, index));
      scheduleSave();
    },
    [scheduleSave]
  );

  const moveInList = useCallback(
    (path, fromIndex, toIndex) => {
      setContent((prev) => moveItem(prev, path, fromIndex, toIndex));
      scheduleSave();
    },
    [scheduleSave]
  );

  // Bypasses the debounce for an explicit, immediate save (the "Save now"
  // button, and the import/reset actions below).
  const saveNow = useCallback(() => {
    if (saveTimerRef.current) {
      clearTimeout(saveTimerRef.current);
      saveTimerRef.current = null;
    }
    return pushToServer();
  }, [pushToServer]);

  const resetAll = useCallback(() => {
    setContent(defaultContent);
    contentRef.current = defaultContent;
    return pushToServer(defaultContent);
  }, [pushToServer]);

  const exportJson = useCallback(() => {
    return JSON.stringify(contentRef.current, null, 2);
  }, []);

  const importJson = useCallback(
    (jsonString) => {
      const parsed = JSON.parse(jsonString);
      const merged = { ...defaultContent, ...parsed };
      setContent(merged);
      contentRef.current = merged;
      return pushToServer(merged);
    },
    [pushToServer]
  );

  const value = {
    content,
    loadStatus,
    saveStatus,
    saveError,
    lastSavedAt,
    updateField,
    addToList,
    removeFromList,
    moveInList,
    resetAll,
    saveNow,
    exportJson,
    importJson
  };

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

export function useContent() {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error("useContent must be used inside a ContentProvider");
  return ctx;
}


