const ticksEl = document.querySelector('.ticks');
const hourEl = document.querySelector(".hour");
const minuteEl = document.querySelector(".minute");
const secondEl = document.querySelector(".second");

for(let i = 0; i < 60; i++){
    const tick = document.createElement('div');
    tick.style.position = 'absolute';
    tick.style.width = i % 5 === 0 ? '3px' : '1.5px';
    tick.style.height = i % 5 === 0 ? '14px' : '8px';
    tick.style.backgroundColor = '#3e2723';
    tick.style.left = '50%';
    tick.style.top = '15px';
    tick.style.transform = `translateX(-50%) rotate(${i * 6}deg)`;
    tick.style.transformOrigin = 'center 185px';
    tick.style.boxShadow = '0 1px 2px rgba(0,0,0,0.2)';
    ticksEl.appendChild(tick);
}

function updateClock(){
    const currentDate = new Date();

    const hour = currentDate.getHours();
    const minute = currentDate.getMinutes();
    const second = currentDate.getSeconds();

    const hourDeg = (hour % 12) * 30 + (minute / 60) * 30;
    hourEl.style.transform = `rotate(${hourDeg}deg)`;
    
    const minuteDeg = (minute / 60) * 360 + (second / 60) * 6;
    minuteEl.style.transform = `rotate(${minuteDeg}deg)`;
    
    const secondDeg = (second / 60) * 360;
    secondEl.style.transform = `rotate(${secondDeg}deg)`;
}

updateClock();
setInterval(updateClock, 1000);