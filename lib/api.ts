// ---------------------------------------------------------
// File: mobile/lib/api.ts
// Description: API client with access + refresh token handling
// ---------------------------------------------------------

import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";

const BASE_URL = "http://localhost:3000";

async function getTokens() {
  const accessToken = await AsyncStorage.getItem("authToken");
  const refreshToken = await AsyncStorage.getItem("refreshToken");
  return { accessToken, refreshToken };
}

async function saveTokens(accessToken: string, refreshToken?: string) {
  await AsyncStorage.setItem("authToken", accessToken);
  if (refreshToken) {
    await AsyncStorage.setItem("refreshToken", refreshToken);
  }
}

async function refreshAccessToken(refreshToken: string) {
  const res = await fetch(`${BASE_URL}/api/auth/refresh`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refreshToken })
  });

  if (!res.ok) return null;

  return res.json(); // { accessToken, refreshToken? }
}

async function request(method: string, path: string, body?: any) {
  let { accessToken, refreshToken } = await getTokens();

  const headers: any = { "Content-Type": "application/json" };
  if (accessToken) headers.Authorization = `Bearer ${accessToken}`;

  const options: any = { method, headers };
  if (body) options.body = JSON.stringify(body);

  let res = await fetch(`${BASE_URL}${path}`, options);

  // If access token expired → try refresh
  if (res.status === 401 && refreshToken) {
    const newTokens = await refreshAccessToken(refreshToken);

    if (!newTokens) {
      router.replace("/auth/login");
      throw new Error("Session expired");
    }

    await saveTokens(newTokens.accessToken, newTokens.refreshToken);

    // Retry original request with new token
    headers.Authorization = `Bearer ${newTokens.accessToken}`;
    res = await fetch(`${BASE_URL}${path}`, options);
  }

  if (res.status === 401) {
    router.replace("/auth/login");
    throw new Error("Unauthorized");
  }

  if (!res.ok) {
    const err = await res.text();
    throw new Error(err || `Request failed: ${method} ${path}`);
  }

  return res.json();
}

export const api = {
  get: (path: string) => request("GET", path),
  post: (path: string, body?: any) => request("POST", path, body),
  put: (path: string, body?: any) => request("PUT", path, body),
  delete: (path: string) => request("DELETE", path)
};
