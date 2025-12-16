const fs = require('fs');
const pdfParse = require('pdf-parse');

const pdfPath = 'c:\\Users\\baisa\\Downloads\\abc resume.pdf';

fs.readFile(pdfPath, (err, data) => {
  if (err) {
    console.error('Error reading PDF:', err);
    return;
  }

  pdfParse(data).then((data) => {
    console.log(data.text);
  }).catch((err) => {
    console.error('Error parsing PDF:', err);
  });
});