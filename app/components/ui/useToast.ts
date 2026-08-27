// ---------------------------------------------------------
// File: mobile/app/components/ui/useToast.ts
// Description: Global toast hook
// ---------------------------------------------------------

import { useState } from "react";
import Toast from "./Toast";

export function useToast() {
  const [toast, setToast] = useState(null);

  function showSuccess(message: string) {
    setToast({ message, type: "success" });
  }

  function showError(message: string) {
    setToast({ message, type: "error" });
  }

  function ToastContainer() {
    if (!toast) return null;

    return (
      <Toast
        message={toast.message}
        type={toast.type}
        onHide={() => setToast(null)}
      />
    );
  }

  return { showSuccess, showError, ToastContainer };
}
