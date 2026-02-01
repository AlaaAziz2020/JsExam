
var globalCountry = document.getElementById("global-country");
var selectedFlag = document.getElementById("selected-country-flag");
var globalCity = document.getElementById("global-city");
var globalYear =document.getElementById("global-year");
var countryName = document.getElementById("selected-country-name");
var cityName = document.getElementById("selected-city-name");
var countryInfo =document.getElementById("dashboard-country-info");
var noCards = document.getElementById("country-info-placeholder");

var noHolidaysCards = document.getElementById("empty-state");
var noEventsCards = document.getElementById("events-empty-state");
var noWeatherCards = document.getElementById("weather-empty-state");

var noLongWeekendsCards = document.getElementById("lw-empty-state")
var plansContent = document.getElementById("plans-content");
var noPlans = document.getElementById("empty-content-state");

var holidaysContent = document.getElementById("holidays-content");
var eventsContent = document.getElementById("events-content");
var weatherContent = document.getElementById("weather-content");
var longWeekendsContent = document.getElementById("lw-content");
const tempValue = document.querySelector(".temp-value");
// const tempUnit = document.querySelector(".temp-unit");
const weatherFeels = document.querySelector(".weather-feels");
const weatherCondition = document.querySelector(".weather-condition");

const windDetailValue = document.querySelector(".wind .detail-value");
const humidityDetailValue = document.querySelector(".humidity .detail-value");
const currentHolidaySelectionBadge = document.getElementById("current-holiday-selection-badge");
const currentSelectionBadge = document.getElementById("current-event-selection-badge");
const currentWeatherSelectionBadge = document.getElementById("current-weather-selection-badge");
const currentLongWeakendsSelectionBadge =document.getElementById("current-longweekends-selection-badge");
  const currentSunTimesSelectionBadge =document.getElementById("current-suntimes-selection-badge");
const planCount= document.getElementById("stat-saved");
   var exploreBtn = document.getElementById("global-search-btn");
   const currencyFrom = document.getElementById("currency-from");
const currencyTo = document.getElementById("currency-to");
  const amount = document.getElementById("currency-amount");
const currencyConvertContent = document.getElementById("currency-convert-content");
const sunTimesContent = document.getElementById("sun-times-content");
const amountInput = document.getElementById("currency-amount");

const convertBtn = document.getElementById("convert-btn");
const fromSelect = document.getElementById("currency-from");
const toSelect = document.getElementById("currency-to");
const resultContainer = document.getElementById("currency-convert-content");

var planList = JSON.parse(localStorage.getItem("planList")) || [];
  const allPl = document.getElementById("count-all");
  const holidayPl = document.getElementById("count-holidays");
  const eventPl  = document.getElementById("count-events");
  const lwPl  = document.getElementById("count-longweekends");



// displayPlans(planList);
// updatePlansCount();



// var officialName = document.querySelector("#official-name");
// var regionValue = document.querySelector("#region")
 var officialName = "";
 var regionValue = "";
  var subRegion = "";
  var globalPopulation="";
  var globalArea = "";
  var globalLanguage="";
  var globalLat = "";
var globalLon = "";


getCountryCode();

 async function getCountryCode() {
  
     try {
    var res =await fetch(`https://date.nager.at/api/v3/AvailableCountries`);
    var final =await res.json();
       console.log(final);
       
     displayCountries(final);
    //  displayLanguages(globalLanguage)
  //  displayCity(final);

    } catch(error){
         console.log(error)

    }

 }


// function display countries
async function displayCountries(arr) {

  var box ="";
  
  for(var i=0 ; i <arr.length; i++){
    
    box +=`
    <option value="${arr[i].countryCode}">${arr[i].countryCode} ${arr[i].name}</option> 
    `
  }
  
  globalCountry.innerHTML =box;
  
  
}

// add flags
globalCountry.addEventListener("change",function(){
  var countryCode = globalCountry.value;

  getFlag(countryCode);
  updateEventBadge()

var year =globalYear.value;
getHoliday(year,countryCode);
getLongWeekends(year,countryCode);
  // getWeather(data);


})
globalCity.addEventListener("change", () => {
  getEvents();
  getWeather();
});

//function get flag 

 async function getFlag(countryCode) {

     try {
    var res =await fetch(`https://restcountries.com/v3.1/alpha/${countryCode}`);
    var final =await res.json();
     var capital=final[0].capital[0];
  // console.log(capital)
       selectedFlag.src=final[0].flags.png;
       countryName.innerText = final[0].name.common;
 cityName.innerText = "• " + capital;
 officialName = final[0].name.official;
   globalLat = final[0].capitalInfo.latlng[0];
    globalLon = final[0].capitalInfo.latlng[1];
 regionValue =final[0].region;
 subRegion=final[0].subregion;
 globalPopulation = final[0].population;
 globalArea = final[0].area;
  globalLanguage=final[0].languages

          displayCity(capital);
              updateEventBadge();

   getEvents();
    getWeather(); 
          // addCard();

            
     } catch(error){
          console.log(error)

     }

 }

 
// function display city
async function displayCity(capital) {

  var box ="";

    box +=`
    <option value="${capital}">${capital} </option> `
  
  
  globalCity.innerHTML =box;
  
}



