export const Customers = async () => {
    const employeeResponse = await fetch("http://localhost:8088/employees")
    const customerResponse = await fetch("http://localhost:8088/customers?_embed=employeeCustomers")
    const employees = employeeResponse.ok ? await employeeResponse.json() : []
    const customers = customerResponse.ok ? await customerResponse.json() : []

    console.log(employees)
    console.log(customers)

    let html = `<div class="customer">`


    customers.forEach((customer) => {

        html += `
        <header class="customer__name">
            <h1>${customer.name}</h1>
        </header>
        <section class="customer__employee">
            Has worked with the following.
            <ul>
                ${employees.filter(employee => 
            customer.employeeCustomers.some(rel => rel.employeeId === employee.id)
        ).map(empl => `<li>${empl.firstName + " " + empl.lastName}</li>`).join('')}
            </ul>
        </section>
    `})

    html += "</div>"

    return html

}