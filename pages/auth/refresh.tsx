// pages/auth/refresh.tsx
"use client";

import { useEffect } from "react";
import axios from "axios";
import { useRouter, useSearchParams } from "next/navigation";
import { baseURL } from "@/api/axios/axios";

export default function RefreshPage() {
  const router = useRouter();
  const params = useSearchParams();
  const redirectPath = params.get("redirect") || "/";

  useEffect(() => {
    const refresh = async () => {
      try {
        const res = await axios.get(`${baseURL}api/auth/refresh-token`, {
          withCredentials: true,
        });

        // server already set cookie; backend also returns accessToken
        // We don't set cookie client-side. Wait for cookie to be available.
        await new Promise((r) => setTimeout(r, 200));

        router.push(redirectPath);
      } catch (err) {
        router.push("/auth/login");
      }
    };

    refresh();
  }, [router, redirectPath]);

  return <p>Refreshing session...</p>;
}
