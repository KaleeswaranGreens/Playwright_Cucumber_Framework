import { When , Then } from "@cucumber/cucumber";
import { SearchHotelPage } from "../POM/SearchHotelPage.js";
import { getBase } from "../Hooks/Hooks.js";

When( "user enters ... and click on search button without header",{ timeout: 120000 },async function (dataTable) {
        const data = dataTable.raw();
        const searchPage = new SearchHotelPage(getBase().browser,getBase().context,getBase().page);

        for (let i = 0; i < data.length; i++) {
            const row = data[i];

            const location = row[0].trim();
            const noOfRoom = row[1].trim();
            const checkInDate = row[2].trim();
            const checkOutDate = row[3].trim();
            const adultsPerRoom = row[4].trim();

            console.log("Location:", location);
            console.log("NoOfRooms:", noOfRoom);

            await searchPage.searchHotelField(location,noOfRoom,checkInDate,checkOutDate,adultsPerRoom);

            if (i < data.length - 1) {
                await searchPage.returnToSearchPage();
            }
        }
    }
);
When("user enters ... and click on search button with header",{ timeout: 120000 },async function (dataTable) {

        const data = dataTable.hashes();

        const searchPage = new SearchHotelPage(getBase().browser,getBase().context,getBase().page);

        for (let i = 0; i < data.length; i++) {

            const row = data[i];

            const location = row.Location.trim();
            const noOfRooms = row.NoOfRoom.trim();
            const checkInDate = row.checkInDate.trim();
            const checkOutDate = row.checkOutDate.trim();
            const adultsPerRoom = row.adultsPerRoom.trim();

            console.log("Location:", location);
            console.log("NoOfRooms:", noOfRooms);
            console.log("CheckInDate:", checkInDate);
            console.log("CheckOutDate:", checkOutDate);
            console.log("AdultsPerRoom:", adultsPerRoom);

            await searchPage.searchHotelField(location,noOfRooms,checkInDate,checkOutDate,adultsPerRoom);

            // Return to the search form before processing the next row.
            if (i < data.length - 1) {
                await searchPage.returnToSearchPage();
            }
        }
    }
);
