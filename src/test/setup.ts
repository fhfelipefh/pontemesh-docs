import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, beforeAll } from 'vitest'

function ensureLocalStorage(): void {
  if (typeof window === 'undefined') return
  const current = window.localStorage
  if (current && typeof current.getItem === 'function' && typeof current.clear === 'function') {
    return
  }

  // Node 26+ experimental Web Storage without --localstorage-file can leave localStorage undefined.
  const store = new Map<string, string>()
  const memoryStorage: Storage = {
    get length() {
      return store.size
    },
    clear: () => store.clear(),
    getItem: (key: string) => store.get(String(key)) ?? null,
    key: (index: number) => Array.from(store.keys())[index] ?? null,
    removeItem: (key: string) => {
      store.delete(String(key))
    },
    setItem: (key: string, value: string) => {
      store.set(String(key), String(value))
    },
  }

  Object.defineProperty(window, 'localStorage', {
    value: memoryStorage,
    configurable: true,
    writable: true,
  })
}

beforeAll(() => {
  ensureLocalStorage()
})

afterEach(() => {
  cleanup()
  if (typeof window !== 'undefined' && typeof window.localStorage?.clear === 'function') {
    window.localStorage.clear()
  }
  document.documentElement.lang = 'en'
})