// updateEventBadge
async function updateEventBadge() {
  if (!currentSelectionBadge) return;

  currentSelectionBadge.innerHTML = `
    <img src="${selectedFlag.src}">
    <span>${countryName.innerText}</span>
    <span class="selection-city">• ${globalCity.value}</span>
  `;
}
// update Weather Badge
async function updateWeatherBadge() {
  if (!currentWeatherSelectionBadge) return;

  currentWeatherSelectionBadge.innerHTML = `
    <img src="${selectedFlag.src}">
    <span>${countryName.innerText}</span>
    <span class="selection-city">• ${globalCity.value}</span>
  `;
}

// update  Holiday Badge
async function updateHolidayBadge() {
  if (!currentHolidaySelectionBadge) return;

  currentHolidaySelectionBadge.innerHTML = `
    <img src="${selectedFlag.src}">
    <span>${countryName.innerText}</span>
    <span class="selection-city">• ${globalYear.value}</span>
  `;
}


// update LongWeekendsBadge
async function updateLongWeekendsBadge() {
  if (! currentLongWeakendsSelectionBadge) return;

  currentLongWeakendsSelectionBadge.innerHTML = `
    <img src="${selectedFlag.src}">
    <span>${countryName.innerText}</span>
    <span class="selection-city">• ${globalYear.value}</span>
  `;
}
// update suntimes
async function updateSunTimesBadge() {
  if (!currentSunTimesSelectionBadge) return;

  currentSunTimesSelectionBadge.innerHTML = `
    <img src="${selectedFlag.src}">
    <span>${countryName.innerText}</span>
    <span class="selection-city">• ${globalCity.value}</span>
  `;
}

//  get longweekends
   async function getLongWeekends(year,countryCode) {
  
      try {
      var res =await fetch(`https://date.nager.at/api/v3/LongWeekend/${year}/${countryCode}`);
      var final =await res.json();
         console.log(final);
       
      //  displayHoliday(final);
       displayLongWeekendsCards(final);
  // // displayCity(final);

     } catch(error){
         console.log(error)

     }

   }



      async function getHoliday(year,countryCode) {
  
      try {
      var res =await fetch(`https://date.nager.at/api/v3/PublicHolidays/${year}/${countryCode}`);
      var final =await res.json();
         console.log(final);
       
      //  displayHoliday(final);
       displayHolidaysCards(final);
  // // displayCity(final);
  

     } catch(error){
         console.log(error)

     }

   }

   //function display long weekends Cards
