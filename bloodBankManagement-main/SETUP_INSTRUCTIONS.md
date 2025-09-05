# Blood Bank Management System - Setup Instructions

## What's Fixed and Added

### ✅ Fixed Issues:
1. **Frontend Startup Errors**: Created `.env` files for both frontend and backend
2. **Hospital Request Form**: Replaced window prompts with proper modal forms
3. **Backend Route Registration**: Added missing routes for request management

### ✅ New Features Added:

#### 1. Hospital Side Improvements:
- **Proper Request Form**: Modal with blood group dropdown and quantity input
- **Request Status Tracking**: Real-time status updates showing pending/approved/rejected requests
- **Response Time Tracking**: Shows how quickly organisations respond to requests
- **Auto-refresh**: Updates every 30 seconds to show latest status

#### 2. Organisation Side Features:
- **Request Management Dashboard**: View all incoming blood requests
- **Approve/Reject Functionality**: 
  - One-click approval with automatic inventory creation
  - Rejection with optional reason
- **Real-time Updates**: Auto-refresh every 30 seconds
- **Request History**: Track all past requests and their status

#### 3. Backend Enhancements:
- **Complete Request API**: Full CRUD operations for blood requests
- **Status Management**: Proper status tracking (pending → approved/rejected → fulfilled)
- **Inventory Integration**: Automatic inventory creation when requests are approved

## How to Run the Application

### Prerequisites:
- Node.js (v16 or higher)
- MongoDB (local or cloud)

### Backend Setup:
```bash
cd backend
npm install
npm run dev
```

### Frontend Setup:
```bash
cd frontend
npm install
npm run dev
```

### Environment Variables:
The `.env` files have been created with the following configuration:

**Backend (.env):**
```
PORT=8080
DEV_MODE=development
MONGODB_URL=mongodb+srv://rajnishnitjsr:Rajnish1234@cluster0.cfxb1se.mongodb.net/bloodDonationDB?retryWrites=true&w=majority&appName=Cluster0
JWT_SECRET=6LcE8jQrAAAAAJC4btkAG8hiBvNtSJUvKXeA2Zhnsw
```

**Frontend (.env):**
```
VITE_BASEURL=http://localhost:8080/api/v1
```

## How to Use the New Features

### For Hospitals:
1. **Browse Organisations**: Go to Hospital dashboard → Organisations section
2. **Send Request**: Click "Request" button → Fill form with blood group and quantity
3. **Track Status**: View "Recent Requests Status" section for real-time updates
4. **Monitor Response**: See response times and approval/rejection status

### For Organisations:
1. **View Requests**: Go to Organisation dashboard → "Incoming Blood Requests" section
2. **Approve Request**: Click "Approve" button (automatically creates inventory record)
3. **Reject Request**: Click "Reject" button → Enter optional reason
4. **Track History**: See all past requests and their current status

## API Endpoints Added/Updated:

- `POST /api/v1/requests` - Create blood request (Hospital)
- `GET /api/v1/requests/hospital` - Get hospital's requests
- `GET /api/v1/requests/organisation` - Get organisation's incoming requests
- `POST /api/v1/requests/:id/approve` - Approve request (Organisation)
- `POST /api/v1/requests/:id/reject` - Reject request (Organisation)
- `POST /api/v1/requests/:id/fulfilled` - Mark as fulfilled (Hospital)

## Features Working:
- ✅ Hospital can browse organisations and send requests
- ✅ Organisation can view and manage incoming requests
- ✅ Real-time status updates on both sides
- ✅ Proper form validation and error handling
- ✅ Automatic inventory creation on approval
- ✅ Response time tracking
- ✅ Auto-refresh functionality

The application is now fully functional with proper request management between hospitals and organisations!
