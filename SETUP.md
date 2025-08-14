# MongoDB Setup Guide

## Quick Start (Demo Version)
If you want to see the operations immediately without setting up MongoDB:

```bash
npm run demo
```

This runs a simulation of all CRUD operations.

## Option 1: Local MongoDB Setup

### Windows Installation:
1. **Download MongoDB Community Server**:
   - Go to: https://www.mongodb.com/try/download/community
   - Download the Windows version
   - Run the installer

2. **Start MongoDB Service**:
   ```bash
   # Open Command Prompt as Administrator
   net start MongoDB
   ```

3. **Run the application**:
   ```bash
   npm start
   ```

### Alternative - Using MongoDB Compass:
1. Download MongoDB Compass (GUI tool)
2. Connect to `mongodb://localhost:27017`
3. You can visually see the database and collections

## Option 2: MongoDB Atlas (Cloud)

### Setup MongoDB Atlas:
1. **Create Account**: Go to https://www.mongodb.com/atlas
2. **Create Cluster**: Follow the setup wizard
3. **Get Connection String**: 
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string

4. **Set Environment Variable**:
   ```bash
   # Windows PowerShell
   $env:MONGODB_URI="your-atlas-connection-string"
   
   # Then run:
   npm run atlas
   ```

## Project Structure

```
my-mongoos/
├── package.json          # Project configuration
├── index.js             # Main MongoDB application
├── demo.js              # Demo version (no MongoDB required)
├── mongodb-atlas.js     # Atlas-ready version
├── README.md            # Project documentation
└── SETUP.md             # This setup guide
```

## Available Scripts

- `npm start` - Run with local MongoDB
- `npm run demo` - Run simulation (no MongoDB needed)
- `npm run atlas` - Run with MongoDB Atlas
- `npm run dev` - Development mode with auto-restart

## Operations Performed

✅ **Create Database**: `contact`  
✅ **Create Collection**: `contactlist`  
✅ **Insert Documents**: 5 contacts with specified data  
✅ **Display All**: Show all contacts  
✅ **Find By ID**: Display one contact using ID  
✅ **Filter by Age**: Show contacts age > 18  
✅ **Complex Query**: Age > 18 AND name contains "ah"  
✅ **Update**: Change "Kefi Seif" to "Kefi Anis"  
✅ **Delete**: Remove contacts under age 5  
✅ **Final Display**: Show remaining contacts  

## Screenshots Required

Take screenshots at each step:
1. Initial data insertion
2. All contacts display
3. Single contact by ID
4. Contacts over 18
5. Complex query results
6. Update operation
7. Delete operation
8. Final contacts list

## Troubleshooting

**Connection Refused Error**:
- MongoDB service is not running
- Install and start MongoDB
- Or use the demo version: `npm run demo`

**Atlas Connection Issues**:
- Check connection string
- Verify network access in Atlas
- Check username/password