function displayLongWeekendsCards(arr){
  var box ="";
   if (!arr ||arr.length === 0 ) {
  
    noLongWeekendsCards.style.display="block";
    longWeekendsContent.innerHTML="";
    return;
  } else {
        noLongWeekendsCards.style.display="none";

  }


  for (var i = 0; i < arr.length; i++){
var start = new Date(arr[i].startDate);
var end = new Date(arr[i].endDate);

    const startText = start.toDateString();
    const endText = end.toDateString();

    box += `
      <div class="lw-card">
              <div class="lw-card-header">
                <span class="lw-badge"><i class="fa-solid fa-calendar-days"></i> ${arr[i].dayCount} Days</span>
  <button   type="button"
 class="holiday-action-btn"
onclick="addPlan({
  type: 'longweekend',
  title: 'Long Weekend ${i + 1}',
  date: '${startText} → ${endText}',
  city: \`${globalCity.value}\`,
  country: \`${countryName.innerText}\`
})"><i class="fa-regular fa-heart"></i></button>
              </div>
              <h3>Long Weekend ${i+1}</h3>
              <div class="lw-dates"><i class="fa-regular fa-calendar"></i>  ${startText} → ${endText}</div>
        <div class="lw-info-box ${arr[i].needBridgeDay ? "warning" : "success"}">
           ${
    arr[i].needBridgeDay
      ? "You need to take 1 extra day off"
      : "No extra days off needed!"
  }
</div>
   <div class="lw-days-visual">
                <div class="lw-day"><span class="name">Wed</span><span class="num">7</span></div>
                <div class="lw-day"><span class="name">Thu</span><span class="num">8</span></div>
                <div class="lw-day weekend"><span class="name">Fri</span><span class="num">9</span></div>
                <div class="lw-day weekend"><span class="name">Sat</span><span class="num">10</span></div>
              </div>
            </div>
`;

        }

longWeekendsContent.innerHTML = box;
}
function displayHolidaysCards(arr){
  var box ="";
   if (!arr ||arr.length === 0 ) {
  
    noHolidaysCards.style.display="block";
    holidaysContent.innerHTML="";
    return;
  } else {
        noHolidaysCards.style.display="none";

  }



  for (var i = 0; i < arr.length; i++){
var dateObj = new Date(arr[i].date);
var dayNumber = dateObj.getDate(); // 1
var monthName = dateObj.toLocaleString("en-US", { month: "short" }); 
var weekDay = dateObj.toLocaleString("en-US", { weekday: "long" });
    box += `
 <div class="holiday-card">
        <div class="holiday-card-header">
          <div class="holiday-date-box">
            <span class="day">${dayNumber}</span>
            <span class="month">${monthName}</span>
          </div>
          <div class="holiday-card-actions">
      <button   type="button" class="holiday-action-btn" onclick="addPlan({
  type: 'holiday',
  title: \`${arr[i].localName}\`,
  date: \`${arr[i].date}\`,
  city: \`${globalCity.value}\`,
  country: \`${countryName.innerText}\`
  })">
              <i data-fa-i2svg=""><svg class="svg-inline--fa fa-heart" aria-hidden="true" focusable="false" data-prefix="far" data-icon="heart" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M225.8 468.2l-2.5-2.3L48.1 303.2C17.4 274.7 0 234.7 0 192.8v-3.3c0-70.4 50-130.8 119.2-144C158.6 37.9 198.9 47 231 69.6c9 6.4 17.4 13.8 25 22.3c4.2-4.8 8.7-9.2 13.5-13.3c3.7-3.2 7.5-6.2 11.5-9c0 0 0 0 0 0C313.1 47 353.4 37.9 392.8 45.4C462 58.6 512 119.1 512 189.5v3.3c0 41.9-17.4 81.9-48.1 110.4L288.7 465.9l-2.5 2.3c-8.2 7.6-19 11.9-30.2 11.9s-22-4.2-30.2-11.9zM239.1 145c-.4-.3-.7-.7-1-1.1l-17.8-20c0 0-.1-.1-.1-.1c0 0 0 0 0 0c-23.1-25.9-58-37.7-92-31.2C81.6 101.5 48 142.1 48 189.5v3.3c0 28.5 11.9 55.8 32.8 75.2L256 430.7 431.2 268c20.9-19.4 32.8-46.7 32.8-75.2v-3.3c0-47.3-33.6-88-80.1-96.9c-34-6.5-69 5.4-92 31.2c0 0 0 0-.1 .1s0 0-.1 .1l-17.8 20c-.3 .4-.7 .7-1 1.1c-4.5 4.5-10.6 7-16.9 7s-12.4-2.5-16.9-7z"></path></svg></i>
            </button>
          </div>
        </div>
        <h3>${arr[i].localName}</h3>
        <p class="holiday-name">${arr[i].name}</p>
        <div class="holiday-card-footer">
          <span class="holiday-day-badge">
            <i data-fa-i2svg=""><svg class="svg-inline--fa fa-calendar" aria-hidden="true" focusable="false" data-prefix="far" data-icon="calendar" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" data-fa-i2svg=""><path fill="currentColor" d="M152 24c0-13.3-10.7-24-24-24s-24 10.7-24 24V64H64C28.7 64 0 92.7 0 128v16 48V448c0 35.3 28.7 64 64 64H384c35.3 0 64-28.7 64-64V192 144 128c0-35.3-28.7-64-64-64H344V24c0-13.3-10.7-24-24-24s-24 10.7-24 24V64H152V24zM48 192H400V448c0 8.8-7.2 16-16 16H64c-8.8 0-16-7.2-16-16V192z"></path></svg></i>
            ${weekDay}
          </span>
          
            <div class="holiday-types">
              <span class="holiday-type-badge">${arr[i].types}</span>
            </div>
          

            
        </div>
      </div>
`;

        }

holidaysContent.innerHTML = box;
}

   // function get Events
   async function getEvents() {
        const city = globalCity.value;
    const countryCode = globalCountry.value;
        if (!city || !countryCode) return;

       try {
           var res = await fetch(
      `https://app.ticketmaster.com/discovery/v2/events.json?apikey=VwECw2OiAzxVzIqnwmKJUG41FbeXJk1y&city=${city}&countryCode=${countryCode}&size=20`
    );
       var final =await res.json();
          console.log(final);
    
displayEventsCards(final._embedded?.events || []);

     } catch(error){
         console.log(error)

      }

    }


    // function get 
//      async function getWeather() {
//         const city = globalCity.value;
//     const countryCode = globalCountry.value;
//         if (!city || !countryCode) return;

//        try {
//            var res = await fetch(
//       `https://api.open-meteo.com/v1/forecast?$latitude=40.7128&longitude=-74.006&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m,uv_index&hourly=temperature_2m,weather_code,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,wind_direction_10m_dominant&timezone=auto`
//     );
//        var final =await res.json();
//           console.log(final);
    
// displayWeatherCards(data);

//      } catch(error){
//          console.log(error)

//       }

//     }
// function display Holiday
//  async function displayHoliday(arr) {

//    var box ="";
  
//    for(var i=0 ; i <arr.length; i++){
    
//      box +=`
//        <option value="${arr[i].date}" >${arr[i].date} - ${arr[i].localName}</option>  `
//    }
  
//    globalYear.innerHTML =box;
  
  
//  }
//function to Explore //


var cardList;
//condition on local storage
if(localStorage.getItem("cardList")){
  cardList = JSON.parse(localStorage.getItem("cardList"))
}else{
cardList=[];

  }
// function plan to localstorage


  // displayPlans(planList);

