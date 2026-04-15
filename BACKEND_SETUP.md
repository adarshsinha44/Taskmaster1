# TaskMaster Backend Documentation

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
A `.env` file has been created with the following variables:
- `PORT`: Server port (default: 5000)
- `MONGODB_URI`: MongoDB connection string (default: mongodb://localhost:27017/taskmaster)
- `JWT_SECRET`: Secret key for JWT tokens (change this in production!)
- `JWT_EXPIRE`: Token expiration time (default: 7d)
- `NODE_ENV`: Environment (development/production)

### 3. Start MongoDB
Make sure MongoDB is running locally or update `MONGODB_URI` to point to your MongoDB instance.

**Windows:**
```bash
mongod
```

Or use MongoDB Atlas by updating the `MONGODB_URI` in `.env`:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/taskmaster
```

### 4. Run the Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will be available at `http://localhost:5000`

## API Endpoints

### Authentication Routes (`/api/auth`)

#### Sign Up
- **POST** `/api/auth/signup`
- Request body:
  ```json
  {
    "username": "john_doe",
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- Returns: User object and JWT token

#### Login
- **POST** `/api/auth/login`
- Request body:
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- Returns: User object and JWT token

#### Get Current User
- **GET** `/api/auth/me`
- Headers: `Authorization: Bearer <token>`
- Returns: Current user object

### Task Routes (`/api/tasks`)

#### Get All Tasks
- **GET** `/api/tasks`
- Headers: `Authorization: Bearer <token>`
- Returns: Array of user's tasks

#### Get Single Task
- **GET** `/api/tasks/:id`
- Headers: `Authorization: Bearer <token>`
- Returns: Task object

#### Create Task
- **POST** `/api/tasks`
- Headers: `Authorization: Bearer <token>`
- Request body:
  ```json
  {
    "title": "Complete project",
    "description": "Finish the backend",
    "priority": "high",
    "dueDate": "2024-12-31",
    "status": "pending"
  }
  ```
- Returns: Created task object

#### Update Task
- **PUT** `/api/tasks/:id`
- Headers: `Authorization: Bearer <token>`
- Request body: Any field to update
- Returns: Updated task object

#### Delete Task
- **DELETE** `/api/tasks/:id`
- Headers: `Authorization: Bearer <token>`
- Returns: Success message

### User Routes (`/api/user`)

#### Get Profile
- **GET** `/api/user/profile`
- Headers: `Authorization: Bearer <token>`
- Returns: User profile object

#### Update Profile
- **PUT** `/api/user/profile`
- Headers: `Authorization: Bearer <token>`
- Request body:
  ```json
  {
    "username": "new_username",
    "email": "new@example.com"
  }
  ```
- Returns: Updated user object

#### Change Password
- **PUT** `/api/user/change-password`
- Headers: `Authorization: Bearer <token>`
- Request body:
  ```json
  {
    "currentPassword": "old_password",
    "newPassword": "new_password"
  }
  ```
- Returns: Success message

## Frontend Integration

For frontend integration, update your `app.js` to call these endpoints:

```javascript
const API_BASE_URL = 'http://localhost:5000/api';

// Sign up example
async function signup(username, email, password) {
  const response = await fetch(`${API_BASE_URL}/auth/signup`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ username, email, password })
  });
  const data = await response.json();
  localStorage.setItem('token', data.token);
  return data;
}

// Create task example
async function createTask(title, description, priority) {
  const response = await fetch(`${API_BASE_URL}/tasks`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('token')}`
    },
    body: JSON.stringify({ title, description, priority })
  });
  return response.json();
}
```

## Project Structure

```
TaskMaster/
├── server.js              # Main server file
├── package.json           # Dependencies
├── .env                   # Environment variables
├── .gitignore             # Git ignore file
├── models/
│   ├── User.js           # User schema
│   └── Task.js           # Task schema
├── routes/
│   ├── auth.js           # Auth endpoints
│   ├── tasks.js          # Task endpoints
│   └── user.js           # User profile endpoints
├── middleware/
│   └── auth.js           # JWT authentication
├── index.html            # Frontend main page
├── app.js                # Frontend JS
├── style.css             # Frontend styles
└── ...                   # Other frontend files
```

## Security Notes

1. **Change JWT_SECRET**: Update the JWT_SECRET in `.env` to a strong random string in production
2. **Use HTTPS**: In production, always use HTTPS for API calls
3. **Validate Input**: All endpoints include input validation using express-validator
4. **Password Hashing**: Passwords are hashed using bcryptjs with salt rounds of 10

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check MongoDB URI in `.env`
- Verify MongoDB credentials if using Atlas

### Port Already in Use
- Change PORT in `.env` to an available port
- Or kill the process using port 5000

### CORS Error
- The server has CORS enabled for all origins by default
- In production, update the CORS configuration in `server.js`

## Next Steps

1. Run `npm install` to install all dependencies
2. Start MongoDB
3. Run `npm run dev` to start the development server
4. Update your frontend `app.js` to use the API endpoints
5. Test the API using Postman or similar tools
