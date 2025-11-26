function reCursion(quantity, x = 1, y = 2, afterAdd = []){
    if (quantity <= 0) {
        return afterAdd;
    }
    afterAdd.push(x);
    return reCursion(quantity - 1, y, x + y, afterAdd);
}
const five = reCursion(5);
console.log('reCursion 5: ', five);
const ten = reCursion(10);
console.log('reCursion 10: ', ten);
const fifteen = reCursion(15);
console.log('reCursion 15: ', fifteen);
