# MongoDB Atlas Setup Guide

## Option 1: MongoDB Atlas (Cloud Database) - RECOMMENDED

### Step 1: Create MongoDB Atlas Account
1. Go to https://www.mongodb.com/cloud/atlas
2. Click "Try Free" or "Sign Up"
3. Create an account (use Gmail, GitHub, or email)

### Step 2: Create a Cluster
1. After login, click "Create a Deployment"
2. Choose "M0" (Free tier)
3. Select your preferred region (closest to you)
4. Click "Create Deployment"
5. Wait 3-5 minutes for cluster creation

### Step 3: Set Up Network Access
1. In left sidebar, go to "Security" → "Network Access"
2. Click "Add IP Address"
3. Choose "Allow Access from Anywhere" (0.0.0.0/0) for development
4. Click "Confirm"

### Step 4: Create Database User
1. Go to "Security" → "Database Access"
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Enter Username: `travels_user`
5. Enter Password: `Travels@123456`
6. Click "Add User"

### Step 5: Get Connection String
1. Go to "Deployment" → "Databases"
2. Click "Connect" on your cluster
3. Choose "Drivers"
4. Select "Node.js" driver
5. Copy the connection string
6. It will look like:
   ```
   mongodb+srv://travels_user:Travels@123456@cluster0.xxxxx.mongodb.net/tours_booking?retryWrites=true&w=majority
   ```

### Step 6: Update .env File
Replace the `MONGO_URI` in `backend/.env`:
```
MONGO_URI=mongodb+srv://travels_user:Travels@123456@cluster0.xxxxx.mongodb.net/tours_booking?retryWrites=true&w=majority
```

---

## Option 2: Local MongoDB (Alternative)

### For Windows:
1. Download MongoDB Community from: https://www.mongodb.com/try/download/community
2. Install with default settings
3. MongoDB runs on `localhost:27017`
4. Update `backend/.env`:
   ```
   MONGO_URI=mongodb://localhost:27017/tours_booking
   ```

### For Mac:
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

### For Linux:
```bash
sudo apt-get install -y mongodb
sudo systemctl start mongodb
```

---

## Testing Connection
After updating `.env`, run:
```bash
cd backend
npm run dev
```

You should see:
```
Mongo db connected
server listing on port 4000
```

---

## Troubleshooting

### "querySrv ENOTFOUND _mongodb._tcp.cluster0.jphfxce.mongodb.net"
- Check internet connection
- Verify IP is whitelisted in Network Access
- Ensure username/password are correct

### Connection timeout
- Add `?retryWrites=true&w=majority` to connection string
- Wait a few minutes for cluster to fully initialize

### "Authentication failed"
- Verify username and password match exactly
- Special characters in password? URL-encode them

