import { useEffect, useState } from "react";

// const BASE_URL = "http://64.227.128.68:8000";
  const BASE_URL = import.meta.env.VITE_API_BASE_URL;
const token = sessionStorage.getItem("access_token");
const headers = {
  Authorization: `Bearer ${token}`,
};

// 🔹 1. Provider Success Rate + Enrichment Time done
export const useProviderSuccessRate = () => {
  const [providerSuccessRate, setProviderSuccessRate] = useState(null);
  const [providerEnrichmentTime, setProviderEnrichmentTime] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchSuccessRate = async () => {
    try {
      const res = await fetch(`${BASE_URL}/analytics/provider-success-rate/`, { headers });
      const data = await res.json();
      setProviderSuccessRate(data);
    } catch (e) {
      console.error("Error fetching provider success rate:", e);
      setProviderSuccessRate([]);
    }
  };

  const fetchEnrichmentTime = async () => {
    try {
      const res = await fetch(`${BASE_URL}/analytics/provider-enrichment-time/`, { headers });
      const data = await res.json();
      setProviderEnrichmentTime(data);
    } catch (e) {
      console.error("Error fetching provider enrichment time:", e);
      setProviderEnrichmentTime([]);
    }
  };

  useEffect(() => {
    Promise.all([fetchSuccessRate(), fetchEnrichmentTime()]).finally(() => setLoading(false));
  }, []);

  return { providerSuccessRate, providerEnrichmentTime, loading };
};

// 🔹 2. User & Subscription Metrics done
export const useUserSubscriptionMetrics = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserMetrics = async () => {
      try {
        const res = await fetch(`${BASE_URL}/api/user-subscription-metrics/`, { headers });
        const json = await res.json();
        console.log("User Metrics:", json);
        setData(json);
      } catch (e) {
        console.error("Error fetching user metrics:", e);
        setData(null);
      } finally {
        setLoading(false);
      }
    };
    fetchUserMetrics();
  }, []);

  return { userSubscriptionMetrics: data, loading };
};

// 🔹 3. Financial Metrics // done
export const useFinancialMetrics = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFinancial = async () => {
      try {
        const res = await fetch(`${BASE_URL}/api/financial-metrics/`, { headers });
        const json = await res.json();
        console.log("Financial Metrics:", json);
        setData(json);
      } catch (e) {
        console.error("Error fetching financial metrics:", e);
        setData(null);
      } finally {
        setLoading(false);
      }
    };
    fetchFinancial();
  }, []);

  return { financialMetrics: data, loading };
};

// 🔹 4. API Performance / Third-party Integrations done
export const useApiPerformance = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApiPerformance = async () => {
      try {
        const res = await fetch(`${BASE_URL}/analytics/third-party/`, { headers });
        const json = await res.json();
        console.log("API Performance:", json);
        setData(json);
      } catch (e) {
        console.error("Error fetching API performance:", e);
        setData(null);
      } finally {
        setLoading(false);
      }
    };
    fetchApiPerformance();
  }, []);

  return { apiPerformance: data, loading };
};

// 🔹 5. Summary / Data Source Overview // done
export const useAnalyticsSummary = () => {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const res = await fetch(`${BASE_URL}/analytics/summary/`, { headers });
        const json = await res.json();
        setSummary(json);
      } catch (e) {
        console.error("Error fetching summary:", e);
        setSummary(null);
      } finally {
        setLoading(false);
      }
    };
    fetchSummary();
  }, []);

  return { analyticsSummary: summary, loading };
};

// 🔹 6. Data Verification Metrics // done
export const useDataVerificationMetrics = () => { // done
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVerification = async () => {
      try {
        const res = await fetch(`${BASE_URL}/api/data-verification-metrics/`, { headers });
        const json = await res.json();
        console.log("Data Verification Metrics:", json);
        setData(json);
      } catch (e) {
        console.error("Error fetching data verification metrics:", e);
        setData(null);
      } finally {
        setLoading(false);
      }
    };
    fetchVerification();
  }, []);

  return { dataVerificationMetrics: data, loading };
};

// 7. Enrichment Metrics // done
export const useEnrichmentMetrics = () => {
  const [data, setData] = useState(null);
  const [enrichmentloading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEnrichment = async () => {
      try {
        const res = await fetch(`${BASE_URL}/api/analytics/`, { headers });
        const json = await res.json();
        console.log("Enrichment Metrics:", json);
        setData(json);
      } catch (e) {
        console.error("Error fetching enrichment metrics:", e);
        setData(null);
      } finally {
        setLoading(false);
      }
    };
    fetchEnrichment();
  }, []);

  return { enrichmentMetrics: data, enrichmentloading };
};
