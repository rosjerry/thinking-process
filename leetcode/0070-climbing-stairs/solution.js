/**
 * @param {number} n
 * @return {number}
 */
var climbStairs = function(n) {
    
};

// js 123

/*
5
1)   1 + 1 + 1 + 1 + 1
2)   1 + 1 + 1 + 2
3)   1 + 1 + 2 + 1
4)   1 + 2 + 1 + 1
5)   2 + 1 + 1 + 1
6)   2 + 2 + 1
7)   2 + 1 + 2
8)   1 + 2 + 2


4
1)  1 + 1 + 1 + 1
2)  1 + 1 + 2
3)  1 + 2 + 1
4)  2 + 1 + 1
5)  2 + 2


 if you have n=6

 13 = 8 + 5 (5-s fibo qty + 4-s fibo qty)

 add previous number of 6 which is five to it's previous fibonacci sequence number.

 prevNum1 = n - 1 //5
*/ 