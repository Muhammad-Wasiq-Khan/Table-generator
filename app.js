var num = +prompt("Enter a Number for Table")
var rep = +prompt("Enter the number of how many times")

if ((!isNaN(num) && num != 0) && rep != 0) {
    for (i = 1; i <= rep; i++) {
        // console.log(num, "X", i, "=", num * i)
        alert(num + " X " + i + " = " + num * i)
    }
} else if (num === 0 || rep === 0) {
    alert("Cannot Multiply by 0")
}
else {
    alert("Please enter a number!")
}

