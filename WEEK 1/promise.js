const fs = require('fs');

function readFilePromise()
{
    return new Promise(function (resolve)
{
    fs.readFile("WEEK 1\\a.txt","utf-8",function (err,data)
    {
        resolve(data);
    })
})
}
function try1(data)
{
    console.log(data);
}
async function main()
{
    let x= await readFilePromise(try1);
    console.log(x);
}
main();
