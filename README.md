# MongoDB Contact CRUD Operations

This project demonstrates MongoDB CRUD operations for managing a contact database as per the checkpoint requirements.

## 🚀 Quick Start

### Option 1: Demo Version (No MongoDB Installation Required)
```bash
npm install
npm run demo
```

### Option 2: With Local MongoDB
1. Install MongoDB Community Server
2. Start MongoDB service
3. Run: `npm start`

### Option 3: With MongoDB Atlas (Cloud)
1. Create MongoDB Atlas account
2. Set connection string: `$env:MONGODB_URI="your-connection-string"`
3. Run: `npm run atlas`

## 📊 Database Structure

- **Database Name**: `contact`
- **Collection Name**: `contactlist`

## 📝 Initial Data

The application inserts these contacts:
1. **Ben Moris** - ben@gmail.com, age 26
2. **Kefi Seif** - kefi@gmail.com, age 15  
3. **Emilie brouge** - emilie.b@gmail.com, age 40
4. **Alex brown** - age 4
5. **Denzel Washington** - age 3

## 🔧 Operations Performed

| Operation | Description | Implementation |
|-----------|-------------|----------------|
| **INSERT** | Add 5 contacts to database | `insertMany()` |
| **READ ALL** | Display all contacts | `find({})` |
| **READ ONE** | Display contact by ID | `findOne({_id})` |
| **FILTER** | Contacts with age > 18 | `find({age: {$gt: 18}})` |
| **COMPLEX QUERY** | Age > 18 AND name contains "ah" | `find({age: {$gt: 18}, $or: [...]})` |
| **UPDATE** | Change "Kefi Seif" → "Kefi Anis" | `updateOne()` |
| **DELETE** | Remove contacts under age 5 | `deleteMany({age: {$lt: 5}})` |
| **FINAL READ** | Display remaining contacts | `find({})` |

## 🎯 Expected Results

### After All Operations:
- **Total Contacts**: 3 (originally 5, deleted 2)
- **Remaining Contacts**: 
  - Moris Ben (26)
  - Anis Kefi (15) - *updated from Seif*
  - brouge Emilie (40)
- **Deleted**: Alex brown (4), Denzel Washington (3)

## 📱 Available Scripts

```bash
npm start      # Run with local MongoDB
npm run demo   # Run simulation (recommended)
npm run atlas  # Run with MongoDB Atlas
npm run dev    # Development mode
```

## 📁 Project Files

```
my-mongoos/
├── package.json          # Dependencies & scripts
├── index.js             # Main MongoDB application
├── demo.js              # Demo version (no DB needed)
├── mongodb-atlas.js     # Atlas-compatible version
├── test.js              # Individual operation tests
├── README.md            # Documentation
└── SETUP.md             # Detailed setup guide
```

## 📸 Screenshots Required

Take screenshots at each step:
1. ✅ Initial data insertion confirmation
2. 📋 All contacts display  
3. 👤 Single contact by ID
4. 🔞 Contacts over 18
5. 🔍 Complex query results (age > 18 + "ah")
6. ✏️ Update operation success
7. 🗑️ Delete operation results  
8. 📋 Final contacts list

## 🔧 MongoDB Queries Used

```javascript
// Insert
await collection.insertMany(contacts);

// Read All
await collection.find({}).toArray();

// Read by ID  
await collection.findOne({_id: contactId});

// Age filter
await collection.find({age: {$gt: 18}}).toArray();

// Complex query
await collection.find({
    age: {$gt: 18},
    $or: [
        {firstName: {$regex: "ah", $options: "i"}},
        {lastName: {$regex: "ah", $options: "i"}}
    ]
}).toArray();

// Update
await collection.updateOne(
    {lastName: "Kefi", firstName: "Seif"},
    {$set: {firstName: "Anis"}}
);

// Delete
await collection.deleteMany({age: {$lt: 5}});
```

## 🆘 Troubleshooting

**"Connection Refused" Error:**
- MongoDB is not running
- Use demo version: `npm run demo`
- Or install MongoDB from: https://www.mongodb.com/try/download/community

**Need Help?**
- Check `SETUP.md` for detailed installation guides
- Use the demo version to see expected output
- All operations work the same with real MongoDB

## 📚 Learning Objectives Covered

✅ MongoDB database creation  
✅ Collection management  
✅ Document insertion (CREATE)  
✅ Document querying (READ)  
✅ Document updating (UPDATE)  
✅ Document deletion (DELETE)  
✅ Complex queries with filters  
✅ Query operators ($gt, $lt, $regex, $or)  
✅ Connection management  
✅ Error handling
