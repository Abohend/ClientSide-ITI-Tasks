let createEmp = function (name, position, office, age, startDate){
    this.name = name,
    this.position = position,
    this.office = office, 
    this.age = age, 
    this.startDate = startDate
}

var emps = [
    new createEmp("Bob", "Designer", "London", 32, "2021-03-10"),
    new createEmp("Alice", "Developer", "New York", 28, "2022-01-15"),
    new createEmp("Diana", "QA", "Paris", 26, "2023-02-05"),
    new createEmp("Ethan", "Support", "Tokyo", 30, "2020-11-12"),
    new createEmp("Charlie", "Manager", "Berlin", 40, "2019-07-23"),
    new createEmp("Fiona", "HR", "Sydney", 35, "2018-09-30"),
    new createEmp("Hannah", "Designer", "San Francisco", 27, "2021-12-01"),
    new createEmp("Ivan", "Manager", "Moscow", 45, "2017-04-14"),
    new createEmp("George", "Developer", "Toronto", 29, "2022-06-18"),
    new createEmp("Julia", "QA", "Dubai", 31, "2020-08-21")
];

function renderTable(data) {
    const tbody = document.getElementById("table-body");
    tbody.innerHTML = "";
    data.forEach(emp => tbody.innerHTML += `<tr>
            <td>${emp.name}</td>
            <td>${emp.position}</td>
            <td>${emp.office}</td>
            <td>${emp.age}</td>
            <td>${emp.startDate}</td>
        </tr>`);
}

function sortby(field, type = "string", asc = true) {
    emps.sort((a, b) => {
        if (type === "number")
        {
            return asc ? a[field] - b[field] : b[field] - a[field];
        }
        else if (type === "string")
        {
            return asc
                ? a[field].toLowerCase().localeCompare(b[field].toLowerCase())
                : b[field].toLowerCase().localeCompare(a[field].toLowerCase());
        }
        else if (type === "date")
        {
            return asc
                ? new Date(a[field]) - new Date(b[field])
                : new Date(b[field]) - new Date(a[field]);
        }
    });

    renderTable(emps);
}

renderTable(emps);