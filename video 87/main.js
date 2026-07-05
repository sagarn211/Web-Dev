const fs = require("fs")

console.log(fs)
console.log("stating")
// fs.writeFileSync("Sagar.txt", "Sagar is a good boy")

fs.writeFile("Sagar2.txt","Sagar is a good boy1", ()=>{
    console.log("done")
    fs.readFile("Sagar2.txt",(error,data)=>{
        console.log(error, data.toString())
    })
})

console.log("ending")