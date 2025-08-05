# Real-Time Order Management System

A comprehensive full-stack order management system built with Next.js, featuring real-time updates, AWS integration, and modern UI/UX design.

## 🚀 Features

### Core Functionality
- **Order Management**: Create, view, update, and track orders
- **Real-time Dashboard**: Live order statistics and analytics
- **File Upload**: PDF invoice upload with S3 integration
- **Status Tracking**: Order lifecycle management
- **Search & Filter**: Advanced order search capabilities

### AWS Integration
- **DynamoDB**: Scalable NoSQL database for order storage
- **S3**: Secure file storage for invoice PDFs
- **SNS**: Real-time notifications for order events
- **CloudWatch**: Monitoring and logging

### Advanced Features
- **JWT Authentication**: Secure API access
- **Analytics Dashboard**: Sales insights and reporting
- **Data Export**: S3-based analytics export
- **Responsive Design**: Mobile-first UI/UX
- **Dark Mode**: Theme switching support

## 🛠 Tech Stack

### Frontend
- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first styling
- **shadcn/ui**: Modern component library
- **Lucide React**: Beautiful icons

### Backend
- **Next.js API Routes**: Serverless functions
- **AWS SDK**: Cloud service integration
- **UUID**: Unique identifier generation

### DevOps
- **GitHub Actions**: CI/CD pipeline
- **Docker**: Containerization
- **Nginx**: Reverse proxy and load balancing
- **AWS Elastic Beanstalk**: Application deployment

## 📋 Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager
- AWS Account with appropriate permissions
- Git for version control

## 🔧 Installation & Setup

