const fs = require('fs');

const files = [
    'index.html',
    'pages/properties.html',
    'pages/about.html',
    'pages/contact.html',
    'src/js/properties.js',
    'src/js/main.js'
];

files.forEach(file => {
    if (!fs.existsSync(file)) return;
    const content = fs.readFileSync(file, 'utf8');

    const aTags = content.match(/<a\s+[^>]*class="[^"]*hover[^"]*"[^>]*>/g) || [];
    const btnTags = content.match(/<button\s+[^>]*class="[^"]*"[^>]*>/g) || [];
    const imgs = content.match(/<img\s+[^>]*>/g) || [];

    if (aTags.length || btnTags.length || imgs.length) {
        console.log(`\n\n============= ${file} =============`);

        console.log('\n--- LINKS/BUTTONS ---');
        aTags.forEach(t => console.log(t));
        btnTags.forEach(t => console.log(t));

        console.log('\n--- IMAGES ---');
        imgs.forEach(t => console.log(t));
    }
});
