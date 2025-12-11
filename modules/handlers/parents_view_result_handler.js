const fs = require('fs');

function sendResults(req, res) {
    const { studentName, examinationYear, examinationTerm } = req.body;
    const { allowAccess } = JSON.parse(fs.readFileSync('./db/temp/parents_srms_access.json'));
    const allStudents = JSON.parse(fs.readFileSync('./db/classes/students.json'));
    const [currentStudent] = allStudents.filter(student => student.studentName === studentName);

    if (!allowAccess) {
        res.send(JSON.stringify({ success: 'Access Denied', text: 'Sorry, your access to examination results is denied right now.', resultData: null }));
        return;
    }

    if(!fs.existsSync(`./db/results/${studentName}/${studentName}_${examinationYear}_${examinationTerm}.json`)) {
        res.send(JSON.stringify({ success: 'Result Unavailable', text: 'The result you\'re looking for is unavailable.', resultData: null }));
        return;
    }

    if (!currentStudent) {
        res.send(JSON.stringify({ success: 'Student Unavailable', text: 'You cannot view the examination results of unavailable students.', resultData: null }));
        return;
    }

    const { parentName } = currentStudent;

    if (!fs.existsSync(`./db/users/parents/${parentName}/${examinationYear}_${examinationTerm}_receipts.json`)) {
        res.send(JSON.stringify({ success: 'Unsettled Fees', text: 'The result cannot be obtained because the school fees information of the child is unavailable.', resultData: null }));
        return;
    }
    const receipts = JSON.parse(fs.readFileSync(`./db/users/parents/${parentName}/${examinationYear}_${examinationTerm}_receipts.json`));
    const [studentReceipt] = receipts.filter(receipt => receipt.studentName === studentName);

    if (!studentReceipt) {
        res.send(JSON.stringify({ success: 'Unsettled Fees', text: 'The result cannot be obtained because the school fees information of the child is unavailable.', resultData: null }));
        return;
    }

    if (studentReceipt.payment !== 'Complete Payment') {
        res.send(JSON.stringify({ success: 'Unsettled Fees', text: 'The result cannot be obtained because the school fees of the child for the term is not complete.', resultData: null }));
        return;
    }

    const currentStudentResult = JSON.parse(fs.readFileSync(`./db/results/${studentName}/${studentName}_${examinationYear}_${examinationTerm}.json`)); 
    res.send(JSON.stringify({ success: '', text: '', resultData: currentStudentResult }));
}

module.exports = { sendResults }