// app.ts
// Alright, so this is the basic template that every country object has to follow.
// A name, and a getInfo() function that puts info into some HTML element.
interface ICountry {
    name: string;
    getInfo(element: HTMLElement): HTMLElement;
}

// -------------------------------------------------------------
// Country classes
// -------------------------------------------------------------

// RainyCountry – holds how much rain a country gets each year.
class RainyCountry implements ICountry {
    name: string;
    rainLevel: number;

    constructor(name: string, rainLevel: number) {
        this.name = name;
        this.rainLevel = rainLevel;
    }

    // This takes any HTML element (<p>, <div>, etc), writes out the rain info,
    // and hands the element back.
    getInfo(element: HTMLElement): HTMLElement {
        element.innerText = `${this.name} has a rain level of ${this.rainLevel.toFixed(2)} inches.`;
        return element;
    }
}

// SnowyCountry – same idea, but with snow levels.
class SnowyCountry implements ICountry {
    name: string;
    snowLevel: number;

    constructor(name: string, snowLevel: number) {
        this.name = name;
        this.snowLevel = snowLevel;
    }

    getInfo(element: HTMLElement): HTMLElement {
        element.innerText = `${this.name} receives ${this.snowLevel.toFixed(2)} inches of snow annually.`;
        return element;
    }
}

// IslandCountry – stores total land area.
class IslandCountry implements ICountry {
    name: string;
    landSize: number;

    constructor(name: string, landSize: number) {
        this.name = name;
        this.landSize = landSize;
    }

    getInfo(element: HTMLElement): HTMLElement {
        element.innerText = `${this.name} has a total land size of ${this.landSize.toFixed(2)} square miles.`;
        return element;
    }
}

// -------------------------------------------------------------
// Sample data provided in the assignment
// -------------------------------------------------------------
const countries: ICountry[] = [
    new RainyCountry("United States", 28),
    new SnowyCountry("Norway", 20),
    new RainyCountry("Brazil", 40),
    new IslandCountry("Japan", 145937),
    new SnowyCountry("Sweden", 30),
    new IslandCountry("Australia", 2968464)
];

// -------------------------------------------------------------
// We'll store ONLY SnowyCountry objects in this list
// -------------------------------------------------------------
const snowyCountriesList: SnowyCountry[] = [];

// -------------------------------------------------------------
// Function that checks if a country is snowy or not
// Using a type predicate because TypeScript likes to be 100% sure
// -------------------------------------------------------------
function isSnowyCountry(country: ICountry): country is SnowyCountry {
    // If it has a "snowLevel" property, it's a SnowyCountry
    return "snowLevel" in country;
}

// Loop through the main countries list
// and filter the snowy ones into snowyCountriesList
countries.forEach(country => {
    if (isSnowyCountry(country)) {
        // This cast is safe because we already checked
        snowyCountriesList.push(country as SnowyCountry);
    }
});

// Calculate total snow across all snowy countries
const totalSnow = snowyCountriesList.reduce((sum, c) => sum + c.snowLevel, 0);

// -------------------------------------------------------------
// Rendering everything to the webpage
// -------------------------------------------------------------
const output = document.getElementById("output");

if (output) {

    // All Countries Section
    const allHeader = document.createElement("h2");
    allHeader.innerText = "All Countries";
    output.appendChild(allHeader);

    countries.forEach(country => {
        const p = document.createElement("p");
        output.appendChild(country.getInfo(p));
    });

    // Snowy Countries Section
    const snowHeader = document.createElement("h2");
    snowHeader.innerText = "Snowy Countries & Total Annual Snowfall";
    output.appendChild(snowHeader);

    snowyCountriesList.forEach(snowCountry => {
        const p = document.createElement("p");
        p.innerText = `${snowCountry.name} receives ${snowCountry.snowLevel.toFixed(2)} inches of snow annually.`;
        output.appendChild(p);
    });

    // Total snow:
    const totalSnowP = document.createElement("p");
    totalSnowP.innerText = `Total annual snow total (all snowy countries combined): ${totalSnow.toFixed(2)} inches.`;
    output.appendChild(totalSnowP);
}
