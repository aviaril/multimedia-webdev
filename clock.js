const hour = document.getElementById('hourHandImage');
const min = document.getElementById('minHandImage');
const sec = document.getElementById('secHandImage');
function update() {
    const now = new Date();
    const ms = now.getMilliseconds();
    const s = now.getSeconds();
    const m = now.getMinutes();
    const h = now.getHours();

    sec.style.transform = `rotate(${s/60}turn)`;
    min.style.transform = `rotate(${m/60}turn)`;
    hour.style.transform = `rotate(${h/12}turn)`;
}
update();
setInterval(update, 1000);