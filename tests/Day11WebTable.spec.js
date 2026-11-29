import {test} from '@playwright/test'

test('webTable' , async({page})=>{
    await page.goto("https://www.w3schools.com/html/html_tables.asp")

    //to find the locator --> customer table
    const table = page.locator("#customers")

    //to find the locator --> Rows
    const tableRow= table.locator("tr")
    console.log("Table Row Count : ",await tableRow.count())

    //to find the locator --> Table Head/Column 
    const tableHead = tableRow.locator("th")
    console.log("Table Column Count : ",await tableHead.count())
})

test('tableRow' ,async({page})=>{
    await page.goto("https://www.w3schools.com/html/html_tables.asp")

    //to find the locator --> customer table
    const table = page.locator("#customers")

    //to find the locator --> Rows
    const tableRow= table.locator("tr")

    for (let i = 0; i<await tableRow.count(); i++) {
        const tRow = tableRow.nth(i)
        console.log(await tRow.textContent())
    }

    console.log("===============")
    const tZero = tableRow.nth(0)
    console.log(await tZero.textContent())

})

test('tableHead', async({page})=>{
    await page.goto("https://www.w3schools.com/html/html_tables.asp")

    //to find the locator --> customer table
    const table = page.locator("#customers")

    //to find the locator --> Rows
    const tableRow= table.locator("tr")
    
    //to iterate the row one by one 
    for (let i = 0; i <await tableRow.count(); i++) {
       const tRow =  tableRow.nth(i)
        //to find the locator --> heading
        const tableHeading = tRow.locator('th')
        //to iterate the heading one by one 
        for (let j = 0; j <await tableHeading.count(); j++) {
            //to get the heading 
            const tHead = tableHeading.nth(j)
            console.log(await tHead.textContent())
        }
    }
})

test('tableData' , async({page})=>{
    await page.goto("https://www.w3schools.com/html/html_tables.asp")

    //to find the locator --> customer table
    const table = page.locator("#customers")

    const tableRow = table.locator("tr")

   //to get the first row from the table 
   const firstRow = tableRow.first()
   console.log(await firstRow.textContent())

    //to get the last row from the table 
   const lastRow = tableRow.last()
   console.log(await lastRow.textContent())

   //to get the particular row 
   const filterText = tableRow.filter({hasText: "Roland Mendel"})
   console.log(await filterText.textContent())



})

test('datas' , async({page})=>{
    await page.goto("https://www.w3schools.com/html/html_tables.asp")

     const datas = await page.locator("#customers").locator("tr").nth(2).locator("td").nth(2).textContent()
        console.log(datas)
    })