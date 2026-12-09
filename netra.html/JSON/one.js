
function getData() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Student Details Received");
        }, 2000);
    });
}

async function display() {
    console.log("Fetching Data...");

    let result = await getData();

    console.log(result);
    console.log("Program Completed");
}

display();