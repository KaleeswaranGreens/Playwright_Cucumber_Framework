import { expect } from "@playwright/test";
import { BaseClass } from "../BaseClass/BaseClass.js";

export class SearchHotelPage extends BaseClass {
    constructor(browser , context , page) {
        super(browser , context , page)
        this.userName = "#username_show"
        this.ddLocation = "#location"
        this.NoOfRooms = "#room_nos"
        this.checkINDate = "#datepick_in"
        this.checkOuTDate = "#datepick_out"
        this.adult_room = "#adult_room"
        this.btnSearch = "#Submit"
    }
    //verify the user name in search Page 
    async searchHotel(){
        expect(await this.elementValue(this.userName)).toContain("Hello KaleeswaranKaran!")
        console.log("===User Name is Verified===")
    }
    //to enter the hotel details for book hotel 
    async searchHotelField(location , noOfRooms , checkInDate , checkOutDate , adultPerRoom){
        await this.selectByLabel(this.ddLocation , location)
        await this.selectByLabel(this.NoOfRooms , noOfRooms)
        await this.elementFill(this.checkINDate , checkInDate)
        await this.elementFill(this.checkOuTDate , checkOutDate)
        await this.selectByLabel(this.adult_room , adultPerRoom)
        await this.elementClick(this.btnSearch)
    }
    async returnToSearchPage() {
    await this.page.goBack();
    await this.page.locator(this.ddLocation).waitFor({
        state: "visible"
    });
}
}