### 1. Clone the Repository
\`\`\`bash
git clone https://github.com/your-username/order-management-system.git
cd order-management-system
\`\`\`

### 2. Install Dependencies
\`\`\`bash
npm install
\`\`\`

### 3. Environment Configuration
Create a \`.env.local\` file in the root directory:

\`\`\`env
# AWS Configuration
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your_access_key_id
AWS_SECRET_ACCESS_KEY=your_secret_access_key

# DynamoDB
DYNAMODB_TABLE_NAME=orders-table
DYNAMODB_ENDPOINT=https://dynamodb.us-east-1.amazonaws.com

# S3 Configuration
S3_BUCKET_NAME=your-order-invoices-bucket
S3_REGION=us-east-1

# SNS Configuration
SNS_TOPIC_ARN=arn:aws:sns:us-east-1:123456789012:order-notifications

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=7d

# Application
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development
\`\`\`

### 4. AWS Setup

#### DynamoDB Table Creation
\`\`\`bash
aws dynamodb create-table \\
    --table-name orders-table \\
    --attribute-definitions \\
        AttributeName=orderId,AttributeType=S \\
    --key-schema \\
        AttributeName=orderId,KeyType=HASH \\
    --provisioned-throughput \\
        ReadCapacityUnits=5,WriteCapacityUnits=5 \\
    --region us-east-1
\`\`\`

#### S3 Bucket Creation
\`\`\`bash
aws s3 mb s3://your-order-invoices-bucket --region us-east-1

# Configure bucket policy for secure access
aws s3api put-bucket-policy \\
    --bucket your-order-invoices-bucket \\
    --policy file://s3-bucket-policy.json
\`\`\`

#### SNS Topic Creation
\`\`\`bash
aws sns create-topic \\
    --name order-notifications \\
    --region us-east-1

# Subscribe to email notifications
aws sns subscribe \\
    --topic-arn arn:aws:sns:us-east-1:123456789012:order-notifications \\
    --protocol email \\
    --notification-endpoint your-email@example.com
\`\`\`

### 5. Run the Application

#### Development Mode
\`\`\`bash
npm run dev
\`\`\`

#### Production Mode
\`\`\`bash
npm run build
npm start
\`\`\`

The application will be available at \`http://localhost:3000\`

## 📚 API Reference

### Orders API

#### Create Order
\`\`\`http
POST /api/orders
Content-Type: multipart/form-data

{
  "customerName": "John Doe",
  "orderAmount": 299.99,
  "notes": "Rush order",
  "invoice": [PDF file]
}
\`\`\`

#### Get All Orders
\`\`\`http
GET /api/orders
\`\`\`

#### Get Order by ID
\`\`\`http
GET /api/orders/{orderId}
\`\`\`

#### Update Order Status
\`\`\`http
PATCH /api/orders/{orderId}
Content-Type: application/json

{
  "status": "completed"
}
\`\`\`

### Analytics API

#### Get Analytics Data
\`\`\`http
GET /api/analytics?range=30d
\`\`\`

#### Export Analytics
\`\`\`http
POST /api/analytics/export
Content-Type: application/json

{
  "range": "30d"
}
\`\`\`

## 🚀 Deployment

### Using GitHub Actions

1. **Set up repository secrets**:
   - \`AWS_ACCESS_KEY_ID\`
   - \`AWS_SECRET_ACCESS_KEY\`
   - \`S3_DEPLOYMENT_BUCKET\`
   - \`PRODUCTION_URL\`
   - \`SLACK_WEBHOOK\` (optional)

2. **Push to main branch**:
   \`\`\`bash
   git push origin main
   \`\`\`

3. **Monitor deployment** in GitHub Actions tab

### Using Docker

#### Build and Run
\`\`\`bash
docker build -t order-management-system .
docker run -p 3000:3000 order-management-system
\`\`\`

#### Using Docker Compose
\`\`\`bash
docker-compose up -d
\`\`\`

### Manual AWS Deployment

#### Elastic Beanstalk
\`\`\`bash
# Install EB CLI
pip install awsebcli

# Initialize and deploy
eb init order-management-system
eb create production
eb deploy
\`\`\`

## 🧪 Testing

### Run Tests
\`\`\`bash
npm test
\`\`\`

### Run Tests in Watch Mode
\`\`\`bash
npm run test:watch
\`\`\`

### Linting
\`\`\`bash
npm run lint
\`\`\`

## 📊 Monitoring & Logging

### CloudWatch Integration
- Application logs automatically sent to CloudWatch
- Custom metrics for order creation and completion rates
- Alarms for error rates and response times

### Health Checks
- \`/api/health\` endpoint for application health monitoring
- Database connectivity checks
- AWS service availability verification

## 🔒 Security Features

- **JWT Authentication**: Secure API access
- **Input Validation**: Comprehensive request validation
- **File Upload Security**: PDF-only uploads with size limits
- **CORS Configuration**: Proper cross-origin resource sharing
- **Rate Limiting**: API request throttling
- **Security Headers**: XSS, CSRF, and clickjacking protection

## 🎨 UI/UX Features

- **Responsive Design**: Mobile-first approach
- **Dark Mode**: System preference detection
- **Loading States**: Skeleton loaders and spinners
- **Toast Notifications**: User feedback system
- **Accessibility**: WCAG 2.1 compliance
- **Modern Design**: Clean, professional interface

## 📈 Performance Optimizations

- **Next.js App Router**: Optimized routing and rendering
- **Image Optimization**: Automatic image compression
- **Code Splitting**: Lazy loading of components
- **Caching**: Redis integration for session management
- **CDN Integration**: Static asset delivery optimization

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: \`git checkout -b feature/amazing-feature\`
3. Commit changes: \`git commit -m 'Add amazing feature'\`
4. Push to branch: \`git push origin feature/amazing-feature\`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- Create an issue in the GitHub repository
- Email: support@orderms.com
- Documentation: [docs.orderms.com](https://docs.orderms.com)

## 🎯 Roadmap

- [ ] Multi-tenant support
- [ ] Advanced reporting dashboard
- [ ] Mobile application
- [ ] Integration with payment gateways
- [ ] Automated testing suite expansion
- [ ] Kubernetes deployment support
- [ ] GraphQL API implementation
- [ ] Real-time WebSocket notifications

---

**Built with ❤️ using Next.js and AWS**
