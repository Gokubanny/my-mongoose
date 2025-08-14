// Demo version without MongoDB connection - simulates the operations
console.log('🚀 MongoDB CRUD Operations Demo (Simulated)\n');

let contactsDatabase = [];
let currentId = 1;

// Helper function to generate IDs
function generateId() {
    return currentId++;
}

// 1. Insert initial data
function insertInitialData() {
    console.log('📥 INSERTING INITIAL DATA:');
    console.log('===========================');
    
    contactsDatabase = [
        {
            _id: generateId(),
            lastName: "Ben",
            firstName: "Moris",
            email: "ben@gmail.com",
            age: 26
        },
        {
            _id: generateId(),
            lastName: "Kefi",
            firstName: "Seif",
            email: "kefi@gmail.com",
            age: 15
        },
        {
            _id: generateId(),
            lastName: "Emilie",
            firstName: "brouge",
            email: "emilie.b@gmail.com",
            age: 40
        },
        {
            _id: generateId(),
            lastName: "Alex",
            firstName: "brown",
            age: 4
        },
        {
            _id: generateId(),
            lastName: "Denzel",
            firstName: "Washington",
            age: 3
        }
    ];
    
    console.log(`✅ Inserted ${contactsDatabase.length} contacts into the database`);
    console.log('Inserted contacts:', contactsDatabase.map(c => `${c.firstName} ${c.lastName}`).join(', '));
}

// 2. Display all contacts
function displayAllContacts(title = "ALL CONTACTS") {
    console.log(`\n📋 ${title}:`);
    console.log('='.repeat(title.length + 5));
    contactsDatabase.forEach((contact, index) => {
        console.log(`${index + 1}. ID: ${contact._id}`);
        console.log(`   Name: ${contact.firstName} ${contact.lastName}`);
        console.log(`   Email: ${contact.email || 'N/A'}`);
        console.log(`   Age: ${contact.age}`);
        console.log('---');
    });
    return contactsDatabase;
}

// 3. Display one contact by ID
function displayContactById(contactId) {
    if (!contactId) {
        contactId = contactsDatabase[0]._id; // Use first contact's ID
    }
    
    const contact = contactsDatabase.find(c => c._id === contactId);
    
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
}

// 4. Display contacts with age > 18
function displayContactsOver18() {
    const contacts = contactsDatabase.filter(c => c.age > 18);
    
    console.log('\n🔞 CONTACTS WITH AGE > 18:');
    console.log('==========================');
    contacts.forEach((contact, index) => {
        console.log(`${index + 1}. ${contact.firstName} ${contact.lastName} - Age: ${contact.age}`);
    });
    
    return contacts;
}

// 5. Display contacts with age > 18 and name containing "ah"
function displayContactsOver18WithAh() {
    const contacts = contactsDatabase.filter(c => 
        c.age > 18 && 
        (c.firstName.toLowerCase().includes('ah') || c.lastName.toLowerCase().includes('ah'))
    );
    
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
}

// 6. Update Kefi Seif to Kefi Anis
function updateKefiName() {
    console.log('\n✏️ UPDATE OPERATION:');
    console.log('====================');
    
    const contact = contactsDatabase.find(c => c.lastName === "Kefi" && c.firstName === "Seif");
    
    if (contact) {
        contact.firstName = "Anis";
        console.log('✅ Successfully changed Kefi Seif to Kefi Anis');
        return { modifiedCount: 1 };
    } else {
        console.log('❌ No contact found to update');
        return { modifiedCount: 0 };
    }
}

// 7. Delete contacts under age 5
function deleteContactsUnder5() {
    console.log('\n🗑️ DELETE OPERATION:');
    console.log('====================');
    
    const initialLength = contactsDatabase.length;
    contactsDatabase = contactsDatabase.filter(c => c.age >= 5);
    const deletedCount = initialLength - contactsDatabase.length;
    
    console.log(`✅ Deleted ${deletedCount} contacts under age 5`);
    
    return { deletedCount };
}

// Run all operations
function runAllOperations() {
    try {
        // 1. Insert initial data
        insertInitialData();
        
        // 2. Display all contacts
        displayAllContacts();
        
        // 3. Display one contact by ID (using the first contact)
        displayContactById();
        
        // 4. Display contacts with age > 18
        displayContactsOver18();
        
        // 5. Display contacts with age > 18 and name containing "ah"
        displayContactsOver18WithAh();
        
        // 6. Update Kefi Seif to Kefi Anis
        updateKefiName();
        
        // 7. Delete contacts under age 5
        deleteContactsUnder5();
        
        // 8. Display all contacts again (final state)
        displayAllContacts("FINAL CONTACTS LIST AFTER ALL OPERATIONS");
        
        console.log('\n✅ All CRUD operations completed successfully!');
        console.log('\n📝 NOTE: This is a simulation. To use with real MongoDB:');
        console.log('   1. Install MongoDB Community Server');
        console.log('   2. Start MongoDB service');
        console.log('   3. Run: npm start');
        
    } catch (error) {
        console.error('Error running operations:', error);
    }
}

// Run the demo
runAllOperations();
