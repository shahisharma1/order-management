import { type NextRequest, NextResponse } from "next/server"

// Mock database - in production, this would be DynamoDB
const orders: any[] = [
  {
    orderId: "550e8400-e29b-41d4-a716-446655440000",
    customerName: "John Doe",
    orderAmount: 299.99,
    orderDate: new Date().toISOString(),
    invoiceFileUrl: "https://example-bucket.s3.amazonaws.com/invoices/invoice-1.pdf",
    status: "completed",
    notes: "Rush order for corporate client",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
]

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const orderId = params.id

    // Simulate database query
    await new Promise((resolve) => setTimeout(resolve, 300))

    const order = orders.find((o) => o.orderId === orderId)

    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 })
    }

    return NextResponse.json(order)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch order" }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const orderId = params.id
    const { status } = await request.json()

    // Simulate database update
    await new Promise((resolve) => setTimeout(resolve, 300))

    const orderIndex = orders.findIndex((o) => o.orderId === orderId)

    if (orderIndex === -1) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 })
    }

    orders[orderIndex] = {
      ...orders[orderIndex],
      status,
      updatedAt: new Date().toISOString(),
    }

    // Simulate SNS notification for status change
    console.log(`SNS Notification: Order ${orderId} status changed to ${status}`)

    return NextResponse.json(orders[orderIndex])
  } catch (error) {
    return NextResponse.json({ error: "Failed to update order" }, { status: 500 })
  }
}
