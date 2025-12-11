const fs = require('fs');
const allSubjects = JSON.parse(fs.readFileSync('./db/subjects/subjects.json'));

function signinUser(req, res) {
    var { username } = req.body;

    username = username.toLowerCase();
    fs.readFile('./db/users/users.json', (err, content) => {
        if (err) {
            throw new Error('Cannot read the users.json file.');
        }

        const users = JSON.parse(content);
        const [currentUser] = users.filter(user => user.username === username);

        if (!currentUser) {
            res.render('404');
            return;
        }

        const userType = currentUser.type;

        switch(userType) {
            case 'parents':
                signinParent(username, res);
                break;
            case 'administrator':
                signinAdmin(res);
                break;
            case 'principal':
                signinPrincipal(res);
                break;
            case 'head teacher':
                signinHeadTeacher(res);
                break;
            case 'finance':
                signinFinance(res);
                break;
            case 'staff':
                signinStaff(username, res);
                break;
            case 'proprietor':
                signinProprietor(res);
                break;
        }
    });
}

function signinParent(parent, res) {
    if (!fs.existsSync(`./db/users/parents/${parent}`)) {
        res.render('home');
        return;
    }

    fs.readFile(`./db/users/parents/${parent}/children.json`, (err, content) => {
        if (err) {
            throw new Error('Could not read the children.json file.');
        }

        const children = JSON.parse(content);

        fs.readFile(`./db/users/parents/${parent}/messages.json`, (err, content) => {
            if (err) {
                throw new Error('Failed to read the messages.json file.');
            }

            const files = fs.readdirSync('./rsc/submissions/projects');
            const messages = JSON.parse(content);
            res.render('parent', { children, parent, messages, files });
        });
    });
}

function signinAdmin(res) {
    const examFiles = fs.readdirSync('./rsc/submissions/questions');
    const classes = fs.readdirSync('./db/classes');

    classes.pop();
    res.render('administrator', { examFiles, classes, allSubjects });
}

function signinPrincipal(res) {
    const examFiles = fs.readdirSync('./rsc/submissions/questions');
    const classes = fs.readdirSync('./db/classes');
    const messages = JSON.parse(fs.readFileSync('./db/users/principal/principal/messages.json'));
    const allUsers = JSON.parse(fs.readFileSync('./db/users/users.json'));
    const parents = fs.readdirSync('./db/users/parents');
    const staff = fs.readdirSync('./db/users/staff');
    const testStudentNames = fs.readdirSync('./db/assessments');
    const examinationStudentNames = fs.readdirSync('./db/results');

    var users = [];

    for (var i = 0; i < allUsers.length; i++) {
        if (allUsers[i].username === 'administrator') {
            continue;
        } else {
            users[i] = allUsers[i].username.toUpperCase();
        }
    }

    users = users.sort();
    classes.pop();
    res.render('principal', { examFiles, classes, messages, users, allSubjects, staff, parents, examinationStudentNames, testStudentNames });
}

function signinHeadTeacher(res) {
    const examFiles = fs.readdirSync('./rsc/submissions/questions');
    const messages = JSON.parse(fs.readFileSync('./db/users/head teacher/head teacher/messages.json'));
    const allUsers = JSON.parse(fs.readFileSync('./db/users/users.json'));
    const parents = fs.readdirSync('./db/users/parents');
    const testStudentNames = fs.readdirSync('./db/assessments');
    const examinationStudentNames = fs.readdirSync('./db/results');
    const classes = ['Basic 1', 'Basic 2', 'Basic 3', 'Basic 4', 'Basic 5', 'Nursery 1', 'Nursery 2', 'Pre-nursery'];

    var users = [];

    for (var i = 0; i < allUsers.length; i++) {
        if (allUsers[i].username === 'administrator') {
            continue;
        } else {
            users[i] = allUsers[i].username.toUpperCase();
        }
    }

    users = users.sort();
    res.render('head-teacher', { examFiles, classes, messages, users, allSubjects, parents, examinationStudentNames, testStudentNames });
}

function signinFinance(res) {
    fs.readFile('./db/users/finance/finance/messages.json', (err, content) => {
        if (err) {
            throw new Error('Could not read the messages.json file.')
        }

        const messages = JSON.parse(content);
        const students = JSON.parse(fs.readFileSync('./db/classes/students.json'));
        const receipts = fs.readdirSync('./rsc/submissions/receipts');
        const parents = fs.readdirSync('./db/users/parents');

        res.render('finance', { messages, receipts, parents, students });
    });
}

function signinStaff(username, res) {
    if (!fs.existsSync(`./db/users/staff/${username}`)) {
        res.render('home');
        return;
    }

    fs.readFile(`./db/users/staff/${username}/user_information.json`, (err, content) => {
        if (err) {
            throw new Error('There was an error the json file.');
        }

        const userInformation = JSON.parse(content);
        const staffClass = userInformation.staffClass;
        const classStudents = fs.readdirSync(`./db/classes/${staffClass}`);
        const classSubjects = JSON.parse(fs.readFileSync(`./db/subjects/${staffClass}.json`));

        fs.readFile(`./db/users/staff/${username}/messages.json`, (err, content) => {
            if (err) {
                throw new Error('Could not read the messages.json file.')
            }

            const messages = JSON.parse(content);
            res.render('teacher', { userInformation, messages, classStudents, staffClass, classSubjects });
        });
    });
}

function signinProprietor(res) {
    fs.readFile('./db/users/proprietor/proprietor/messages.json', (err, content) => {
        if (err) {
            throw new Error('Could not read the messages.json file.');
        }

        const messages = JSON.parse(content);
        const classes = fs.readdirSync('./db/classes');

        classes.pop();

        fs.readFile('./db/users/users.json', (err, content) => {
            if (err) {
                throw new Error('Could not read the users.json file.');
            }

            const users = JSON.parse(content);
            const staff = users.filter(user => user.type === 'staff');
            const parents = users.filter(user => user.type === 'parents');
            const examFiles = fs.readdirSync('./rsc/submissions/questions');
            const examinationStudentNames = fs.readdirSync('./db/results');
            const testStudentNames = fs.readdirSync('./db/assessments');

            res.render('proprietor', { messages, staff, parents, classes, examFiles, examinationStudentNames, testStudentNames });
        });
    });
}

module.exports = { signinUser };