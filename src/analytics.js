export function startAnalytics() {
  const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim()

  if (
    !import.meta.env.PROD ||
    window.location.hostname !== 'shuwenkan.github.io' ||
    !/^G-[A-Z0-9]+$/.test(measurementId ?? '')
  ) {
    return
  }

  window.dataLayer ??= []
  window.gtag = function () {
    window.dataLayer.push(arguments)
  }

  window.gtag('js', new Date())
  window.gtag('config', measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  })

  const tag = document.createElement('script')
  tag.async = true
  tag.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`
  document.head.append(tag)
}
