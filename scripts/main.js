import { Employees } from "./Employees.js";
import { Customers } from "./CustomerList.js";

export const render = async () => {

    const container = document.querySelector(".mainContainer")

    let html = `
        ${await Employees()}
        ${await Customers()}
    `

    container.innerHTML = html

}

render()