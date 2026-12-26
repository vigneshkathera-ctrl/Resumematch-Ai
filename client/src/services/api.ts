const base = (import.meta.env.VITE_API_BASE_URL || "/api").replace(/\/$/, "");
export type ApiError = Error & {
  status?: number;
  code?: string;
  responseData?: { message?: string; isScannedPdf?: boolean };
};
function onUnauthorized(status: number) {
  if (status === 401 && localStorage.getItem("resumematch_token")) {
    localStorage.removeItem("resumematch_token");
    localStorage.removeItem("resumematch_user");
    window.dispatchEvent(new Event("auth:unauthorized"));
  }
}
export function api<T>(
  path: string,
  method = "GET",
  body?: object,
  onUploadProgress?: (percent: number) => void,
): Promise<T> {
  return new Promise((resolve, reject) => {
    const req = new XMLHttpRequest();
    req.open(method, `${base}${path}`);
    req.timeout = 120000;
    req.responseType = "json";
    const token = localStorage.getItem("resumematch_token");
    if (token) req.setRequestHeader("Authorization", `Bearer ${token}`);
    if (body && !(body instanceof FormData))
      req.setRequestHeader("Content-Type", "application/json");
    if (onUploadProgress)
      req.upload.onprogress = (event) => {
        if (event.lengthComputable)
          onUploadProgress(Math.round((event.loaded / event.total) * 100));
      };
    req.onload = () => {
      if (req.status >= 200 && req.status < 300 && req.response) {
        resolve(req.response as T);
        return;
      }
      onUnauthorized(req.status);
      reject(
        Object.assign(
          new Error(
            req.response?.message ||
              "The server could not complete the request.",
          ),
          { status: req.status, responseData: req.response },
        ),
      );
    };
    req.onerror = () =>
      reject(
        Object.assign(
          new Error(
            "Unable to reach the server. Check your connection and try again.",
          ),
          { code: "ERR_NETWORK" },
        ),
      );
    req.ontimeout = () =>
      reject(
        Object.assign(new Error("The request timed out. Please try again."), {
          code: "ECONNABORTED",
        }),
      );
    req.send(
      body instanceof FormData ? body : body ? JSON.stringify(body) : null,
    );
  });
}
