const path = require('path')

function getPath(...segments) {
    return path.join(__dirname, '..', ...segments)
}

module.exports= getPath;