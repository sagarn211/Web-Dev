// Test registration endpoints
const http = require('http');

function makeRequest(method, path, body) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 3000,
      path: path,
      method: method,
      headers: {
        'Content-Type': 'application/json'
      }
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        console.log(`[${res.statusCode}] ${path}`);
        console.log(data);
        console.log('---');
        resolve({ statusCode: res.statusCode, body: data });
      });
    });

    req.on('error', reject);
    if (body) req.write(JSON.stringify(body));
    req.end();
  });
}

async function test() {
  console.log('Testing Registration Endpoints\n');

  // Test 1: Register student
  console.log('TEST 1: Register Student');
  await makeRequest('POST', '/api/auth/register', {
    role: 'student',
    studentId: 'STU-001',
    name: 'Alice Student',
    email: 'alice@example.com',
    password: 'password123',
    semester: '1',
    branch: 'CSE',
    section: 'A',
    rollNo: '1'
  });

  // Wait a bit
  await new Promise(r => setTimeout(r, 500));

  // Test 2: Register teacher
  console.log('TEST 2: Register Teacher');
  await makeRequest('POST', '/api/auth/register', {
    role: 'teacher',
    name: 'Bob Teacher',
    email: 'bob@example.com',
    password: 'password123',
    department: 'CSE',
    subjects: ['Data Structures', 'Algorithms']
  });

  // Wait a bit
  await new Promise(r => setTimeout(r, 500));

  // Test 3: Try to register duplicate email (should fail)
  console.log('TEST 3: Duplicate Email (should fail)');
  await makeRequest('POST', '/api/auth/register', {
    role: 'student',
    studentId: 'STU-002',
    name: 'Charlie',
    email: 'alice@example.com',
    password: 'password123',
    semester: '1',
    branch: 'CSE',
    section: 'A',
    rollNo: '2'
  });

  // Test 4: Teacher without password (should fail)
  console.log('TEST 4: Teacher without Password (should fail)');
  await makeRequest('POST', '/api/auth/register', {
    role: 'teacher',
    name: 'Diana',
    email: 'diana@example.com',
    department: 'IT',
    subjects: ['Database']
  });

  console.log('\nAll tests completed!');
  process.exit(0);
}

test().catch(err => {
  console.error('Test error:', err);
  process.exit(1);
});
