import axios from 'axios';

let showPrivacyModal = () => {};
export const setShowPrivacyModal = (fn) => {
  if (typeof fn === 'function') showPrivacyModal = fn;
};

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_APP_BASE_API,
  timeout: 30000
});

const readAuthFromStorage = () => {
  const token = localStorage.getItem('token') || null;
  let user = null;
  try {
    const raw = localStorage.getItem('user');
    user = raw ? JSON.parse(raw) : null;
  } catch (e) {
    console.error('readAuthFromStorage parse error', e);
    user = null;
  }
  return { token, user };
};

axiosInstance.interceptors.request.use(
  (config) => {
    const { token, user } = readAuthFromStorage();

    // attach auth if present
    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }

    const url = (config?.url || '').toLowerCase();
    const method = (config?.method || '').toLowerCase();
    const isPrivacyPatch = method === 'patch' && url.includes('auth/terms-condition');

    // If user exists and hasn't approved — show modal and block non-privacy requests
    if (user && (user.isTermsAndConditionsApproved === false || user.isTermsAndConditionsApproved === 'false') && !isPrivacyPatch) {
      try {
        showPrivacyModal();
      } catch (e) {
        // noop
      }
      if (!config.signal) {
        // only if not already set by caller
        const controller = new AbortController();
        config.signal = controller.signal;
        controller.abort();
      }

      // Reject with a clear axios Cancel-like error so upstream catch can detect it
      const error = new axios.Cancel('Privacy policy not accepted');
      return Promise.reject(error);
    }

    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (res) => res,
  (err) => {
    // Optionally handle auth expiration or canceled requests
    // Example: detect axios cancel
    if (axios.isCancel && axios.isCancel(err)) {
      // canceled by our privacy modal logic
      return Promise.reject(err);
    }
    return Promise.reject(err);
  }
);

export default axiosInstance;

