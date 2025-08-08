function generateNumber() {
    const min = Math.ceil(document.querySelector("#input-min").value)
    const max = Math.floor(document.querySelector("#input-max").value)
    const result = document.getElementById("result")

    result.value = Math.floor(Math.random() * (max - min + 1)) + min
}