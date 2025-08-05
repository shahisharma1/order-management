"use client"

import "@testing-library/jest-dom"
import jest from "jest"

// Mock Next.js router
jest.mock("next/navigation", () => ({
  useRouter() {
    return {
      push: jest.fn(),
      replace: jest.fn(),
      prefetch: jest.fn(),
      back: jest.fn(),
      forward: jest.fn(),
      refresh: jest.fn(),
    }
  },
  usePathname() {
    return "/"
  },
  useSearchParams() {
    return new URLSearchParams()
  },
}))

// Mock fetch globally
global.fetch = jest.fn()

// Mock file upload
Object.defineProperty(window, "File", {
  value: class File {
    constructor(fileBits, fileName, options) {
      this.name = fileName
      this.size = fileBits.length
      this.type = options?.type || ""
    }
  },
})

// Mock toast notifications
jest.mock("@/hooks/use-toast", () => ({
  toast: jest.fn(),
}))
