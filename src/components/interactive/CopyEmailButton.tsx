"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { profile } from "@/data/profile";

interface CopyEmailButtonProps {
  variant?: "primary" | "secondary";
  className?: string;
}

export function CopyEmailButton({
  variant = "secondary",
  className = "",
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`btn-sharp ${
        variant === "primary" ? "btn-sharp-primary" : "btn-sharp-secondary"
      } ${className}`}
    >
      {copied ? (
        <Check className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
      ) : (
        <Copy className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
      )}
      <span role="status" aria-live="polite">
        {copied ? "Email Copied" : "Copy Email"}
      </span>
    </button>
  );
}
