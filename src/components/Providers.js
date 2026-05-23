"use client";

import { Toaster } from "react-hot-toast";
import { AuthProvider } from "@/context/AuthContext";

export default function Providers({ children }) {
  return (
    <AuthProvider>
      {children}
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "rgb(30 41 59)",
            color: "rgb(226 232 240)",
            border: "1px solid rgb(51 65 85)",
          },
        }}
      />
    </AuthProvider>
  );
}
