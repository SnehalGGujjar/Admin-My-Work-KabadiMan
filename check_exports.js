const fs = require('fs');
const path = require('path');

function checkDir(dir) {
    let missingFiles = [];
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            missingFiles = missingFiles.concat(checkDir(fullPath));
        } else if (fullPath.endsWith('.tsx')) {
            const content = fs.readFileSync(fullPath, 'utf8');
            if (!content.includes('export default')) {
                missingFiles.push(fullPath);
            }
        }
    }
    return missingFiles;
}

const userMissing = checkDir('d:/kabadiman/apps/user/app');
const partnerMissing = checkDir('d:/kabadiman/apps/partner/app');

console.log("USER MISSING:");
console.log(userMissing);
console.log("PARTNER MISSING:");
console.log(partnerMissing);
