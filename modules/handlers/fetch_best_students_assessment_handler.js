const fs = require('fs');

function fetchBestStudents(req, res) {
    const { fetchClass, fetchTerm, fetchSession, fetchType } = req.body;

    const classStudents = fs.readdirSync(`./db/classes/${fetchClass}`);
    const studentsInfo = [];
    const students = [];
    var available = true;

    if (classStudents.length < 1) {
        res.send(JSON.stringify({ available: false, submitted: false, students: null }));
        return;
    }

    for (var i = 0; i < classStudents.length; i++) {
        if (!fs.existsSync(`./db/assessments/${classStudents[i]}`)) {
            available = false;
            break;
        }
    }

    if (!available) {
        res.send(JSON.stringify({ available: true, submitted: false, students: null }));
        return;
    }

    for (var i = 0; i < classStudents.length; i++) {
        if (!fs.existsSync(`./db/assessments/${classStudents[i]}/${classStudents[i]}_${fetchTerm}_${fetchSession}_${fetchType}.json`)) {
            available = false;
            break;
        }

        studentsInfo[i] = JSON.parse(fs.readFileSync(`./db/assessments/${classStudents[i]}/${classStudents[i]}_${fetchTerm}_${fetchSession}_${fetchType}.json`));
    }

    if (!available) {
        res.send(JSON.stringify({ available: true, submitted: false, students: null }));
        return;
    }

    const sortedStudents = studentsInfo.sort((a, b) => b.total - a.total);

    for (var i = 0; i < (sortedStudents.length >= 3 ? 3 : sortedStudents.length); i++) {
        students[i] = sortedStudents[i];
    }
    
    res.send(JSON.stringify({ available: true, submitted: true, students }));
}

module.exports = { fetchBestStudents };