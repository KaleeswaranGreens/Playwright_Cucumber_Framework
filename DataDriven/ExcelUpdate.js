import XLSX from 'xlsx'

//File Path 
const filePath = "E:/LoginFunctionTestDatas.xlsx"

//Read the data from file 
const workBook = XLSX.readFile(filePath)

//get the Sheet 
const sheetName = workBook.SheetNames[0]
const workSheet = workBook.Sheets[sheetName]

//Convert the Sheet to JSON 
const jsonData = XLSX.utils.sheet_to_json(workSheet)
console.log("Before Update : ",jsonData)

//Update the value 
jsonData[1].username = "Ram"
jsonData[1].password = "Ram@123"

//Add new Data in Excel
jsonData.push({username : "Bala",password : "Bala@123"})
console.log("After Update : ",jsonData)

//Convert JSON to Sheet 
const updateWorkSheet = XLSX.utils.json_to_sheet(jsonData)

//Replace the old sheet with update sheet 
workBook.Sheets[sheetName] = updateWorkSheet

//Write the updated workBook 
XLSX.writeFile(workBook , filePath)
console.log("===Done With Updation===")