// funtion to add plans
function addPlan(planData) {
    console.log("SAVE CLICKED", planData);

  const plan = {
    id: Date.now(),
    type: planData.type,
    title: planData.title,
    date: planData.date,
    city: planData.city,
    country: planData.country
  };

  planList.push(plan);
  localStorage.setItem("planList", JSON.stringify(planList));

    updatePlansCount();
      updatePlansNumbers(); 
      displayPlans(planList);
  // localStorage.removeItem("planList");

  if (document.getElementById("my-plans-view")?.classList.contains("active")) {
    // displayPlans(planList);
  }
}


window.addPlan = addPlan;

//function to save plans to local storage
function savePlansToLocalStorage(pList){
  localStorage.setItem("planList", JSON.stringify(pList));
}

function updatePlansCount() {
  if (!planCount) return;

  planCount.innerText = planList.length;

  const clearBtn = document.querySelector(".btn-white-outline");
  if (!clearBtn) return;

  if (planList.length === 0) {
    clearBtn.style.display = "none";
  } else {
    clearBtn.style.display = "inline-flex";
  }
}
//function update plans numbers
function updatePlansNumbers() {
  document.getElementById("count-all").innerText = planList.length;

  document.getElementById("count-holidays").innerText =
    planList.filter(p => p.type === "holiday").length;

  document.getElementById("count-events").innerText =
    planList.filter(p => p.type === "event").length;

  document.getElementById("count-longweekends").innerText =
    planList.filter(p => p.type === "longweekend").length;
}


// funtion to add card
function addCard() {
  var cards = {
    country_name: countryName.innerText,
    global_city: globalCity.value,
    global_year: globalYear.value,
    global_image:selectedFlag.src,
     official_name : officialName,
     global_region: regionValue,
     sub_region :subRegion,
     global_population:globalPopulation,
     global_area:globalArea,
     global_language:Object.values(globalLanguage),
    

  };
// cardList.push(cards);
cardList = [cards]
  displayCards(cardList);
  // displayHolidaysCards(holidays);
   saveToLocalStorage(cardList);
  
}

