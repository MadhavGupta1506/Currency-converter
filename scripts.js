const URL =
  "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/";

// let dropdown = document.querySelectorAll(".dropdown-selector");
// let button = document.querySelector("button");
// button.addEventListener("click", async (evt) => {
//   evt.preventDefault();
//   let amount = document.querySelector(".amount");
//   let amountVal = amount.value;
//   if (amountVal === "" || amountVal < 1) {
//     amountVal = 1;
//     amount.value=amountVal;
//   }
//   let conversion = document.querySelector(".converted");
// let from = dropdown[0].value.toLowerCase();
// let response=await fetch(URL+from+".json");
// let conversionList=await response.json()
// let to=dropdown[1].value.toLowerCase();
// conversionList=conversionList[from]
// conversion.innerText=amountVal*conversionList[to]

// });

// for (let s of dropdown) {
//   for (let country in countryList) {
//     let option = document.createElement("option");
//     option.innerText = country;
//     option.value = country;

//     if (s.name === "from" && country === "INR") {
//       option.selected = "selected";
//     } else if (s.name === "to" && country === "USD") {
//       option.selected = "selected";
//     }
//     s.append(option);
//   }
//   s.addEventListener("change", (evt) => {
//     updateFlag(evt.target);
//   });
// }

// function updateFlag(element) {
//   let country = element.value;
//   let curr = countryList[country];
//   let image = element.parentElement.querySelector("img");

//   image.src = `https://flagsapi.com/${curr}/flat/64.png`;
// }

let dropdown = $(".dropdown-selector");
dropdown.each(function () {
  const select = $(this);
  $.each(countryList, (curr) => {
    $("<option>", {
      text: curr,
      value: curr,
      selected:(select.attr("name") == "from" && curr == "INR")||("selected", select.attr("name") == "to" && curr == "USD")
    }).appendTo(select);
  });
});

$(".dropdown-selector").on("change", function () {
  const curr = countryList[this.value];
  $(this)
    .parent()
    .find("img")
    .attr("src", `https://flagsapi.com/${curr}/flat/64.png`);
});

let button = $("button");
button.on("click", (e) => {
  e.preventDefault();
  amount = $(".amount");
  let from = dropdown[0].value.toLowerCase();
  let to = dropdown[1].value.toLowerCase();
  let amountVal = amount.val();
  if (amountVal === "" || amountVal < 1) {
    amountVal = 1;
    amount.val(amountVal);
  }

  $.get(URL + from + ".json", function (data) {
    const exchangeRateList = data[from];
    $(".converted").html(
      `${amountVal} ${from.toUpperCase()} = ${
        exchangeRateList[to] * amountVal
      } ${to.toUpperCase()}`
    );
  });
});

$(".fa-solid").on("click",()=>{
    let from = dropdown.eq(0)
    let to = dropdown.eq(1)
    let temp = from.val();
    from.val(to.val());
    to.val(temp);
    from.trigger("change");
    to.trigger("change");
})