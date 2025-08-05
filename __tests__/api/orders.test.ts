import { GET, POST } from "@/app/api/orders/route"
import { NextRequest } from "next/server"
import jest from "jest"

// Mock UUID generation
jest.mock("uuid", () => ({
  v4: () => "test-uuid-123",
}))

describe("/api/orders", () => {
  describe("GET", () => {
    it("should return orders list", async () => {
      const response = await GET()
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(Array.isArray(data)).toBe(true)
      expect(data.length).toBeGreaterThan(0)
    })
  })

  describe("POST", () => {
    it("should create a new order", async () => {
      const formData = new FormData()
      formData.append("customerName", "Test Customer")
      formData.append("orderAmount", "100.00")
      formData.append("notes", "Test order")

      // Mock file
      const file = new File(["test"], "test.pdf", { type: "application/pdf" })
      formData.append("invoice", file)

      const request = new NextRequest("http://localhost:3000/api/orders", {
        method: "POST",
        body: formData,
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(201)
      expect(data.orderId).toBe("test-uuid-123")
      expect(data.customerName).toBe("Test Customer")
      expect(data.orderAmount).toBe(100.0)
    })

    it("should return 400 for missing fields", async () => {
      const formData = new FormData()
      formData.append("customerName", "Test Customer")
      // Missing orderAmount and invoice

      const request = new NextRequest("http://localhost:3000/api/orders", {
        method: "POST",
        body: formData,
      })

      const response = await POST(request)

      expect(response.status).toBe(400)
    })
  })
})
