const countryList = document.querySelector('.countries-list')
const filterByRegion = document.querySelector('.filter')
const searchCountry = document.querySelector('.search-contanier input')
let allCountryData

fetch('https://restcountries.com/v3.1/all?fields=name,capital,flags,population,region,subregion,currencies,languages,timezones')
    .then((res) => res.json())
    .then((data) => {
        renderCountries(data)
        allCountryData = data
    })


filterByRegion.addEventListener('change', (e) => {
    fetch(`https://restcountries.com/v3.1/region/${filterByRegion.value}`)
        .then((res) => res.json())
        .then(renderCountries);
})

function renderCountries(data) {
    countryList.innerHTML = ''
    data.forEach(country => {
        const countryCard = document.createElement('a')
        countryCard.classList.add('country-card')
        countryCard.href = `/country.html?name=${country.name.common}`
        countryCard.innerHTML = ` 
            <img src="${country.flags.svg}" alt="flag">
                <div class="card-text">
                    <h6 class="card-title">${country.name.common}</h6>
                    <p><b>Population: </b>${country.population.toLocaleString('en-IN')}</p>
                    <p><b>Region: </b>${country.region}</p>
                    <p><b>Capital: </b>${country.capital?.[0]}</p>
                </div>`
        countryList.append(countryCard)
    });
}


searchCountry.addEventListener('input', (e) => {
    const countryFilter = allCountryData.filter((country) => country.name.common.toLowerCase().includes(e.target.value.toLowerCase()))
    renderCountries(countryFilter)
})

const themeToggle = document.querySelector('.theme-changer');
const body = document.body;


const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
  body.classList.toggle('dark', savedTheme === 'dark');
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark');
    const currentTheme = body.classList.contains('dark') ? 'dark' : 'light';
    localStorage.setItem('theme', currentTheme);
  });
}






