"use client";

import Image from "next/image";
import { useState } from "react";

const EMAIL = "harshith_krovi@pg26.mesaschool.co";
const PHONE = "+91 73860 35444";
const LINKEDIN_URL = "https://www.linkedin.com/in/harshith-krovi-2057b1219/";

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <rect x="3" y="3" width="18" height="18" rx="1.5" />
      <line x1="7.5" y1="10.5" x2="7.5" y2="17" />
      <circle cx="7.5" cy="7" r="0.9" fill="currentColor" stroke="none" />
      <path d="M11.5 17v-4.2c0-1.5 1-2.3 2.2-2.3 1.2 0 2 .8 2 2.3V17" />
      <line x1="11.5" y1="10.5" x2="11.5" y2="17" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <rect x="3" y="5" width="18" height="14" rx="1.5" />
      <path d="M3.5 6.5 12 13l8.5-6.5" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <path d="M6.5 3.5h3l1.4 4.4-2.1 1.7a12.5 12.5 0 0 0 5.6 5.6l1.7-2.1 4.4 1.4v3c0 1-.9 1.8-1.9 1.6-3.9-.6-7.6-2.5-10.4-5.3S3.5 8 2.9 4.1c-.2-1 .6-1.9 1.6-1.9z" />
    </svg>
  );
}

export default function ProfileLinks() {
  const [copiedKey, setCopiedKey] = useState<"email" | "phone" | null>(null);

  const copy = async (key: "email" | "phone", value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((k) => (k === key ? null : k)), 1600);
    } catch {
      // clipboard permission denied — nothing to recover from, just skip feedback
    }
  };

  return (
    <div className="profile-links">
      <div className="profile-crest-row">
        <div className="profile-crest profile-crest-bits" title="BITS Pilani">
          <Image src="/logos/bits-pilani-crest.png" alt="BITS Pilani" width={133} height={134} />
        </div>
        <div className="profile-crest" title="Mesa School of Business">
          <Image src="/logos/mesa-sob.png" alt="Mesa School of Business" width={56} height={56} />
        </div>
      </div>
      <div className="profile-icon-row">
        <a
          href={LINKEDIN_URL}
          target="_blank"
          rel="noopener"
          className="profile-icon-btn"
          title="Open LinkedIn profile"
          aria-label="Open LinkedIn profile"
        >
          <LinkedInIcon />
          <span className="profile-icon-tip">LinkedIn</span>
        </a>
        <button
          type="button"
          className="profile-icon-btn"
          title="Copy email to clipboard"
          aria-label="Copy email to clipboard"
          onClick={() => copy("email", EMAIL)}
        >
          <MailIcon />
          <span className="profile-icon-tip">{copiedKey === "email" ? "Copied!" : "Gmail"}</span>
        </button>
        <button
          type="button"
          className="profile-icon-btn"
          title="Copy mobile number to clipboard"
          aria-label="Copy mobile number to clipboard"
          onClick={() => copy("phone", PHONE)}
        >
          <PhoneIcon />
          <span className="profile-icon-tip">{copiedKey === "phone" ? "Copied!" : "Mobile"}</span>
        </button>
      </div>
    </div>
  );
}
