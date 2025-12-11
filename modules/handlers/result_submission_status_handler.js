const fs = require('fs');

function changeSubmissionStatus(req, res) {
    const { staffClass, selectedOption } = req.body;
    const resultSubmissions = JSON.parse(fs.readFileSync('./db/results/submission-status.json'));
    
    for (var i = 0; i < resultSubmissions.length; i++) {
        if (resultSubmissions[i].className === staffClass) {
            resultSubmissions[i].status = selectedOption;
            break;
        }
    }

    fs.writeFileSync('./db/results/submission-status.json', JSON.stringify(resultSubmissions, null, '\t'));

    res.send(JSON.stringify({ changed: true }));
}

module.exports = { changeSubmissionStatus };