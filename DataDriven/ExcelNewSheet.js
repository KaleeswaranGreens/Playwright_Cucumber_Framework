import XLSX from 'xlsx'

//File Path 
const filePath = "E:/LoginFunctionTestDatas.xlsx"

//Read the data from file 
const workBook = XLSX.readFile(filePath)

//Data for New Sheet 
const studentDetails = [
    {stdName: "Vijay" , stdId : 209},
    {stdName: "Kannan" , stdId : 210}
]

//Convert the JSOn to Sheet 
const newSheet = XLSX.utils.json_to_sheet(studentDetails)

//ADd new Sheet 
XLSX.utils.book_append_sheet(workBook , newSheet , "Student1")

//Save Work Book 
XLSX.writeFile(workBook , filePath)