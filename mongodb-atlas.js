const { MongoClient } = require('mongodb');

// MongoDB Atlas connection URI (you can replace this with your own Atlas cluster)
// For local MongoDB, use: 'mongodb://localhost:27017'
// For Atlas, use your connection string from Atlas dashboard
const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017';
const client = new MongoClient(uri);

// Database and collection names
const dbName = 'contact';
const collectionName = 'contactlist';

async function connectToMongoDB() {
    try {
        await client.connect();
        console.log('Connected to MongoDB successfully!');
        return client.db(dbName);
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
        console.log('💡 To fix this issue:');
        console.log('   Option 1: Install and start MongoDB locally');
        console.log('   Option 2: Use MongoDB Atlas (cloud)');
        console.log('   Option 3: Run the demo version: node demo.js');
        throw error;
    }
}

async function insertInitialData() {
    try {
        const db = await connectToMongoDB();
        const collection = db.collection(collectionName);

        // Clear existing data first
        await collection.deleteMany({});
        console.log('🧹 Cleared existing data');

        // Insert the required documents
        const contacts = [
            {
                lastName: "Ben",
                firstName: "Moris",
                email: "ben@gmail.com",
                age: 26
            },
            {
                lastName: "Kefi",
                firstName: "Seif",
                email: "kefi@gmail.com",
                age: 15
            },
            {
                lastName: "Emilie",
                firstName: "brouge",
                email: "emilie.b@gmail.com",
                age: 40
            },
            {
                lastName: "Alex",
                firstName: "brown",
                age: 4
            },
            {
                lastName: "Denzel",
                firstName: "Washington",
                age: 3
            }
        ];

        const result = await collection.insertMany(contacts);
        console.log(`\n✅ Inserted ${result.insertedCount} contacts into the database`);
        console.log('📋 Database:', dbName);
        console.log('📂 Collection:', collectionName);
        
        return result;
    } catch (error) {
        console.error('Error inserting data:', error);
        throw error;
    }
}

async function displayAllContacts(title = "ALL CONTACTS") {
    try {
        const db = await connectToMongoDB();
        const collection = db.collection(collectionName);
        
        const contacts = await collection.find({}).toArray();
        console.log(`\n📋 ${title}:`);
        console.log('='.repeat(title.length + 5));
        
        if (contacts.length === 0) {
            console.log('No contacts found in the database');
            return contacts;
        }
        
        contacts.forEach((contact, index) => {
            console.log(`${index + 1}. ID: ${contact._id}`);
            console.log(`   Name: ${contact.firstName} ${contact.lastName}`);
            console.log(`   Email: ${contact.email || 'N/A'}`);
            console.log(`   Age: ${contact.age}`);
            console.log('---');
        });
        
        return contacts;
    } catch (error) {
        console.error('Error displaying contacts:', error);
        throw error;
    }
}

async function displayContactById(contactId) {
    try {
        const db = await connectToMongoDB();
        const collection = db.collection(collectionName);
        
        // If no ID provided, get the first contact's ID
        if (!contactId) {
            const firstContact = await collection.findOne({});
            if (!firstContact) {
                console.log('No contacts found in database');
                return null;
            }
            contactId = firstContact._id;
        }
        
        const contact = await collection.findOne({ _id: contactId });
        
        console.log('\n👤 CONTACT BY ID:');
        console.log('=================');
        if (contact) {
            console.log(`ID: ${contact._id}`);
            console.log(`Name: ${contact.firstName} ${contact.lastName}`);
            console.log(`Email: ${contact.email || 'N/A'}`);
            console.log(`Age: ${contact.age}`);
        } else {
            console.log('Contact not found with the specified ID');
        }
        
        return contact;
    } catch (error) {
        console.error('Error displaying contact by ID:', error);
        throw error;
    }
}

async function displayContactsOver18() {
    try {
        const db = await connectToMongoDB();
        const collection = db.collection(collectionName);
        
        const contacts = await collection.find({ age: { $gt: 18 } }).toArray();
        console.log('\n🔞 CONTACTS WITH AGE > 18:');
        console.log('==========================');
        
        if (contacts.length === 0) {
            console.log('No contacts found with age > 18');
        } else {
            contacts.forEach((contact, index) => {
                console.log(`${index + 1}. ${contact.firstName} ${contact.lastName} - Age: ${contact.age}`);
            });
        }
        
        return contacts;
    } catch (error) {
        console.error('Error displaying contacts over 18:', error);
        throw error;
    }
}

