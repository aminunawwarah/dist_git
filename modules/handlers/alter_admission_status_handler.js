const fs = require('fs');

function changeAdmissionStatus(req, res) {
    const { status, closingDate } = req.body;
    const data = { 
        isAdmitting: (status === 'In progress' ? true : false), 
        closingDate 
    };
    
    fs.writeFile('./tmp/admission_status.json', JSON.stringify(data, null, '\t'), (err) => {
        if (err) {
            throw new Error('Could not read the admission_status.json file.');
        }

        res.send(JSON.stringify({ updated: true }));
    });
}

module.exports = { changeAdmissionStatus }