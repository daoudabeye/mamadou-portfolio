const fs = require('fs');
let pdf = require('pdf-parse');

// Handle ESM default export in CJS if applicable
if (typeof pdf !== 'function' && pdf.default) {
    pdf = pdf.default;
}

const dataBuffer = fs.readFileSync('CV-MB.pdf');

if (typeof pdf !== 'function') {
    console.log("pdf-parse did not export a function. Exports:", pdf);
} else {
    pdf(dataBuffer).then(function (data) {
        console.log("--- START CV TEXT ---");
        console.log(data.text);
        console.log("--- END CV TEXT ---");
    }).catch(function (error) {
        console.error("Error parsing PDF:", error);
    });
}
