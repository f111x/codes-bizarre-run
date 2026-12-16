"use client";

// The owner's analytics tags, read at runtime from lib/site-config.json's
// `analyticsTags` key — never hardcoded here and never stamped into <head> by
// the build.
//
// The component renders nothing. In one effect it appends each configured
// vendor to document.head with document.createElement, after writing that
// vendor's bootstrap as ordinary code below. A preview build appends nothing,
// so QA's traffic never reaches the owner's numbers.

import { useEffect } from "react";
import { siteConfig } from "@/lib/site-config";

type PlausibleTag = { src?: string; domain?: string } | null;

type AnalyticsTagConfig = {
  ga4?: string;
  clarity?: string;
  gtm?: string;
  cloudflare?: string;
  plausible?: PlausibleTag;
};

type Clarity = ((...args: unknown[]) => void) & { q?: unknown[] };

type BrowserWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  clarity?: Clarity;
};

function appendScript(
  src: string,
  { asyncTag = true, attrs }: { asyncTag?: boolean; attrs?: Record<string, string> } = {},
) {
  const script = document.createElement("script");
  script.src = src;
  script.async = asyncTag;
  for (const [name, value] of Object.entries(attrs ?? {})) script.setAttribute(name, value);
  document.head.appendChild(script);
}

function loadGa4(measurementId: string, win: BrowserWindow) {
  win.dataLayer = win.dataLayer || [];
  win.gtag = function gtag(...args: unknown[]) {
    (win.dataLayer = win.dataLayer || []).push(args);
  };
  win.gtag("js", new Date());
  win.gtag("config", measurementId);
  appendScript(`https://www.googletagmanager.com/gtag/js?id=${measurementId}`);
}

function loadClarity(tagId: string, win: BrowserWindow) {
  if (typeof win.clarity !== "function") {
    const queue: unknown[] = [];
    const clarity = function clarity(...args: unknown[]) {
      queue.push(args);
    } as Clarity;
    clarity.q = queue;
    win.clarity = clarity;
  }
  appendScript(`https://www.clarity.ms/tag/${tagId}`);
}

function loadGtm(containerId: string, win: BrowserWindow) {
  win.dataLayer = win.dataLayer || [];
  win.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  appendScript(`https://www.googletagmanager.com/gtm.js?id=${containerId}`);
}

function loadCloudflareBeacon(beaconToken: string) {
  appendScript("https://static.cloudflareinsights.com/beacon.min.js", {
    attrs: { "data-cf-beacon": JSON.stringify({ token: beaconToken }) },
  });
}

function loadPlausible(plausible: NonNullable<PlausibleTag>) {
  if (typeof plausible.src !== "string" || !plausible.src) return;
  appendScript(plausible.src, { attrs: { "data-domain": plausible.domain ?? "" } });
}

export default function AnalyticsTags() {
  useEffect(() => {
    // NEXT_PUBLIC_BUILD_ENV is the build tag the deploy step sets, inlined here
    // at build time: only a production build reports.
    if (process.env.NEXT_PUBLIC_BUILD_ENV !== "production") return;
    const tags = (siteConfig as { analyticsTags?: AnalyticsTagConfig }).analyticsTags;
    if (!tags) return;
    const win = window as BrowserWindow;
    if (typeof tags.ga4 === "string" && tags.ga4) loadGa4(tags.ga4, win);
    if (typeof tags.clarity === "string" && tags.clarity) loadClarity(tags.clarity, win);
    if (typeof tags.gtm === "string" && tags.gtm) loadGtm(tags.gtm, win);
    if (typeof tags.cloudflare === "string" && tags.cloudflare) loadCloudflareBeacon(tags.cloudflare);
    if (tags.plausible) loadPlausible(tags.plausible);
  }, []);

  return null;
}
