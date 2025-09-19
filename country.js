const countryName = (new URLSearchParams(location.search).get('name'));
const flagImg = document.querySelector('.country-deatils img')
const countryNames = document.querySelector('.country-deatils h1')
const nativeName = document.querySelector('.native-name')
const pop = document.querySelector('.pop')
const reg = document.querySelector('.Region')
const sub = document.querySelector('.sub-region')
const cap = document.querySelector('.capital')
const level = document.querySelector('.level')
const currencies = document.querySelector('.curr')
const languages = document.querySelector('.lang')
const borderCountries = document.querySelector('.border-country')

fetch(`https://restcountries.com/v3.1/name/${countryName}?fullText=true`)
    .then((res) => res.json())
    .then(([country]) => {
        flagImg.src = country.flags.svg
        countryNames.innerText = country.name.common
        pop.innerText = country.population.toLocaleString('en-IN')
        reg.innerText = country.region
        level.innerText = country.tld.join(', ')

        if (country.capital) {
            cap.innerText = country.capital?.[0]

        }

        if (country.subregion) {
            sub.innerText = country.subregion
        }


        if (country.name.nativeName) {
            nativeName.innerText = Object.values(country.name.nativeName)[0].common
        } else {
            nativeName.innerText = country.name.common
        }
        if (country.currencies) {
            currencies.innerText = Object.values(country.currencies).map((currency) => currency.name).join(', ')
        }
        if (country.languages) {
            languages.innerText = Object.values(country.languages).join(', ')
        }
        if (country.borders) {
            country.borders.forEach((border) => {
                fetch(`https://restcountries.com/v3.1/alpha/${border}`)
                    .then((res) => res.json())
                    .then(([borderCountry]) => {
                        const borderCountryTag = document.createElement('a')
                        borderCountryTag.innerText = borderCountry.name.common
                        borderCountryTag.href = `country.html?name=${borderCountry.name.common}`

                        borderCountries.append(borderCountryTag)
                    })
            })
        };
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