//function display
function displayPlans(plans) {
  const container = document.getElementById("plans-content");
  if (!container) return;
  container.innerHTML = "";

  if (plans.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <h3>No saved plans yet</h3>
        <p>Start saving holidays, events, or long weekends</p>
      </div>
    `;
    return;
  }
  for (let i = 0; i < plans.length; i++) {
    container.innerHTML += `
      <div class="plan-card">
        <span class="plan-card-type ${plans[i].type}">
          ${plans[i].type}
        </span>
        <h4>${plans[i].title}</h4>
     <button class="btn-plan-remove" onclick="confirmDeletePlan(${plans[i].id})">
  Remove
</button>

      </div>
    `;
  }
}




//function to save to local storage
function saveToLocalStorage(cList){
  localStorage.setItem("cardList", JSON.stringify(cList));
}

// function delete myplans
function deletePlan(planId) {

  const index = planList.findIndex(plan => plan.id === planId);

  if (index === -1) return;

  planList.splice(index, 1);

  localStorage.setItem("planList", JSON.stringify(planList));

   displayPlans(planList);
  updatePlansCount();
  updatePlansNumbers();

}

window.deletePlan = deletePlan;


// function confirm remove
function confirmDeletePlan(id) {
  Swal.fire({
    title: "Remove Plan?",
    text: "Are you sure you want to remove this plan?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, remove it",
    cancelButtonText: "Cancel"
  }).then((result) => {
    if (result.isConfirmed) {
      deletePlan(id);

      Swal.fire({
        icon: "success",
        title: "Removed!",
        text: "Plan removed successfully."
      });
    }
  });
}



window.confirmDeletePlan = confirmDeletePlan;


//function display 
function displayCards(cList){
  var box ="";
   if (cList.length === 0) {
    noCards.style.display = "block";
    countryInfo.innerHTML = "";
    noHolidaysCards.style.display="block";
    holidaysContent.innerHTML="";
    return;
  } else {
    noCards.style.display = "none";
        noHolidaysCards.style.display="none";

  }

  for (var i = 0; i < cList.length; i++){
 box +=`
          
            <div  class="dashboard-country-info">
              
              <div class="dashboard-country-header">
                <img src="${cList[i].global_image}" alt="Egypt" class="dashboard-country-flag">
                <div class="dashboard-country-title">
                  <h3>${cList[i].country_name}</h3>
                  <p class="official-name" >${cList[i].official_name}</p>
                  <span class="region"><i class="fa-solid fa-location-dot"></i> 
                  ${cList[i].global_region} • ${cList[i].sub_region}</span>
                </div>
              </div>
              
              <div class="dashboard-local-time">
                <div class="local-time-display">
                  <i class="fa-solid fa-clock"></i>
                  <span class="local-time-value" id="country-local-time">08:30:45 AM</span>
                  <span class="local-time-zone">UTC+02:00</span>
                </div>
              </div>
              
              <div class="dashboard-country-grid">
                <div class="dashboard-country-detail">
                  <i class="fa-solid fa-building-columns"></i>
                  <span class="label">Capital</span>
                  <span class="value">${cList[i].global_city}</span>
                </div>
                <div class="dashboard-country-detail">
                  <i class="fa-solid fa-users"></i>
                  <span class="label">Population</span>
                  <span class="value">${cList[i].global_population}</span>
                </div>
                <div class="dashboard-country-detail">
                  <i class="fa-solid fa-ruler-combined"></i>
                  <span class="label">Area</span>
                  <span class="value">${cList[i].global_area} km²</span>
                </div>
                <div class="dashboard-country-detail">
                  <i class="fa-solid fa-globe"></i>
                  <span class="label">Continent</span>
                  <span class="value">Africa</span>
                </div>
                <div class="dashboard-country-detail">
                  <i class="fa-solid fa-phone"></i>
                  <span class="label">Calling Code</span>
                  <span class="value">+20</span>
                </div>
                <div class="dashboard-country-detail">
                  <i class="fa-solid fa-car"></i>
                  <span class="label">Driving Side</span>
                  <span class="value">Right</span>
                </div>
                <div class="dashboard-country-detail">
                  <i class="fa-solid fa-calendar-week"></i>
                  <span class="label">Week Starts</span>
                  <span class="value">Saturday</span>
                </div>
              </div>
              
              <div class="dashboard-country-extras">
                <div class="dashboard-country-extra">
                  <h4><i class="fa-solid fa-coins"></i> Currency</h4>
                  <div class="extra-tags">
                    <span class="extra-tag">Egyptian Pound (EGP £)</span>
                  </div>
                </div>
                <div class="dashboard-country-extra">
                  <div class="extra-tags" >
                     ${displayLanguages(cList[i].global_language)}
                  </div>
                </div>
                <div class="dashboard-country-extra">
                  <h4><i class="fa-solid fa-map-location-dot"></i> Neighbors</h4>
                  <div class="extra-tags">
                    <span class="extra-tag border-tag">LBY</span>
                    <span class="extra-tag border-tag">SDN</span>
                    <span class="extra-tag border-tag">ISR</span>
                    <span class="extra-tag border-tag">PSE</span>
                  </div>
                </div>
              </div>
              
              <div class="dashboard-country-actions">
                <a href="https://www.google.com/maps/place/Egypt" target="_blank" class="btn-map-link">
                  <i class="fa-solid fa-map"></i> View on Google Maps
                </a>
              </div>   
            </div>
          </div>`;

        }

countryInfo.innerHTML = box;
}







function displayLanguages(languagesData){
   var box ="";
  // var myLanguages=Object.values(languagesData);

  for (var i = 0; i < languagesData.length; i++){
 
 box += `
   <div class="dashboard-country-extra">
                   <h4><i class="fa-solid fa-language"></i> Languages</h4>
                   <div class="extra-tags">
                    <span class="extra-tag">${languagesData[i]}</span>
                   </div>
                </div>`;

         }
  return box;

 }
// view
document.querySelectorAll(".nav-item").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();

    const view = link.dataset.view;
window.history.pushState({}, "", `/#${view}`);
//  window.history.pushState({}, "", `#${view}`);


if (view === "holidays") {
  updateHolidayBadge();
  
}
if (view === "long-weekends") {
  updateLongWeekendsBadge();
}

if (view === "weather") {
  getWeather();
}
if (view === "my-plans") {
  planList = JSON.parse(localStorage.getItem("planList")) || [];
  // displayPlans(planList);
  // updatePlansCount();
  //  displayPlans(planList);
  // updatePlansCount();
}

if (view === "sun-times") {
  getSunTimes();
  updateSunTimesBadge();
}


    document.querySelectorAll(".view").forEach(v =>
      v.classList.remove("active")
    );

    // document.getElementById(`${view}-view`).classList.add("active");
  const targetView = document.getElementById(`${view}-view`);
if (targetView) {
  targetView.classList.add("active");
}

    // change active nav
    document.querySelectorAll(".nav-item").forEach(l =>
      l.classList.remove("active")
    );
    link.classList.add("active");
const titles = {
  dashboard: {
    title: "Dashboard",
    subtitle: "Welcome back! Ready to plan your next adventure?"
  },
  holidays: {
    title: "Public Holidays",
    subtitle: "Browse public holidays and plan your trips"
  },
  events: {
    title: "Events",
    subtitle: "Discover events in your selected city"
  },
  weather: {
    title: "Weather",
    subtitle: "Check the weather forecast before you travel"
  },
  "long-weekends": {
    title: "Long Weekends",
    subtitle: "Plan your long weekends smartly"
  }
};

    // change header title
    if (titles[view]) {
      document.querySelector("#page-title").innerText =
        titles[view].title;

      document.querySelector("#page-subtitle").innerText =
        titles[view].subtitle;
    }
  });
});




