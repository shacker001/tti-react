/**
 * useFetch — generic data-fetching hook
 * useCourses / useNews / useGallery — TTI-specific convenience hooks
 *
 * Usage:
 *   const { data, loading, error } = useCourses();
 */

import { useState, useEffect } from "react";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8000";

// ── Generic hook ──────────────────────────────────────────────
export function useFetch(endpoint) {
  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  useEffect(() => {
    let cancelled = false;

    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await fetch(`${API_BASE}${endpoint}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        if (!cancelled) setData(json);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchData();
    return () => { cancelled = true; };
  }, [endpoint]);

  return { data, loading, error };
}

// ── TTI convenience hooks ─────────────────────────────────────
export function useCourses() {
  return useFetch("/api/courses/");
}

export function useNews() {
  return useFetch("/api/news/");
}

export function useFeaturedNews() {
  return useFetch("/api/news/?featured=true");
}

export function useGallery() {
  return useFetch("/api/gallery/");
}

// ── Submit enquiry form ───────────────────────────────────────
export async function submitEnquiry(formData) {
  const res = await fetch(`${API_BASE}/api/enquiries/`, {
    method:  "POST",
    headers: { "Content-Type": "application/json" },
    body:    JSON.stringify(formData),
  });

  const json = await res.json();

  if (!res.ok) {
    // Flatten DRF validation errors into a readable string
    const messages = Object.entries(json.errors || {})
      .map(([field, errs]) => `${field}: ${errs.join(", ")}`)
      .join(" | ");
    throw new Error(messages || "Submission failed. Please try again.");
  }

  return json;
}
