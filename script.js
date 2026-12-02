const header = document.querySelector('header');
const section = document.querySelector('section');
const modal = document.getElementById('lang-modal');
const langSelector = document.getElementById('language-selector');
const btnUk = document.getElementById('btn-uk');
const btnEn = document.getElementById('btn-en');

const requestURL = 'https://semegenkep.github.io/json/example.json';
let superHeroesData = null;

const resources = {
  en: {
    translation: {
      pageTitle: 'Our superheroes',
      hometown: 'Hometown',
      formed: 'Formed',
      secretIdentity: 'Secret identity',
      age: 'Age',
      superpowers: 'Superpowers'
    }
  },
  uk: {
    translation: {
      pageTitle: 'Наші супергерої',
      hometown: 'Рідне місто',
      formed: 'Засновано',
      secretIdentity: 'Таємна особа',
      age: 'Вік',
      superpowers: 'Суперсили'
    }
  }
};

function populateHeader(jsonObj) {
  const myH1 = document.createElement('h1');
  myH1.textContent = jsonObj.squadName;
  header.appendChild(myH1);

  const myPara = document.createElement('p');
  myPara.textContent = i18next.t('hometown') + ': ' + jsonObj.homeTown + ' // ' + i18next.t('formed') + ': ' + jsonObj.formed;
  header.appendChild(myPara);
}

function showHeroes(jsonObj) {
  const heroes = jsonObj.members;
  for (let i = 0; i < heroes.length; i++) {
    const myArticle = document.createElement('article');
    const myH2 = document.createElement('h2');
    const myPara1 = document.createElement('p');
    const myPara2 = document.createElement('p');
    const myPara3 = document.createElement('p');
    const myList = document.createElement('ul');

    myH2.textContent = heroes[i].name;
    myPara1.textContent = i18next.t('secretIdentity') + ': ' + heroes[i].secretIdentity;
    myPara2.textContent = i18next.t('age') + ': ' + heroes[i].age;
    myPara3.textContent = i18next.t('superpowers') + ':';

    const superPowers = heroes[i].powers;
    for (let j = 0; j < superPowers.length; j++) {
      const listItem = document.createElement('li');
      listItem.textContent = superPowers[j];
      myList.appendChild(listItem);
    }

    myArticle.appendChild(myH2);
    myArticle.appendChild(myPara1);
    myArticle.appendChild(myPara2);
    myArticle.appendChild(myPara3);
    myArticle.appendChild(myList);

    section.appendChild(myArticle);
  }
}

function renderPage() {
  if (!localStorage.getItem('selectedLanguage')) return;
  document.title = i18next.t('pageTitle');
  if (!superHeroesData) return;
  header.innerHTML = '';
  section.innerHTML = '';
  populateHeader(superHeroesData);
  showHeroes(superHeroesData);
}

function setLanguage(lang) {
  localStorage.setItem('selectedLanguage', lang);
  langSelector.value = lang;
  modal.classList.add('hidden');
  i18next.changeLanguage(lang, renderPage);
}

const savedLang = localStorage.getItem('selectedLanguage');

i18next.init({
  lng: savedLang || 'en',
  resources: resources
}, function() {
  if (!savedLang) {
    modal.classList.remove('hidden');
  } else {
    langSelector.value = savedLang;
    renderPage();
  }
});

btnUk.addEventListener('click', function() {
  setLanguage('uk');
});

btnEn.addEventListener('click', function() {
  setLanguage('en');
});

langSelector.addEventListener('change', function() {
  setLanguage(this.value);
});

const request = new XMLHttpRequest();
request.open('GET', requestURL);
request.responseType = 'json';
request.send();

request.onload = function() {
  superHeroesData = request.response;
  renderPage();
};