// import axios from "axios";
// import { Cookies } from "react-cookie";

// const adminUrl = "http://localhost:8000/";
// export const baseURL = adminUrl;
// export const cookie = new Cookies();
// const axiosInstance = axios.create({
//   baseURL,
//   withCredentials: true
// });

// axiosInstance.interceptors.request.use(
//   function(config: any) {
//     const token = cookie.get("accessToken");
//     // console.log(token, "token"); // Debugging log
//     if (token) {
//       config.headers = config.headers || {};
//       config.headers["x-access-token"] = token;
//     }
//     //     if (token) {
//     //   config.headers.Authorization = `Bearer ${token}`;
//     // }
//     return config;
//   },
//   function(error) {
//     return Promise.reject(error);
//   }
// );
// // export const profile_pic = (media: File) => {
// //   return `http://89.116.32.22:7702/blog/api/${media}`;
// // };
// export default axiosInstance;






import axios from "axios";
import { Cookies } from "react-cookie";

const adminUrl = "http://localhost:8000/";
export const baseURL = adminUrl;
export const cookie = new Cookies();

const axiosInstance = axios.create({
  baseURL,
  withCredentials: true,
});

// ⬇ Add Access Token before request
axiosInstance.interceptors.request.use(
  function (config) {
    const token = cookie.get("accessToken");
    if (token) {
      config.headers["x-access-token"] = token;
    }
    return config;
  },
  function (error) {
    return Promise.reject(error);
  }
);

// ⬇ Refresh Token Logic
let isRefreshing = false;
let failedQueue: any[] = [];

const processQueue = (error: any, token: string | null) => {
  failedQueue.forEach(prom => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });

  failedQueue = [];
};

// ⬇ Response Interceptor for expired token
axiosInstance.interceptors.response.use(
  response => response,

  async error => {
    const originalRequest = error.config;

    // ⛔ If access token expired → 401 and not retried
    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        // Queue API calls during refresh
        return new Promise(function (resolve, reject) {
          failedQueue.push({ resolve, reject });
        })
          .then(token => {
            originalRequest.headers["x-access-token"] = token;
            return axiosInstance(originalRequest);
          })
          .catch(err => Promise.reject(err));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        // ⬇ Call refresh token API
        const res = await axios.get(`${baseURL}api/auth/refresh-token`, {
          withCredentials: true,
        });

        const newAccessToken = res.data.accessToken;

        // ⬇ Save new access token
        cookie.set("accessToken", newAccessToken, {
          path: "/",
          secure: false,
        });
        localStorage.setItem("accessToken", newAccessToken);

        axiosInstance.defaults.headers["x-access-token"] = newAccessToken;

        processQueue(null, newAccessToken);
        isRefreshing = false;

        // ⬇ Retry the original failed request
        originalRequest.headers["x-access-token"] = newAccessToken;
        return axiosInstance(originalRequest);

      } catch (err) {
        processQueue(err, null);
        isRefreshing = false;
        return Promise.reject(err);
      }
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
