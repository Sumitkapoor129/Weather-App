let lat=0
let lng=0

const city=document.querySelector(".location");
const temp=document.querySelector(".temperature");
const icon=document.querySelector(".icon");
const condition=document.querySelector(".condition");
const Humidity=document.querySelector(".humidity");
const wind=document.querySelector(".wind");
const pressure=document.querySelector(".pressure");
const input=document.querySelector(".in");
const search=document.querySelector(".search");
const pop_up=document.querySelector(".pop")
const ok=document.querySelector(".retry-btn");
const home=document.querySelector(".live");

navigator.geolocation.getCurrentPosition(
  (position) => {
    lat = position.coords.latitude;
    lng = position.coords.longitude;
    console.log(lat, lng);
    getweather(lat,lng)
  },
  (error) => {
    console.error(error);
  }
);
function getweather(lat,lng){
fetch(`https://api.weatherapi.com/v1/current.json?key=82ccb930e7e44635abb155415262201&q=${lat},${lng}&aqi=no`).then(res=>res.json()).then(data=>{
    city.textContent=data.location.name +","+data.location.country
    temp.textContent=Math.floor(data.current.feelslike_c)+"°C"
    if(data.current.is_day==0)icon.textContent="🌙";
    condition.textContent=data.current.condition.text;
    Humidity.textContent=data.current.humidity +"%"
    wind.textContent=data.current.wind_kph+"km/h"
    pressure.textContent=Math.floor(data.current.pressure_in)+"pa"


    console.log(data);
    
})

}
function getweatherbycity(city_){
try {
  fetch(`https://api.weatherapi.com/v1/current.json?key=82ccb930e7e44635abb155415262201&q=${city_}&aqi=no`).then(res=>{
    if(!res.ok){
        pop_up.classList.toggle("hidden");
        return
    }
    return res.json()})
    .then(data=>{
    console.log(data);
    city.textContent=data.location.name +","+data.location.country
    temp.textContent=Math.floor(data.current.feelslike_c)+"°C"
    if(data.current.is_day==0){icon.textContent="🌙";}
    if(data.current.is_day==1){icon.textContent="☀️";}
    condition.textContent=data.current.condition.text;
    Humidity.textContent=data.current.humidity +"%"
    wind.textContent=data.current.wind_kph+"km/h"
    pressure.textContent=Math.floor(data.current.pressure_in)+"pa"
      
  }) 
} catch (error) {
  pop_up.classList.toggle("hidden");
}

}


search.addEventListener("click",(e)=>{
  console.log(input.value);
  
  const val=input.value;
  getweatherbycity(val);
})

ok.addEventListener("click",()=>{
    pop_up.classList.toggle("hidden");
})

home.addEventListener("click",()=>{ 
  getweather(lat,lng);
})
