//http://api.weatherapi.com/v1/current.json?key=b2cedca280c545f38bc33810250710&q=Mumbai&aqi=no

const tempertureField = document.querySelector('.temp')
const locationField =document.querySelector('.city_time p');
const Time =document.querySelector('.city_time span');
const weather=document.querySelector('.condition p');
const search =document.querySelector('.search');
const form=document.querySelector('.form');

form.addEventListener('submit',searchplace)


let target='Mumbai';
const fetchresults=async(targetLoction)=>{
    let url = `https://api.weatherapi.com/v1/current.json?key=b2cedca280c545f38bc33810250710&q=${targetLoction}&aqi=no`;

    const res= await fetch(url)
    const data=await res.json()

    console.log(data)


    let locationname = data.location.name;

    let time =data.location.localtime
    let temp=data.current.temp_c
    let condition=data.current.condition.text
    update(temp,time,locationname,condition)

}
function update(temp,time,locationname,condition){
    tempertureField.innerText=temp
    Time.innerText=time;
    weather.innerText=condition;
    locationField.innerText=locationname;
}

function searchplace(e){
    e.preventDefault();
   let target= search.value
    fetchresults(target);
}
fetchresults(traget);