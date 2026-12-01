export {};
// ### 1️⃣ Types & Variables
// - Create a `type` called `ItemID` that accepts either a `number` or a `string`.
// - Create a union type `ItemCategory` containing `"electronics"`, `"books"`, and `"personal"`.
// - Create an enum `ItemStatus` containing `Lost`, `Found`, and `Returned`.
// - Create variables using explicit type annotations and type inference.

type ItemID = number | string;

type ItemCategory = "electronics" | "books" | "personal";

enum ItemStatus { 
    Lost= "Lost",
    Found = "Found",
    Returned = "Returned"
};



// ### 2️⃣ Interfaces & Objects
// Create an interface `LostItem` containing:
// - `id`
// - `name`
// - `category`
// - `status`
// - `description` (optional)
// - `reportedAt` (readonly)

// Create at least 2 lost items using this interface.


interface LostItem{
    id: ItemID;
    name: string;
    category: ItemCategory;
    status: ItemStatus;
    description?: string;
    readonly reportedAt: Date;  
}


const lostItem1: LostItem = {
    id: 1,

    name: "item1",
    category: "books",
    status: ItemStatus.Lost,
    reportedAt: new Date(),
}

const lostItem2: LostItem = {
    id: "2",
    name: "item2",
    category: "electronics",
    status: ItemStatus.Found,
    description: "desc",
    reportedAt: new Date(),
}

// ### 3️⃣ Functions
// Write a function `reportItem()` that:
// - Accepts an item name, category, and ID.
// - Has a default value for the item's status.
// - Returns a `LostItem`.

// Write another function `findItem()` that accepts an array of items and an ID, and returns the matching item or `undefined`.

function reportItem(itemName: string, category: ItemCategory,id: ItemID,status: ItemStatus=ItemStatus.Lost): LostItem{
    return {
        id,
        name: itemName,
        category,
        status,
        reportedAt: new Date(), 
    };
}

function findItem(items: LostItem[],id: ItemID): LostItem | undefined{
    return items.find((item) => item.id === id)
}

// ### 4️⃣ Arrays & Tuples
// - Create an array containing the reported items.
// - Create a tuple called `location` containing a building name and a room number.
// - Log the location of the lost item.

const reportedItems: LostItem[] =[lostItem1,lostItem2]; 
const location: [string,number] = ["3abaseya",12];
console.log(location[0],location[1]);


// ### 5️⃣ Union Types & Type Narrowing
// Some students report their IDs in different formats.

// - Create a function that accepts an `ItemID`.
// - Use a type guard to check whether the ID is a number or a string.
// - Handle both cases correctly.

function thatAcceptsAnItemID(itemId: ItemID){
    if(typeof itemId === 'string'){
        console.log("ID is a string");
    }
    if(typeof itemId === 'number'){
        console.log("ID is a number");
    }
}

// ### 6️⃣ Generics
// Create a generic function called `wrapInResponse<T>()` that takes any value and returns an object containing:
// - `success`
// - `data`

// Use it with a `LostItem` and an array of `LostItem`.


function wrapInResponse<T>(item: T): {success: boolean,data: T}{
    return {
        success: true,
        data: item,
    };
}

console.log(wrapInResponse(reportedItems));
console.log(wrapInResponse(lostItem1));


// ### 7️⃣ Utility Types
// The rescue team sometimes updates only part of an item's information.

// - Use `Partial<LostItem>` to create an update object.
// - Write a function that updates an existing item without replacing all its properties.
function updateLostItem(originalItem: LostItem,updatedInfo: Partial<LostItem>): LostItem{
    return {...originalItem,...updatedInfo};
}

// ### 8️⃣ Classes & Access Modifiers
// Create a class `RescueTeam` that:
// - Has a `readonly` team name.
// - Has a `private` array storing reported items.
// - Has a method to add a lost item.
// - Has a method to display all reported items.

class RescueTeam{
    readonly team_name: string;
    private lostItems: LostItem[] = [];

    constructor(team_name: string){
        this.team_name = team_name;
    }

    addLostItem(item: LostItem): void{
        this.lostItems = [...this.lostItems, item];
    }

    displayItems(): void{
        this.lostItems.forEach((item) => {
            console.log(item)
        })
    }
}



// ## 🎯 Bonus Challenge

// The rescue team receives unknown data from an external report.

// Create a variable of type `unknown`, then use **type guards** to safely check its type before using it.

