const fs = require('fs');
const path = require('path');

const filesToProcess = [
    'index.html',
    'pages/properties.html',
    'pages/property-detail.html',
    'pages/contact.html',
    'pages/about.html'
];

filesToProcess.forEach(file => {
    const filePath = path.join(__dirname, file);
    if (!fs.existsSync(filePath)) return;

    let content = fs.readFileSync(filePath, 'utf8');

    // We replace exactly the phrases known from grep:
    content = content.replace(/max-w-7xl mx-auto px-6/g, 'max-w-7xl mx-auto px-[80px]');
    content = content.replace(/bg-white shadow-md px-6/g, 'bg-white shadow-md px-[80px]');
    content = content.replace(/max-w-4xl mx-auto px-6/g, 'max-w-4xl mx-auto px-[80px]');
    content = content.replace(/max-w-2xl mx-auto px-6/g, 'max-w-2xl mx-auto px-[80px]');
    content = content.replace(/mx-auto px-6 -mb/g, 'mx-auto px-[80px] -mb');
    content = content.replace(/mx-auto px-6 -mt/g, 'mx-auto px-[80px] -mt');
    content = content.replace(/px-6 grid grid-cols-2/g, 'px-[80px] grid grid-cols-2');
    content = content.replace(/mx-auto w-full px-6/g, 'mx-auto w-full px-[80px]');
    content = content.replace(/mx-auto px-6 relative/g, 'mx-auto px-[80px] relative');
    content = content.replace(/mx-auto px-6 grid/g, 'mx-auto px-[80px] grid');
    content = content.replace(/mx-auto px-6 flex/g, 'mx-auto px-[80px] flex');
    content = content.replace(/mx-auto px-6 py-6/g, 'mx-auto px-[80px] py-6');
    content = content.replace(/mx-auto px-6"/g, 'mx-auto px-[80px]"');

    // Also catch some stray ones
    content = content.replace(/mx-auto px-6 /g, 'mx-auto px-[80px] ');

    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Processed ${filePath}`);
});
