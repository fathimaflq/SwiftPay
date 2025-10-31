export function getSavedTheme() {
  const stored = localStorage.getItem('theme')
  if (stored === 'dark' || stored === 'light') return stored
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
  return prefersDark ? 'dark' : 'light'
}

export function applyTheme(theme) {
  const root = document.documentElement
  const body = document.body
  if (theme === 'dark') {
    root.classList.add('dark')
    body.dataset.theme = 'dark'
  } else {
    root.classList.remove('dark')
    body.dataset.theme = 'light'
  }
  localStorage.setItem('theme', theme)
}


