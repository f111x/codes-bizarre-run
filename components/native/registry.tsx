import type { ComponentType } from "react";

import type { Route, SiteConfig } from "../../lib/site-config";

import type { PageContent } from "../../lib/content";

import HomePage from "./HomePage";
import AccessibilityPage from "./AccessibilityPage";
import ContactPage from "./ContactPage";
import CookiesPage from "./CookiesPage";
import PrivacyPage from "./PrivacyPage";
import MethodologyPage from "./MethodologyPage";
import ExpiredCodesPage from "./ExpiredCodesPage";
import RedeemCodesPage from "./RedeemCodesPage";
import RewardsPage from "./RewardsPage";
import TermsPage from "./TermsPage";
import UpdatesPage from "./UpdatesPage";

// AUTO-COMPOSED by the per-route native authoring pass — entries are
// merged per route from each accepted patch; hand edits are overwritten.
// An unregistered route renders the deterministic composition.

export type NativeRouteProps = {
  route: Route;
  content: PageContent;
  config: SiteConfig;
};

export const nativeRoutes: Record<string, ComponentType<NativeRouteProps>> = {
  "/": HomePage,
  "/accessibility/": AccessibilityPage,
  "/contact/": ContactPage,
  "/cookies/": CookiesPage,
  "/methodology/": MethodologyPage,
  "/privacy/": PrivacyPage,
  "/expired-codes/": ExpiredCodesPage,
  "/redeem-codes/": RedeemCodesPage,
  "/rewards/": RewardsPage,
  "/terms/": TermsPage,
  "/updates/": UpdatesPage,
};

