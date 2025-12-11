const fs = require('fs');

function deleteFile(req, res) {
    const { fileType, fileName } = req.body

    switch (fileType) {
        case 'JS':
            deleteJS(fileName, res);
            break;
        case 'CSS':
            deleteCSS(fileName, res);
            break;
        case 'EJS':
            deleteEJS(fileName, res);
            break;
        case 'Module':
            deleteModule(fileName, res);
            break;
        case 'Image':
            deleteImage(fileName, res);
            break;
    }
}

function fileExists(location) {
    if (!fs.existsSync(location)) {
        return false;
    }

    return true;
}

function deleteJS(fileName, res) {
    const exists = fileExists(`./rsc/js/${fileName}`);

    if (!exists) {
        res.send(JSON.stringify({ deleted: false }));
        return;
    }

    fs.unlinkSync(`./rsc/js/${fileName}`);
    res.send(JSON.stringify({ deleted: true }));
}

function deleteCSS(fileName, res) {
    const exists = fileExists(`./rsc/css/${fileName}`);

    if (!exists) {
        res.send(JSON.stringify({ deleted: false }));
        return;
    }

    fs.unlinkSync(`./rsc/css/${fileName}`);
    res.send(JSON.stringify({ deleted: true }));
}

function deleteEJS(fileName, res) {
    const exists = fileExists(`./views/${fileName}`);

    if (!exists) {
        res.send(JSON.stringify({ deleted: false }));
        return;
    }

    fs.unlinkSync(`./views/${fileName}`);
    res.send(JSON.stringify({ deleted: true }));
}

function deleteModule(fileName, res) {
    const exists = fileExists(`./modules/handlers/${fileName}`);

    if (!exists) {
        res.send(JSON.stringify({ deleted: false }));
        return;
    }

    fs.unlinkSync(`./modules/handlers/${fileName}`);
    res.send(JSON.stringify({ deleted: true }));
}

function deleteImage(fileName, res) {
    const exists = fileExists(`./rsc/img/${fileName}`);

    if (!exists) {
        res.send(JSON.stringify({ deleted: false }));
        return;
    }

    fs.unlinkSync(`./rsc/img/${fileName}`);
    res.send(JSON.stringify({ deleted: true }));
}

module.exports = { deleteFile };