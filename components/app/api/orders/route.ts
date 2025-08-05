import { type NextRequest, NextResponse } from "next/server"
import { v4 as uuidv4 } from "uuid"

// Mock database - in production, this would be DynamoDB
const orders: any[] = [
  {
    orderId: uuidv4(),
    customerName: "John Doe",
    orderAmount: 299.99,
    orderDate: new Date().toISOString(),
    invoiceFileUrl: "https://example-bucket.s3.amazonaws.com/invoices/invoice-1.pdf",
    status: "completed",
    notes: "Rush order for corporate client",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    orderId: uuidv4(),
    customerName: "Jane Smith",
    orderAmount: 149.5,
    orderDate: new Date(Date.now() - 86400000).toISOString(),
    invoiceFileUrl: "https://example-bucket.s3.amazonaws.com/invoices/invoice-2.pdf",
    status: "pending",
    notes: "",
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    orderId: uuidv4(),
    customerName: "Bob Johnson",
    orderAmount: 75.25,
    orderDate: new Date(Date.now() - 172800000).toISOString(),
    invoiceFileUrl: "https://example-bucket.s3.amazonaws.com/invoices/invoice-3.pdf",
    status: "completed",
    notes: "Standard delivery",
    createdAt: new Date(Date.now() - 172800000).toISOString(),
    updatedAt: new Date(Date.now() - 172800000).toISOString(),
  },
]

export async function GET() {
  try {
    // Simulate database query
    await new Promise((resolve) => setTimeout(resolve, 500))

    return NextResponse.json(orders)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch orders" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const customerName = formData.get("customerName") as string
    const orderAmount = Number.parseFloat(formData.get("orderAmount") as string)
    const notes = formData.get("notes") as string
    const invoiceFile = formData.get("invoice") as File

    if (!customerName || !orderAmount || !invoiceFile) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Simulate file upload to S3
    const invoiceFileUrl = `https://example-bucket.s3.amazonaws.com/invoices/${invoiceFile.name}`

    // Create new order
    const newOrder = {
      orderId: uuidv4(),
      customerName,
      orderAmount,
      orderDate: new Date().toISOString(),
      invoiceFileUrl,
      status: "pending" as const,
      notes: notes || "",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    // Simulate DynamoDB save
    orders.push(newOrder)

    // Simulate SNS notification
    console.log(`SNS Notification: New order created - ${newOrder.orderId}`)

    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    return NextResponse.json(newOrder, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 })
  }
}
