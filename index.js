// Задание 1

// let arr = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 'd', null, 'e'];
// let countEven = 0;
// let countOdd = 0;
// let countOther = 0;

// function FunctionCycleNumbers() {
//     for (let i = 0; i < arr.length; i++) {
//         if ((arr[i] === 0) || (typeof (arr[i]) != 'number')) {
//             countOther++;
//         } else {
//             if (arr[i] % 2 === 0) {
//                 countEven++;
//             } else {
//                 countOdd++;
//             }
//         }
//     }

//     console.log("Even is " + countEven);
//     console.log("Odd is " + countOdd);
//     console.log("Other is " + countOther);

// }

// FunctionCycleNumbers();

// Задание 2

// function isPrimeNumber(num) {  
//     // Проверяем, не превышает ли число 1000  
//     if (num > 1000) {  
//         return "данные неверны";  
//     }  

//     // Обрабатываем особые случаи  
//     if (num === 0 || num === 1) {  
//         return "Число не является простым";  
//     }  

//     // Проверяем делимость числа  
//     for (let i = 2; i <= Math.sqrt(num); i++) {  
//         if (num % i === 0) {  
//             return "Число не является простым";  
//         }  
//     }  

//     return "Число является простым";  
// }  

// console.log(isPrimeNumber(/*аргумент, само число*/));


// Задание 3 

// function func (numb1) {
//     return function (numb2) {
//         return numb1 + numb2
//     }
// }

// let funcSum = func(10)

// console.log(funcSum(20))

//задание 4

// function printNumbers(a, b) {  
//     if (a > b) {  
//         console.log('Первое число должно быть меньше второго');  
//         return;  
//     }  

//     let current = a;  
      
//     const interval = setInterval(() => {  
//         console.log(current);  

//         current++;  

//         if (current > b) {  
//             clearInterval(interval);  
//         }  
//     }, 1000);
// }  
// printNumbers(5, 15);  

//задание 5 

// const power = (x, n) => {  
//     let result = 1;  
//     for (let i = 0; i < n; i++) {  
//         result *= x;  
//     }  
//     return result;  
// };  
  

// console.log(power(2, 4));  



