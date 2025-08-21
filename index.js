// Problem 1: Reverse a String
function reverseString(str) {
    let reversed = '';
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return reversed;
}

// console.log(reverseString('hello'))


// Problem 2: Count Vowels in a String
function countVowels(str) {
    let count = 0;
    const vowels = 'aeiouAEIOU';
    for (let char of str) {
        if (vowels.includes(char)) count++;
    }
    return count;
}

// console.log(countVowels('hello'));


// Problem 3: Check for Palindrome
function isPalindrome(str) {
    str = str.toLowerCase();
    let reversed = '';
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return str === reversed;
}

// console.log(isPalindrome('hello'));


// Problem 4: Find the Maximum Number
function findMax(arr) {
    let max = arr[0];
    for (let num of arr) {
        if (num > max) max = num;
    }
    return max;
}

// console.log(findMax([1, 2, 3, 4]));

// Problem 5: Remove Duplicates from an Array
function removeDuplicates(arr) {
    const uniqueArr = [];
    for (let num of arr) {
        if (!uniqueArr.includes(num)) {
            uniqueArr.push(num);
        }
    }
    return uniqueArr;
}

// console.log(removeDuplicates([1,2,3,4,5,4,5]));


// Problem 6: Sum of All Numbers in an Array
function sumArray(arr) {
    let sum = 0;
    for (let num of arr) {
        sum += num;
    }
    return sum;
}
// console.log(sumArray([1,2,3,4]));

// Problem 7: Find Even Numbers in an Array
function findEvenNumbers(arr) {
    const evens = [];
    for (let num of arr) {
        if (num % 2 === 0) evens.push(num);
    }
    return evens;
}
// console.log(findEvenNumbers([1,2,3,4]));


// Problem 8: Capitalize First Letter of Each Word
function capitalizeWords(str) {
    const words = str.split(' ');
    for (let i = 0; i < words.length; i++) {
        words[i] = words[i][0].toUpperCase() + words[i].slice(1);
    }
    return words.join(' ');
}

// console.log(capitalizeWords('hello'));


// Problem 9: Find the Factorial of a Number
function factorial(n) {
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}
// console.log(factorial(4))


// Problem 10: PingPong Challenge
function pingPong() {
    for (let i = 1; i <= 20; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            console.log("PingPong");
        } else if (i % 3 === 0) {
            console.log("Ping");
        } else if (i % 5 === 0) {
            console.log("Pong");
        } else {
            console.log(i);
        }
    }
}
// pingPong()