// function display Events Cards
function displayEventsCards(events){
 if (events && events.length > 0) {
    currentSelectionBadge.innerHTML = `
      <img class="selection-flag" src="${events[0].images?.[0]?.url} " >
      <span>${events[0].name}</span>
      <span class="selection-city">• ${globalCity.value}</span>
    `;
  } else {
    currentSelectionBadge.innerHTML = `
      <img src="${selectedFlag.src}">
      <span>${countryName.innerText}</span>
      <span class="selection-city">• ${globalCity.value}</span>
    `;
  }
var box="";
  if (!events || events.length === 0) {
    if (noEventsCards) {
      noEventsCards.style.display = "block";
    }
    eventsContent.innerHTML = "";
    return;
  }

  if (noEventsCards) {
    noEventsCards.style.display = "none";
  }

  for (var i = 0; i < events.length; i++){

    box += `
  <div class="event-card">
              <div class="event-card-image">
                <img src="${events[i].images?.[0]?.url}" >
                <span class="event-card-category">${events[i].classifications?.[0]?.segment?.name}</span>
                <button class="event-card-save"  onclick="addPlan({
   type:'event',
  title: \`${events[i].name}\`,
  date: \`${events[i].dates?.start?.localDate}\`,
  city: \`${globalCity.value}\`,
  country: \`${countryName.innerText}\`
})"><i class="fa-regular fa-heart"></i></button>
              </div>
              <div class="event-card-body">
                <h3>${events[i].name}</h3>
                <div class="event-card-info">
                  <div><i class="fa-regular fa-calendar"></i>${events[i].dates?.start?.localDate}</div>
                  <div><i class="fa-solid fa-location-dot"></i>${events[i]._embedded?.venues?.[0]?.name}</div>
                </div>
                <div class="event-card-footer">
                <button class="btn-event" onclick="addPlan({
  type:'event',
  title: \`${events[i].name}\`,
  date: \`${events[i].dates?.start?.localDate}\`,
  city: \`${globalCity.value}\`,
  country: \`${countryName.innerText}\`
})"><i class="fa-regular fa-heart"></i> Save</button>
                  <a href="${events[i].url}" class="btn-buy-ticket"><i class="fa-solid fa-ticket"></i> Buy Tickets</a>
                </div>
              </div>
            </div>
    
            `;

        }

eventsContent.innerHTML = box;
}

