import { render, screen, waitFor } from "@testing-library/react"
import Dashboard from "@/app/page"
import { jest } from "@jest/globals"

// Mock the fetch function
const mockFetch = jest.fn()
global.fetch = mockFetch

const mockOrders = [
  {
    orderId: "123",
    customerName: "John Doe",
    orderAmount: 299.99,
    orderDate: "2024-01-01T00:00:00Z",
    invoiceFileUrl: "https://example.com/invoice.pdf",
    status: "completed",
  },
]

describe("Dashboard", () => {
  beforeEach(() => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: async () => mockOrders,
    })
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  it("renders dashboard title", async () => {
    render(<Dashboard />)

    await waitFor(() => {
      expect(screen.getByText("Order Management Dashboard")).toBeInTheDocument()
    })
  })

  it("displays orders in table", async () => {
    render(<Dashboard />)

    await waitFor(() => {
      expect(screen.getByText("John Doe")).toBeInTheDocument()
      expect(screen.getByText("$299.99")).toBeInTheDocument()
    })
  })

  it("shows loading state initially", () => {
    render(<Dashboard />)

    expect(screen.getByRole("generic")).toHaveClass("animate-spin")
  })

  it("displays create order button", async () => {
    render(<Dashboard />)

    await waitFor(() => {
      expect(screen.getByText("Create Order")).toBeInTheDocument()
    })
  })
})
