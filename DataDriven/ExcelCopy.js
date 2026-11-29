import XLSX from 'xlsx'

const filePath = "E:/LoginFunctionTestDatas.xlsx"

//Read the data from file 
const workBook = XLSX.readFile(filePath)

//get the Source Sheet 
const sheetName = workBook.SheetNames[0]
const workSheet = workBook.Sheets[sheetName]

//Convert the Sheet Data into JSON
const jsonData = XLSX.utils.sheet_to_json(workSheet)
console.log("Source Data:" , jsonData)

//Convert the JSON data into New Sheet 
const newSheet = XLSX.utils.json_to_sheet(jsonData)

//Assign data to Sheet 2
workBook.Sheets["Sheet2"] = newSheet

//Save File 
XLSX.writeFile(workBook , filePath)

console.log("====Data Copied====")