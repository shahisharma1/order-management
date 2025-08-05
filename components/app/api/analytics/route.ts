import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const range = searchParams.get("range") || "30d"

    // Simulate analytics calculation
    await new Promise((resolve) => setTimeout(resolve, 800))

    const analyticsData = {
      totalOrders: 156,
      totalRevenue: 23456.78,
      avgOrderValue: 150.36,
      completionRate: 87.2,
      monthlyData: [
        { month: "Jan", orders: 45, revenue: 6750.0 },
        { month: "Feb", orders: 52, revenue: 7800.0 },
        { month: "Mar", orders: 59, revenue: 8906.78 },
      ],
      statusDistribution: [
        { status: "completed", count: 136, percentage: 87.2 },
        { status: "pending", count: 15, percentage: 9.6 },
        { status: "cancelled", count: 5, percentage: 3.2 },
      ],
      topCustomers: [
        { name: "John Doe", orders: 12, totalSpent: 1800.0 },
        { name: "Jane Smith", orders: 8, totalSpent: 1200.0 },
        { name: "Bob Johnson", orders: 6, totalSpent: 900.0 },
      ],
    }

    return NextResponse.json(analyticsData)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch analytics" }, { status: 500 })
  }
}
