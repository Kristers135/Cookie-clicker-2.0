const cookie = document.querySelector('.js-cookie');
const scoreEl = document.getElementById('score');
const cpsEl = document.getElementById('cps');

const clickBtn = document.getElementById('buyClick');
const farmBtn = document.getElementById('buyFarm');
const mineBtn = document.getElementById('buyMine');
const factoryBtn = document.getElementById('buyFactory');
const autoBtn = document.getElementById('buyautoClicker');


// STATE
let cookies = Number(localStorage.getItem("cookies")) || 0;
let cps = Number(localStorage.getItem("cps")) || 0;
let clickPower = Number(localStorage.getItem("clickPower")) || 1;
let autoClicker = Number(localStorage.getItem("autoClicker")) || 0;


// costs
let clickCost = 25;
let farmCost = 50;
let mineCost = 200;
let factoryCost = 1000;
let buyautoClicker = 10;

// SAVE
function save() {
    localStorage.setItem("cookies", cookies);
    localStorage.setItem("cps", cps);
    localStorage.setItem("clickPower", clickPower);
    localStorage.setItem("buyautoClicker", autoClickers);
}

// UPDATE UI
function update() {
    scoreEl.textContent = `Cookies: ${Math.floor(cookies)}`;
    cpsEl.textContent = `Per second: ${cps}`;

    clickBtn.textContent = `Click Power (Cost: ${clickCost})`;
    farmBtn.textContent = `Farm (Cost: ${farmCost}) +1 CPS`;
    mineBtn.textContent = `Mine (Cost: ${mineCost}) +5 CPS`;
    factoryBtn.textContent = `Factory (Cost: ${factoryCost}) +20 CPS`;
    autoBtn.textContent = `buyautoClicker (Cost: ${autoCost}) +50CPS`;
autoBtn.disabled = cookies < autoCost;



    save();
}

// CLICK COOKIE
cookie.addEventListener('click', (e) => {
    cookies += clickPower;

    cookie.style.transform = 'scale(0.92)';
    setTimeout(() => cookie.style.transform = 'scale(1)', 80);

    update();
});

// AUTO INCOME
setInterval(() => {
    cookies += cps;

    // 👉 auto clickers dod klikšķus
    cookies += autoClickers * clickPower;

    update();
}, 1000);
// CLICK POWER
clickBtn.addEventListener('click', () => {
    if (cookies >= clickCost) {
        cookies -= clickCost;
        clickPower += 1;
        clickCost = Math.floor(clickCost * 1.7);
        update();
    }
});

// FARM (+1 CPS)
farmBtn.addEventListener('click', () => {
    if (cookies >= farmCost) {
        cookies -= farmCost;
        cps += 1;
        farmCost = Math.floor(farmCost * 1.5);
        update();
    }
});

// MINE (+5 CPS)
mineBtn.addEventListener('click', () => {
    if (cookies >= mineCost) {
        cookies -= mineCost;
        cps += 5;
        mineCost = Math.floor(mineCost * 1.6);
        update();
    }
});

// FACTORY (+20 CPS)
factoryBtn.addEventListener('click', () => {
    if (cookies >= factoryCost) {
        cookies -= factoryCost;
        cps += 20;
        factoryCost = Math.floor(factoryCost * 1.8);
        update();
    }
});

// BUY AUTO CLICKER (+20 CPS)
autoBtn.addEventListener('click', () => {
    if (cookies >= autoClicker) {
        cookies -= autoClicker;
        cps += 50;
       autoClicker = Math.floor(autoCost * 1.8);
        update();
    }
});


// INIT
update();
autoBtn.addEventListener('click', () => {
    if (cookies >= autoCost) {
        cookies -= autoCost;
        autoClickers += 1;

        // balansēts cost scaling
        autoCost = Math.floor(autoCost * 1.5);

        update();
    }
});