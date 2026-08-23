"use client";

import { useEffect, useState } from "react";

export function useDashboard() {
  const [data, setData] = useState<any>(null);

  const [loading, setLoading] = useState(true);

  async function loadDashboard() {
    try {
      setLoading(true);

      const response = await fetch("/api/dashboard");

      const result = await response.json();

      setData(result);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  return {
    data,
    loading,
    reload: loadDashboard,
  };
}