// Individual operation tester
const operations = require('./index.js');

async function testOperations() {
    console.log('🧪 Testing Individual MongoDB Operations\n');
    
    try {
        console.log('1. Testing insertInitialData...');
        await operations.insertInitialData();
        console.log('✅ Insert test passed\n');
        
        console.log('2. Testing displayAllContacts...');
        await operations.displayAllContacts();
        console.log('✅ Display all test passed\n');
        
        console.log('3. Testing displayContactById...');
        await operations.displayContactById();
        console.log('✅ Display by ID test passed\n');
        
        console.log('4. Testing displayContactsOver18...');
        await operations.displayContactsOver18();
        console.log('✅ Age filter test passed\n');
        
        console.log('5. Testing displayContactsOver18WithAh...');
        await operations.displayContactsOver18WithAh();
        console.log('✅ Complex query test passed\n');
        
        console.log('6. Testing updateKefiName...');
        await operations.updateKefiName();
        console.log('✅ Update test passed\n');
        
        console.log('7. Testing deleteContactsUnder5...');
        await operations.deleteContactsUnder5();
        console.log('✅ Delete test passed\n');
        
        console.log('8. Final state check...');
        await operations.displayAllContacts();
        console.log('✅ All tests completed successfully!');
        
    } catch (error) {
        console.error('❌ Test failed:', error.message);
        console.log('\n💡 Make sure MongoDB is running or use: npm run demo');
    }
}

if (require.main === module) {
    testOperations();
}
