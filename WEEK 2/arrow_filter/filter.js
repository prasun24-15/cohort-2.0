let arr=[1,2,3,4,5]
function filter_(i)
{
    if(i%2==0) return true;
    else return false;
}
const newarr=arr.filter(filter_)
console.log(newarr)