//function get weather Cards

 async function getWeather() {
   try {
     if (!globalLat || !globalLon) return;

const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${globalLat}&longitude=${globalLon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset&timezone=auto`);

     const data = await res.json();
    console.log("WEATHER:", data);

     displayWeatherCards(data);
   } catch (error) {
     console.log(error);
   }

 }

// function displayWeatherCards

function displayWeatherCards(data) {
   const current = data.current;
  const daily = data.daily;
  if (!data || !data.current || !data.daily) {

  if (noWeatherCards) {
    noWeatherCards.style.display = "block";
  }
    weatherContent.innerHTML = "";
    return;
  }

  if (noWeatherCards) {
    noWeatherCards.style.display = "none";
  }
          currentWeatherSelectionBadge.innerHTML = `
    <img src="${selectedFlag.src}">
    <span>${countryName.innerText}</span>
    <span class="selection-city">• ${globalCity.value}</span>
  `;
 
  const currentTemp = Math.round(data.current.temperature_2m);
  const feelsLike = Math.round(data.current.apparent_temperature);
  const windSpeed = data.current.wind_speed_10m;
  const humidity = data.current.relative_humidity_2m;
  const todayMax = Math.round(data.daily.temperature_2m_max[0]);
  const todayMin = Math.round(data.daily.temperature_2m_min[0]);
const sunrise = data.daily.sunrise[0].split("T")[1].slice(0,5);
const sunset = data.daily.sunset[0].split("T")[1].slice(0,5);
const uvIndex = "--";
const uvText = "N/A";
const precipPercent = "0";
const precipText = "0mm expected";

  const conditionCode = data.current.weather_code;


     const todayDate = new Date(data.current.time).toLocaleDateString("en-US", {
  weekday: "long",
  month: "short",
  day: "numeric"
});

  const weatherMap = {
    0: { text: "Clear", icon: "☀️" },
    1: { text: "Mainly clear", icon: "🌤" },
    2: { text: "Partly cloudy", icon: "⛅" },
    3: { text: "Cloudy", icon: "☁️" },
    45: { text: "Fog", icon: "🌫" },
    48: { text: "Rime fog", icon: "🌫" },
    51: { text: "Light drizzle", icon: "🌦" },
    61: { text: "Rain", icon: "🌧" },
    71: { text: "Snow", icon: "❄️" },
    80: { text: "Rain showers", icon: "🌧" }
  };
//    humidityDetailValue.innerText = `${humidity}%`;
//  windDetailValue.innerText = `${windSpeed} km/h`;

  // weatherContent.innerHTML = `

  const conditionData =
     weatherMap[conditionCode] || { text: "Unknown", icon: "❔" };

 let box = "";
box += `
<div class="weather-hero-card weather-sunny">
  <div class="weather-hero-content">
    <div class="weather-location">
      <span>${globalCity.value}</span>
      <span class="weather-time">${todayDate}</span>
    </div>

    <div class="weather-hero-main">
      <div class="weather-hero-left">
        <div class="weather-hero-temp">
          <span class="temp-value">${currentTemp}</span>
          <span class="temp-unit">°C</span>
        </div>
      </div>

      <div class="weather-hero-right">
        <div class="weather-condition">
          ${conditionData.icon} ${conditionData.text}
        </div>
        <div class="weather-feels">
          Feels like ${feelsLike}°C
        </div>

        <div class="weather-high-low">
          <span class="high">${todayMax}°</span>
          <span class="low">${todayMin}°</span>
        </div>
      </div>
    </div>
  </div>
</div>

<div class="weather-detail-card">
  <span>Humidity</span>
  <span>${humidity}%</span>
  <div class="detail-bar-fill" style="width:${humidity}%"></div>
</div>

<div class="weather-detail-card sunrise-sunset">
  <span>Sunrise: ${sunrise}</span>
  <span>Sunset: ${sunset}</span>
</div>
`;

      //  details
 box += `
<div class="weather-details-grid">

  <div class="weather-detail-card">
  <div class="detail-info">
      <span class="detail-label">Humidity</span>
       <span class="detail-value">${humidity}%</span>
    </div>
    <div class="detail-bar-fill" style="width:${humidity}%"></div>
  </div>

  <div class="weather-detail-card">
    <span class="detail-label">Wind</span>
    <span class="detail-value">${windSpeed} km/h</span>
    <div class="detail-extra">ESE</div>
  </div>

  <div class="weather-detail-card">
    <span class="detail-label">UV Index</span>
    <span class="detail-value">${uvIndex}</span>
    <div class="detail-extra">${uvText}</div>
  </div>

  <div class="weather-detail-card">
    <span class="detail-label">Precipitation</span>
    <span class="detail-value">${precipPercent}%</span>
    <div class="detail-extra">${precipText}</div>
  </div>

  <div class="weather-detail-card sunrise-sunset">
    <span>Sunrise</span>
    <span>${sunrise}</span>
    <span>Sunset</span>
    <span>${sunset}</span>
  </div>

</div>
`;

   //  forecast
  box += `<div class="forecast-list">`;

  for (let i = 0; i < daily.time.length; i++) {
    box += `
      <div class="forecast-day">
        <span>${daily.time[i]}</span>
        <span>${daily.temperature_2m_max[i]}°</span>
        <span>${daily.temperature_2m_min[i]}°</span>
      </div>
    `;
  }

weatherContent.innerHTML = box;
}


exploreBtn.addEventListener("click", function () {
  const countryCode = globalCountry.value;
  const year = globalYear.value;

  if (!countryCode || !globalCity.value) {
    alert("Please select country and city");
    return;
  }

  getFlag(countryCode);
  getHoliday(year, countryCode);
  getLongWeekends(year, countryCode);
//  getConvertCurrency();
   addCard();

});

 convertBtn.addEventListener("click", getConvertCurrency);


// get currency
      async function getCurrency() {
  
       try {
       var res =await fetch(`https://v6.exchangerate-api.com/v6/805842951e5953ad31497176/latest/USD`);
       var final =await res.json();
  //        console.log(final);
       
  //     //  displayHoliday(final);
       displayCurrencyCards(final.conversion_rates);
       
  // // // displayCity(final);
  

      } catch(error){
         console.log(error)

     }

    }
    getCurrency();



// function display Currency
 function displayCurrencyCards(currencyRates){
   var box ="";

   for (var currency in currencyRates){

     box += `
       <option value="${currency}">${currency}</option>
     `;
  }
    currencyFrom.innerHTML = box;
    currencyTo.innerHTML = box;
    
  currencyFrom.value = "USD";
   currencyTo.value = "EGP";
   }




// get pair currency
    async function getConvertCurrency() {
           const from = currencyFrom.value;
     const to = currencyTo.value;
     const value = amount.value;
  
      try {
      var res =await fetch(`https://v6.exchangerate-api.com/v6/805842951e5953ad31497176/pair/${from}/${to}/${value}`);
      var final =await res.json();
        console.log(final);
       
  //  displayHoliday(final);
       displayConvertCurrencies(final);
  //  displayCity(final);
  

      } catch(error){
          console.log(error)

      }

    }
   // function display convert Currency
function displayConvertCurrencies(final){
  if (!final || final.result !== "success") return;
  if (!currencyConvertContent) return;

  currencyConvertContent.innerHTML = `

    <div class="currency-result">
      <div class="conversion-display">

        <div class="conversion-from">
          <span class="amount">${amount.value}</span>
          <span class="currency-code">${final.base_code}</span>
        </div>

        <div class="conversion-equals"> = </div>

        <div class="conversion-to">
          <span class="amount">
            ${final.conversion_result.toFixed(2)}
          </span>
          <span class="currency-code">${final.target_code}</span>
        </div>

      </div>

      <div class="exchange-rate-info">
        <p>
          1 ${final.base_code} = 
          ${final.conversion_rate} ${final.target_code}
        </p>
        <small>Last updated just now</small>
      </div>
    </div>
  `;
}


// get suntime
async function getSunTimes() {
  try {
    if (!globalLat || !globalLon) return;

    // const date = `${globalYear.value}-01-25`; 
    const today = new Date().toISOString().split("T")[0];
const date = today;
    const res = await fetch(
      `https://api.sunrise-sunset.org/json?lat=${globalLat}&lng=${globalLon}&date=${date}&formatted=0`
    );

    const data = await res.json();
    console.log("SUN TIMES:", data);

    if (data.status === "OK") {
      displaySunTimes(data.results);
    }
  } catch (error) {
    console.log(error);
  }
}

// display suntime
function displaySunTimes(results) {

  const formatTime = (dateStr) =>
    new Date(dateStr).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    });

  const sunrise = formatTime(results.sunrise);
  const sunset  = formatTime(results.sunset);
  const solarNoon = formatTime(results.solar_noon);

  const dawn = formatTime(results.civil_twilight_begin);
  const dusk = formatTime(results.civil_twilight_end);

  const dayLengthHours = Math.floor(results.day_length / 3600);
  const dayLengthMinutes = Math.floor((results.day_length % 3600) / 60);

  const daylightPercent = ((results.day_length / 86400) * 100).toFixed(1);

  const darknessMinutes = 1440 - Math.floor(results.day_length / 60);
  const darkHours = Math.floor(darknessMinutes / 60);
  const darkMinutes = darknessMinutes % 60;

  const dateObj = new Date();

  const dateText = dateObj.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric"
  });

  const dayName = dateObj.toLocaleDateString("en-US", {
    weekday: "long"
  });

  const box = `
    <div class="sun-main-card">
      <div class="sun-main-header">
        <div class="sun-location">
          <h2>
            <i class="fa-solid fa-location-dot"></i>
            ${globalCity.value}
          </h2>
          <p>Sun times for your selected location</p>
        </div>

        <div class="sun-date-display">
          <div class="date">${dateText}</div>
          <div class="day">${dayName}</div>
        </div>
      </div>

      <div class="sun-times-grid">

        <div class="sun-time-card dawn">
          <div class="icon"><i class="fa-solid fa-moon"></i></div>
          <div class="label">Dawn</div>
          <div class="time">${dawn}</div>
          <div class="sub-label">Civil Twilight</div>
        </div>

        <div class="sun-time-card sunrise">
          <div class="icon"><i class="fa-solid fa-sun"></i></div>
          <div class="label">Sunrise</div>
          <div class="time">${sunrise}</div>
          <div class="sub-label">Golden Hour Start</div>
        </div>

        <div class="sun-time-card noon">
          <div class="icon"><i class="fa-solid fa-sun"></i></div>
          <div class="label">Solar Noon</div>
          <div class="time">${solarNoon}</div>
          <div class="sub-label">Sun at Highest</div>
        </div>

        <div class="sun-time-card sunset">
          <div class="icon"><i class="fa-solid fa-sun"></i></div>
          <div class="label">Sunset</div>
          <div class="time">${sunset}</div>
          <div class="sub-label">Golden Hour End</div>
        </div>

        <div class="sun-time-card dusk">
          <div class="icon"><i class="fa-solid fa-moon"></i></div>
          <div class="label">Dusk</div>
          <div class="time">${dusk}</div>
          <div class="sub-label">Civil Twilight</div>
        </div>

        <div class="sun-time-card daylight">
          <div class="icon"><i class="fa-solid fa-hourglass-half"></i></div>
          <div class="label">Day Length</div>
          <div class="time">${dayLengthHours}h ${dayLengthMinutes}m</div>
          <div class="sub-label">Total Daylight</div>
        </div>

      </div>
    </div>

    <div class="day-length-card">
      <h3>
        <i class="fa-solid fa-chart-pie"></i>
        Daylight Distribution
      </h3>

      <div class="day-progress">
        <div class="day-progress-bar">
          <div class="day-progress-fill" style="width:${daylightPercent}%"></div>
        </div>
      </div>

      <div class="day-length-stats">
        <div class="day-stat">
          <div class="value">${dayLengthHours}h ${dayLengthMinutes}m</div>
          <div class="label">Daylight</div>
        </div>
        <div class="day-stat">
          <div class="value">${daylightPercent}%</div>
          <div class="label">of 24 Hours</div>
        </div>
        <div class="day-stat">
          <div class="value">${darkHours}h ${darkMinutes}m</div>
          <div class="label">Darkness</div>
        </div>
      </div>
    </div>
  `;

  sunTimesContent.innerHTML = box;
}

