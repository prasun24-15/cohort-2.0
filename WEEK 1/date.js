const currentDate=new Date();
console.log(currentDate.getMonth()+1);
function currentTimePrint()
{
    console.log(new Date().getTime());
}
setInterval(currentTimePrint,1000);