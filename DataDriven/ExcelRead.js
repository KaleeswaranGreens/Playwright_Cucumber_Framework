import XLSX from 'xlsx'

//File Path 
const filePath = "E:/LoginFunctionTestDatas.xlsx"

//to read the file path 
const workBook = XLSX.readFile(filePath)

//to get all the Sheets 
const sheets = workBook.SheetNames
console.log("Sheet Name : ",sheets)

//to get the Sheet 
const workSheet = workBook.Sheets[sheets[0]]

//Convert the Sheet to JSON 
const jsonData = XLSX.utils.sheet_to_json(workSheet)
console.log(jsonData)
console.log(jsonData[0]) //to get the particular data

//to get the data[iteration]
console.log("====Iteration====")
for (const x of jsonData) {
    console.log(x) //--> to print object one by one  
    //console.log(x.username) --> to print only the keys(property) from the object
    //console.log(x.password) --> to print only the values from the object
    
}

