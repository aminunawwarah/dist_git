const fs = require('fs');

function assignPositions(studentClass, term, year) {
    const classStudents = fs.readdirSync(`./db/classes/${studentClass}`);
    const results = [];
    var sortedResults = [];

    for (var i = 0; i < classStudents.length; i++) {
        if (!fs.existsSync(`./db/results/${classStudents[i]}/${classStudents[i]}_${year}_${term}.json`)) {
            continue;
        } else {
            results[i] = JSON.parse(fs.readFileSync(`./db/results/${classStudents[i]}/${classStudents[i]}_${year}_${term}.json`));
            results[i].numberOfStudents = classStudents.length;
        }
    }

    if (results.length < 1) {
        return;
    }

    sortedResults = results.sort((a, b) => b.total - a.total);
    sortedResults.forEach((result, index) => {
        result.position = index + 1;
        fs.writeFileSync(`./db/results/${result.studentName}/${result.studentName}_${year}_${term}.json`, JSON.stringify(result, null, '\t'));
    });
}

module.exports = { assignPositions };