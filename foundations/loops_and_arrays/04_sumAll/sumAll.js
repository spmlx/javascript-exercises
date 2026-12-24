const sumAll = function(firstNum,lastNum) {
    if (Number.isInteger(firstNum) && Number.isInteger(lastNum) && firstNum > 0 && lastNum > 0){
       let newArr = [];

       for(let i=firstNum; i<=lastNum; i++ ){
        newArr.push(i);
       }

       let total= 0;

       for (let number of newArr){
        total +=number;
       }

        return total;
       
    }
    else{
        return `'ERROR'`;
    }

};

// Do not edit below this line
module.exports = sumAll;
