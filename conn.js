const mysql = require("mysql2");
const util = require("util");

const conn = mysql.createConnection({
    host:"bhcizuxmqkrob3rexsht-mysql.services.clever-cloud.com",
    user:"umvozslgiyrzoimy",
    password:"GLwvg3ruD8K9MkDQ5O8D",
    database:"bhcizuxmqkrob3rexsht"
});

const exe = util.promisify(conn.query).bind(conn);


module.exports = exe;
