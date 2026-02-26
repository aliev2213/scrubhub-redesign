const fs = require('fs');
['triage.html', 'js/triage.js', 'css/triage.css'].forEach(f => { try { fs.unlinkSync(f); console.log('deleted ' + f); } catch (e) { } });

let proHtml = '';
try {
    proHtml = fs.readFileSync('pro.html', 'utf8');
} catch (e) {
    console.error('pro.html not found, maybe already renamed.');
    proHtml = fs.readFileSync('index.html', 'utf8');
}

proHtml = proHtml.replace(/href="pro\.html"/g, 'href="index.html"').replace(/<a href="triage\.html" class="btn-patient-mode">.*?<\/a>/g, '');
fs.writeFileSync('index.html', proHtml);
console.log('updated index.html');

try { fs.unlinkSync('pro.html'); } catch (e) { }

const files = fs.readdirSync('.').filter(f => f.endsWith('.html') && f !== 'index.html');
files.forEach(f => {
    let cnt = fs.readFileSync(f, 'utf8');
    cnt = cnt.replace(/href="pro\.html"/g, 'href="index.html"').replace(/<a href="triage\.html" class="btn-patient-mode">.*?<\/a>/g, '');
    fs.writeFileSync(f, cnt);
    console.log('updated ' + f);
});