// function clear all
 function clearAll() {
  if (!planList || planList.length === 0) {
    showNoPlansPopup();   
    return;
  }

   showConfirmClearPopup(); 
 }
 updatePlansNumbers();

 window.clearAll = clearAll;

function showNoPlansPopup() {
  Swal.fire({
    icon: "info",
    title: "No Plans",
    text: "There are no saved plans to clear.",
    confirmButtonText: "OK"
  });
}
function showConfirmClearPopup() {
  Swal.fire({
    icon: "warning",
    title: "Clear All Plans?",
    text: "This will permanently delete all your saved plans. This action cannot be undone!",
    showCancelButton: true,
    confirmButtonText: "Yes, clear all!",
    cancelButtonText: "Cancel"
  }).then(result => {
    if (result.isConfirmed) {
       clearAllPlans();
    }
  });
}
// clear from localStorage 
 function clearAllPlans() {
   planList = [];
   localStorage.removeItem("planList");

  displayPlans(planList);
  updatePlansCount();
    updatePlansNumbers();


  Swal.fire({
    icon: "success",
     title: "Cleared!",
     text: "All your plans have been removed."
  });
 }


function navigateTo(view) {
  document.querySelectorAll(".view").forEach(v =>
    v.classList.remove("active")
  );
 document.getElementById(`${view}-view`).classList.add("active");

}



window.navigateTo = navigateTo;

window.addCard = addCard;
