function sum(a,b,fntoCall)
{
    let c=a+b;
    fntoCall(c);
}
function displayResult(result)
{
    console.log("The sum of two numbers is " + result);
}
sum(1,2,displayResult);