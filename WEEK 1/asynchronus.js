const { readFile } = require("fs");

readFile("WEEK 1\\a.txt", "utf-8", function (err, data) {
    if (err) {
        console.error(err);
        return;
    }
    console.log(data);
});
