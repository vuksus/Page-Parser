// @todo: напишите здесь код парсера

function parsePage() {
    const price = Number(document.querySelector('.about .price').firstChild.nodeValue.trim().replace('₽', ''));
    const oldPrice = Number(document.querySelector('.about .price').firstElementChild.textContent.trim().replace('₽', ''));
    const currency = document.querySelector('.about .price').firstElementChild.textContent.trim().replace('80', '');
    function currencyGG(rub) {
        switch(rub) {
            case '₽':
                return 'RUB'
                break;
            case '$':
                return 'USD'
                break;
            case '€':
                return 'EUR'
                break;
        }
        return null;
    };
    const key1 = document.querySelectorAll('.properties li')[0].firstElementChild.textContent.trim();
    const value1 = document.querySelectorAll('.properties li')[0].lastElementChild.textContent.trim();
    const key2 = document.querySelectorAll('.properties li')[1].firstElementChild.textContent.trim();
    const value2 = document.querySelectorAll('.properties li')[1].lastElementChild.textContent.trim();
    const key3 = document.querySelectorAll('.properties li')[2].firstElementChild.textContent.trim();
    const value3 = document.querySelectorAll('.properties li')[2].lastElementChild.textContent.trim();
    const rating1 = document.querySelectorAll('.reviews .container .items article')[0].firstElementChild.children;
    const rating2 = document.querySelectorAll('.reviews .container .items article')[1].firstElementChild.children;
    const rating3 = document.querySelectorAll('.reviews .container .items article')[2].firstElementChild.children;
    function ratingGG(num) {
        let result = 0;
        Array.from(num).forEach(res => {
            if(res.classList.contains('filled')) {
                result += 1;
            }
        });
        return result;
    }
    return {
  "meta": {
    "title": document.querySelector('head title').textContent.split('—')[0].trim(),
    "description": document.querySelector('meta[name="description"]').content,
    "keywords": 
      document.querySelector('meta[name="keywords"]').content.split(',').map(res => {return res.trim()})
    ,
    "language": document.documentElement.lang,
    "opengraph": {
      "title": document.querySelector('meta[property="og:title"]').content.split('—')[0].trim(),
      "image": document.querySelector('meta[property="og:image"]').content.trim(),
      "type": document.querySelector('meta[property="og:type"]').content.trim()
    }
  },
  "product": {
    "id": document.querySelector('main .product').dataset.id.trim(),
    "name": document.querySelector('.about .title').textContent.trim(),
    "isLiked": document.querySelector('nav button').disabled,
    "tags": {
      "category": [
        document.querySelector('.tags .green').textContent.trim()
      ],
      "discount": [
        document.querySelector('.tags .red').textContent.trim()
      ],
      "label": [
        document.querySelector('.tags .blue').textContent.trim()
      ]
    },
    "price": price,
    "oldPrice": oldPrice,
    "discount": oldPrice - price,
    "discountPercent": (((oldPrice - price) / oldPrice) * 100).toFixed(2) + '%',
    "currency": currencyGG(currency),
    "properties": {
      [key1]: value1,
      [key2]: value2,
      [key3]: value3
    },
    "description": document.querySelector('.description').innerHTML.replace(' class="unused"', '').trim(),
    "images": [
      {
        "preview": document.querySelectorAll('.preview nav button')[0].firstElementChild.src.trim(),
        "full": document.querySelectorAll('.preview nav button')[0].firstElementChild.dataset.src.trim(),
        "alt": document.querySelectorAll('.preview nav button')[0].firstElementChild.alt.trim()
      },
      {
        "preview": document.querySelectorAll('.preview nav button')[1].firstElementChild.src.trim(),
        "full": document.querySelectorAll('.preview nav button')[1].firstElementChild.dataset.src.trim(),
        "alt": document.querySelectorAll('.preview nav button')[1].firstElementChild.alt.trim()
      },
      {
        "preview": document.querySelectorAll('.preview nav button')[2].firstElementChild.src.trim(),
        "full": document.querySelectorAll('.preview nav button')[2].firstElementChild.dataset.src.trim(),
        "alt": document.querySelectorAll('.preview nav button')[2].firstElementChild.alt.trim()
      },
      {
        "preview": document.querySelectorAll('.preview nav button')[3].firstElementChild.src.trim(),
        "full": document.querySelectorAll('.preview nav button')[3].firstElementChild.dataset.src.trim(),
        "alt": document.querySelectorAll('.preview nav button')[3].firstElementChild.alt.trim()
      },
      {
        "preview": document.querySelectorAll('.preview nav button')[4].firstElementChild.src.trim(),
        "full": document.querySelectorAll('.preview nav button')[4].firstElementChild.dataset.src.trim(),
        "alt": document.querySelectorAll('.preview nav button')[4].firstElementChild.alt.trim()
      }
    ]
  },
  "suggested": [
    {
      "name": document.querySelectorAll('.suggested .container .items article')[0].firstElementChild.nextElementSibling.textContent.trim(),
      "description": document.querySelectorAll('.suggested .container .items article')[0].lastElementChild.textContent.trim(),
      "image": document.querySelectorAll('.suggested .container .items article')[0].firstElementChild.src.trim(),
      "price": document.querySelectorAll('.suggested .container .items article')[0].lastElementChild.previousElementSibling.textContent.trim().replace('₽',''),
      "currency": currencyGG(currency)
    },
    {
      "name": document.querySelectorAll('.suggested .container .items article')[1].firstElementChild.nextElementSibling.textContent.trim(),
      "description": document.querySelectorAll('.suggested .container .items article')[1].lastElementChild.textContent.trim(),
      "image": document.querySelectorAll('.suggested .container .items article')[1].firstElementChild.src.trim(),
      "price": document.querySelectorAll('.suggested .container .items article')[1].lastElementChild.previousElementSibling.textContent.trim().replace('₽',''),
      "currency": currencyGG(currency)
    },
    {
      "name": document.querySelectorAll('.suggested .container .items article')[2].firstElementChild.nextElementSibling.textContent.trim(),
      "description": document.querySelectorAll('.suggested .container .items article')[2].lastElementChild.textContent.trim(),
      "image": document.querySelectorAll('.suggested .container .items article')[2].firstElementChild.src.trim(),
      "price": document.querySelectorAll('.suggested .container .items article')[2].lastElementChild.previousElementSibling.textContent.trim().replace('₽',''),
      "currency": currencyGG(currency)
    },
    {
      "name": document.querySelectorAll('.suggested .container .items article')[3].firstElementChild.nextElementSibling.textContent.trim(),
      "description": document.querySelectorAll('.suggested .container .items article')[3].lastElementChild.textContent.trim(),
      "image": document.querySelectorAll('.suggested .container .items article')[3].firstElementChild.src.trim(),
      "price": document.querySelectorAll('.suggested .container .items article')[3].lastElementChild.previousElementSibling.textContent.trim().replace('₽',''),
      "currency": currencyGG(currency)
    }
  ],
  "reviews": [
    {
      "rating": ratingGG(rating1),
      "author": {
        "avatar": document.querySelectorAll('.reviews .container .items article')[0].lastElementChild.firstElementChild.src.trim(),
        "name": document.querySelectorAll('.reviews .container .items article')[0].lastElementChild.firstElementChild.nextElementSibling.textContent.trim()
      },
      "title": document.querySelectorAll('.reviews .container .items article')[0].firstElementChild.nextElementSibling.firstElementChild.textContent.trim(),
      "description": document.querySelectorAll('.reviews .container .items article')[0].firstElementChild.nextElementSibling.lastElementChild.textContent.trim(),
      "date": document.querySelectorAll('.reviews .container .items article')[0].lastElementChild.lastElementChild.textContent.replace('/', '.').replace('/', '.').trim()
    },
    {
      "rating": ratingGG(rating2),
      "author": {
        "avatar": document.querySelectorAll('.reviews .container .items article')[1].lastElementChild.firstElementChild.src.trim(),
        "name": document.querySelectorAll('.reviews .container .items article')[1].lastElementChild.firstElementChild.nextElementSibling.textContent.trim()
      },
      "title": document.querySelectorAll('.reviews .container .items article')[1].firstElementChild.nextElementSibling.firstElementChild.textContent.trim(),
      "description": document.querySelectorAll('.reviews .container .items article')[1].firstElementChild.nextElementSibling.lastElementChild.textContent.trim(),
      "date": document.querySelectorAll('.reviews .container .items article')[1].lastElementChild.lastElementChild.textContent.replace('/', '.').replace('/', '.').trim()
    },
    {
      "rating": ratingGG(rating3),
      "author": {
        "avatar": document.querySelectorAll('.reviews .container .items article')[2].lastElementChild.firstElementChild.src.trim(),
        "name": document.querySelectorAll('.reviews .container .items article')[2].lastElementChild.firstElementChild.nextElementSibling.textContent.trim()
      },
      "title": document.querySelectorAll('.reviews .container .items article')[2].firstElementChild.nextElementSibling.firstElementChild.textContent.trim(),
      "description": document.querySelectorAll('.reviews .container .items article')[2].firstElementChild.nextElementSibling.lastElementChild.textContent.trim(),
      "date": document.querySelectorAll('.reviews .container .items article')[2].lastElementChild.lastElementChild.textContent.replace('/', '.').replace('/', '.').trim()
    }
  ]
};
}

window.parsePage = parsePage;