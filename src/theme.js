import { useSyncExternalStore } from 'react'

const STORAGE_KEY = 'theme'
const listeners = new Set()

function readStored() {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}

let theme = readStored() ?? 'light'
document.documentElement.dataset.theme = theme

let fadeTimer = 0

function update(next) {
  theme = next
  const root = document.documentElement
  root.classList.add('theme-fade')
  clearTimeout(fadeTimer)
  fadeTimer = setTimeout(() => root.classList.remove('theme-fade'), 450)
  root.dataset.theme = next
  listeners.forEach((listener) => listener())
}

export function setTheme(next) {
  try {
    localStorage.setItem(STORAGE_KEY, next)
  } catch {
  }
  update(next)
}

export function getStoredTheme() {
  return readStored()
}

// Removes the saved choice so the site falls back to the default light theme
export function clearStoredTheme() {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
  }
  update('light')
}

function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function useTheme() {
  const current = useSyncExternalStore(subscribe, () => theme, () => theme)
  return {
    theme: current,
    setTheme,
    toggleTheme: () => setTheme(current === 'dark' ? 'light' : 'dark'),
  }
}