async function displayContactsOver18WithAh() {
    try {
        const db = await connectToMongoDB();
        const collection = db.collection(collectionName);
        
        const contacts = await collection.find({
            age: { $gt: 18 },
            $or: [
                { firstName: { $regex: "ah", $options: "i" } },
                { lastName: { $regex: "ah", $options: "i" } }
            ]
        }).toArray();
        
        console.log('\n🔍 CONTACTS WITH AGE > 18 AND NAME CONTAINING "ah":');
        console.log('===================================================');
        if (contacts.length > 0) {
            contacts.forEach((contact, index) => {
                console.log(`${index + 1}. ${contact.firstName} ${contact.lastName} - Age: ${contact.age}`);
            });
        } else {
            console.log('No contacts found matching the criteria');
        }
        
        return contacts;
    } catch (error) {
        console.error('Error displaying contacts over 18 with "ah":', error);
        throw error;
    }
}

async function updateKefiName() {
    try {
        const db = await connectToMongoDB();
        const collection = db.collection(collectionName);
        
        const result = await collection.updateOne(
            { lastName: "Kefi", firstName: "Seif" },
            { $set: { firstName: "Anis" } }
        );
        
        console.log('\n✏️ UPDATE OPERATION:');
        console.log('====================');
        if (result.modifiedCount > 0) {
            console.log('✅ Successfully changed Kefi Seif to Kefi Anis');
        } else {
            console.log('❌ No contact found to update (Kefi Seif not found)');
        }
        
        return result;
    } catch (error) {
        console.error('Error updating contact name:', error);
        throw error;
    }
}

async function deleteContactsUnder5() {
    try {
        const db = await connectToMongoDB();
        const collection = db.collection(collectionName);
        
        const result = await collection.deleteMany({ age: { $lt: 5 } });
        
        console.log('\n🗑️ DELETE OPERATION:');
        console.log('====================');
        console.log(`✅ Deleted ${result.deletedCount} contacts under age 5`);
        
        return result;
    } catch (error) {
        console.error('Error deleting contacts under 5:', error);
        throw error;
    }
}

async function runAllOperations() {
    try {
        console.log('🚀 Starting MongoDB CRUD Operations...\n');
        console.log('🔗 Connecting to:', uri.includes('localhost') ? 'Local MongoDB' : 'MongoDB Atlas');
        
        // 1. Insert initial data
        await insertInitialData();
        
        // 2. Display all contacts
        await displayAllContacts();
        
        // 3. Display one contact by ID (using the first contact)
        await displayContactById();
        
        // 4. Display contacts with age > 18
        await displayContactsOver18();
        
        // 5. Display contacts with age > 18 and name containing "ah"
        await displayContactsOver18WithAh();
        
        // 6. Update Kefi Seif to Kefi Anis
        await updateKefiName();
        
        // 7. Delete contacts under age 5
        await deleteContactsUnder5();
        
        // 8. Display all contacts again (final state)
        await displayAllContacts("FINAL CONTACTS LIST AFTER ALL OPERATIONS");
        
        console.log('\n✅ All CRUD operations completed successfully!');
        console.log('\n📸 Remember to take screenshots at each step as requested!');
        
    } catch (error) {
        console.error('\n❌ Error running operations:', error.message);
        console.log('\n💡 Solutions:');
        console.log('   1. Install MongoDB: https://www.mongodb.com/try/download/community');
        console.log('   2. Start MongoDB service');
        console.log('   3. Or use MongoDB Atlas: https://www.mongodb.com/atlas');
        console.log('   4. Or run demo version: node demo.js');
    } finally {
        try {
            await client.close();
            console.log('\n🔌 Disconnected from MongoDB');
        } catch (error) {
            // Connection was never established
        }
    }
}

// Export functions for individual testing
module.exports = {
    connectToMongoDB,
    insertInitialData,
    displayAllContacts,
    displayContactById,
    displayContactsOver18,
    displayContactsOver18WithAh,
    updateKefiName,
    deleteContactsUnder5,
    runAllOperations
};

// Run all operations if this file is executed directly
if (require.main === module) {
    runAllOperations();
}
