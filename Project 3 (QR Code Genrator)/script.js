
const input = document.getElementById("input");
const btn = document.getElementById("btn");

// const barBtn = document.getElementById("bar-btn");
// const barCodeInput = document.getElementById("bar-code-input");

const img = document.getElementById("img");
// const barImg = document.getElementById("bar-img");

const download = document.getElementById("download");
// const barDownload = document.getElementById("bar-download");

btn.addEventListener("click", () => {
        //  alert("hello");
        img.classList.remove("img");
        download.classList.remove("download");
        img.src = "https://quickchart.io/qr?text=" + input.value;
        const imgLink = img.src;
        download.href = imgLink;
});


// barBtn.addEventListener("click", () => {
//         JsBarcode("#barcode", barCodeInput.value, {
//     format: "code128",
//     displayValue: true,
//     fontSize: 24,
//     lineColor: "#000",
//   });
// })





let barInput = document.getElementById("bar-input");
let barBtn = document.getElementById("bar-btn");
const barAnker = document.getElementById("bar-anker");
const barCodeImg = document.getElementById("barcode-img");
const downloadImg = document.getElementById("download-img");

barBtn.addEventListener("click", () => {
        downloadImg.classList.remove("download-img");
        barCodeImg.classList.remove("bar-code-img")
        barAnker.classList.remove("download");
  JsBarcode("#barcode-img", barInput.value, {
    format: "code128",
    displayValue: true,
    fontSize: 24,
    lineColor: "#000",
  });
  const getSrc = document.getElementById("barcode-img").src;
  barAnker.href = getSrc;
});
window.onload = (event) => {
  barInput.value = "";
};