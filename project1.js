// groccery price calculator
const dhania=23;
const bhindi=45.7;
const  muli=45.9;
let arr=[];
arr.push(dhania);
arr.push(muli),arr.unshift(bhindi);
let double_price=arr.map(function(price){
    return price*2
});
console.log(arr);
let bahut_megha=double_price.filter(function(price){
    if (price>46){
        return price
    };
});
console.log(bahut_megha);

let total_price=bahut_megha.reduce((acc,current_value)=>acc+current_value,0);
console.log(total_price);