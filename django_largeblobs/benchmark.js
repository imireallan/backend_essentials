const autocannon = require('autocannon');
const fs = require('fs');
const path = require('path');

const FILE_PATH = path.join(__dirname, 'test_video.mov');
const DJANGO_BASE = 'http://localhost:8000';
const S3_BASE = 'http://localhost:4566/my-bucket';

// 1. Create a 50MB dummy file if it doesn't exist
if (!fs.existsSync(FILE_PATH)) {
    console.log('Creating dummy file...');
    fs.writeFileSync(FILE_PATH, Buffer.alloc(50 * 1024 * 1024, 'a'));
}

async function runSuite() {
    console.log('--- 🚀 Starting High-Performance Benchmark Suite ---');

    // TEST 1: Presigned URL Generation (The Traffic Cop)
    console.log('\n[1/3] Benchmarking Presigned URL Generation (Django)...');
    const presignedResult = await autocannon({
        url: `${DJANGO_BASE}/presigned-url/`,
        method: 'POST',
        connections: 10,
        duration: 10,
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ file_name: 'test_video.mov' })
    });
    autocannon.printResult(presignedResult);

    // TEST 2: Proxy Upload (The Bottleneck)
    console.log('\n[2/3] Benchmarking Proxy Upload (Through Django)...');
    const proxyResult = await autocannon({
        url: `${DJANGO_BASE}/proxy-upload/`,
        method: 'POST',
        connections: 2, // Lowered to prevent crashing Django
        duration: 10,
        form: {
            file_name: {
                type: 'file',
                path: FILE_PATH,
                options: { filename: 'test_video.mov', contentType: 'video/quicktime' }
            }
        }
    });
    autocannon.printResult(proxyResult);

    // TEST 3: Direct S3 Upload (The Speed Demon)
    console.log('\n[3/3] Benchmarking Direct S3 PUT (LocalStack)...');
    const s3Result = await autocannon({
        url: `${S3_BASE}/test_video.mov`,
        method: 'PUT',
        connections: 10,
        duration: 10,
        body: fs.readFileSync(FILE_PATH), // Raw binary upload
        headers: { 'content-type': 'video/quicktime' }
    });
    autocannon.printResult(s3Result);
}

runSuite();