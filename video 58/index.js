function nice(name) {
    console.log("Hey" + name +" you are nice!")
    console.log("Hey" + name +" you are good!")
    console.log("Hey" + name +" your tshirt is nice!")
    console.log("Hey" + name +" your course is good too!")
}

// nice("Sagar")
// nice("Rohan")

function sum(a ,b,c=3) {
    // console.log(a+b)
    return a+b+c
}

result1 =sum(3, 5)
result2 =sum(4, 6)
result3 =sum(7, 8)

console.log("The sum of these number is: ",result1)
console.log("The sum of these number is: ",result2)
console.log("The sum of these number is: ",result3)

const func1 =(x)=>{
    console.log("I am an arrow function" , x)
}

func1(34);
func1(66);
func1(84);