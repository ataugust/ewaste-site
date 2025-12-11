const fs = require('fs');
const path = require('path');

const requiredFiles = [
    'index.html',
    'styles.css',
    'script.js'
];

const checks = [
    {
        file: 'index.html',
        contains: ['id="hero"', 'id="awareness"', 'id="collectors"', 'id="schemes"'],
        name: 'HTML Sections Existence'
    },
    {
        file: 'styles.css',
        contains: ['--primary-color', 'flex', 'grid'],
        name: 'CSS Basic Variables & Layouts'
    }
];

let allPassed = true;

console.log('🔍 Starting E-Waste Website Verification...\n');

// Check File Existence
requiredFiles.forEach(file => {
    if (fs.existsSync(file)) {
        console.log(`✅ File found: ${file}`);
    } else {
        console.error(`❌ File missing: ${file}`);
        allPassed = false;
    }
});

console.log('---');

// Check Content
checks.forEach(check => {
    const content = fs.readFileSync(check.file, 'utf8');
    let checkPassed = true;
    check.contains.forEach(term => {
        if (!content.includes(term)) {
            console.error(`❌ ${check.name}: Missing "${term}" in ${check.file}`);
            checkPassed = false;
        }
    });

    if (checkPassed) {
        console.log(`✅ ${check.name} Passed`);
    } else {
        allPassed = false;
    }
});

console.log('\n---');
if (allPassed) {
    console.log('🎉 BUILD VERIFIED: Site structure matches requirements.');
} else {
    console.error('⚠️ BUILD FAILED: Some requirements are missing.');
    process.exit(1);
}
