"use client"

import { useCallback } from "react"

// Google Analytics event types
type EventCategory = 
  | "engagement"
  | "conversion"
  | "navigation"
  | "form"
  | "video"
  | "download"

interface AnalyticsEvent {
  action: string
  category: EventCategory
  label?: string
  value?: number
}

interface PageView {
  path: string
  title?: string
}

/**
 * Custom hook for Google Analytics tracking
 * Ready for Google Analytics 4 (GA4) integration
 */
export function useAnalytics() {
  /**
   * Track a page view
   */
  const trackPageView = useCallback(({ path, title }: PageView) => {
    if (typeof window !== "undefined" && "gtag" in window) {
      // @ts-expect-error gtag is added by GA script
      window.gtag("config", process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID, {
        page_path: path,
        page_title: title,
      })
    }
    
    // Development logging
    if (process.env.NODE_ENV === "development") {
      console.log("[Analytics] Page view:", { path, title })
    }
  }, [])

  /**
   * Track a custom event
   */
  const trackEvent = useCallback(({ action, category, label, value }: AnalyticsEvent) => {
    if (typeof window !== "undefined" && "gtag" in window) {
      // @ts-expect-error gtag is added by GA script
      window.gtag("event", action, {
        event_category: category,
        event_label: label,
        value: value,
      })
    }

    // Development logging
    if (process.env.NODE_ENV === "development") {
      console.log("[Analytics] Event:", { action, category, label, value })
    }
  }, [])

  /**
   * Track CTA button clicks
   */
  const trackCTAClick = useCallback((ctaName: string, location: string) => {
    trackEvent({
      action: "cta_click",
      category: "conversion",
      label: `${ctaName} - ${location}`,
    })
  }, [trackEvent])

  /**
   * Track form submissions
   */
  const trackFormSubmit = useCallback((formName: string) => {
    trackEvent({
      action: "form_submit",
      category: "form",
      label: formName,
    })
  }, [trackEvent])

  /**
   * Track demo requests
   */
  const trackDemoRequest = useCallback(() => {
    trackEvent({
      action: "demo_request",
      category: "conversion",
      label: "Demo Request Form",
    })
  }, [trackEvent])

  /**
   * Track scroll depth
   */
  const trackScrollDepth = useCallback((percentage: number) => {
    trackEvent({
      action: "scroll_depth",
      category: "engagement",
      label: `${percentage}%`,
      value: percentage,
    })
  }, [trackEvent])

  /**
   * Track feature interest
   */
  const trackFeatureInterest = useCallback((featureName: string) => {
    trackEvent({
      action: "feature_interest",
      category: "engagement",
      label: featureName,
    })
  }, [trackEvent])

  return {
    trackPageView,
    trackEvent,
    trackCTAClick,
    trackFormSubmit,
    trackDemoRequest,
    trackScrollDepth,
    trackFeatureInterest,
  }
}
