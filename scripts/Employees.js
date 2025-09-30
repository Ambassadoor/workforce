export const Employees = async () => {
    const employeeResponse = await fetch("http://localhost:8088/employees?_expand=computer&_expand=department&_expand=location&_embed=employeeCustomers")
    const customerResponse = await fetch("http://localhost:8088/customers")
    const employees = employeeResponse.ok ? await employeeResponse.json() : []
    const customers = customerResponse.ok ? await customerResponse.json() : []

    console.log(employees)
    console.log(customers)

    let html = `<div class="employee">`


    employees.forEach((employee) => {

        html += `
        <header class="employee__name">
            <h1>${employee.firstName + " " + employee.lastName}</h1>
        </header>
        <section class="employee__computer">
            Currently using a ${employee.computer.year + " " + employee.computer.model}
        </section>
        <section class="employee__department">
            Works in the ${employee.department.name} department
        </section>
        <section class="employee__location">
            Works at the ${employee.location.name} office
        </section>
        <section class="employee__customers">
            Has worked for the following customers.
            <ul>
                ${customers.filter(customer => 
            employee.employeeCustomers.some(rel => rel.customerId === customer.id)
        ).map(cust => `<li>${cust.name}</li>`).join('')}
            </ul>
        </section>
    `})

    html += "</div>"

    return html

}