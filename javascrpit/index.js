const apikey="ccab34fb7c7565f591e54fa32c626337";
const apiUrl="https://api.openweathermap.org/data/2.5/weather?units=metric&q="

const searchbox= document.querySelector(".search input");
const searchbtn= document.querySelector(".search button");
const weatherIcon = document.querySelector(".Weather-icon");

async function checkweather(city)
{
    const respose= await fetch(apiUrl+city+`&appid=${apikey}`);
    var data= await respose.json();

    console.log(data);

    document.querySelector(".city").innerText=data.name;
    document.querySelector(".temp").innerText=Math.round(data.main.temp)+"°C";
    document.querySelector(".humidity").innerText=data.main.humidity+"%";
    document.querySelector(".Wind").innerText=data.wind.speed+" km/h";

    if(data.weather[0].main =="Clouds"){
        weatherIcon.src="clouds.png";
    }
    else if(data.weather[0].main =="Rain"){
        weatherIcon.src="rain.png";
    }
    else if(data.weather[0].main =="Clear"){
        weatherIcon.src="clear.png";
    }
    else if(data.weather[0].main =="Mist"){
        weatherIcon.src="mist.png";
    }
    else if(data.weather[0].main =="Snow"){
        weatherIcon.src="snow.png";
    }
    
}

searchbtn.addEventListener("click",()=>{
    checkweather(searchbox.value);
})