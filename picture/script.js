//собрали все html элементы с класом (js-...)
const countries = document.querySelectorAll('.js-country');

//ввыводит в консоль
// console.log('countries', countries);

//пробегаемся по всем элементам 
countries.forEach(function (button) {
    // console.log('button', button)

    //обьевляем обработчик по Клик
    button.addEventListener('click', function () {

        //то что выполнится по клику


        //находить на странице список товар
        const spisocTovarov = document.querySelector('.spisok-tovarov')

        //начинаем смотреть все дочки спискаТоваров 
        Array.from(spisocTovarov.children).forEach((child) => {
            // console.log('child data-content:', child.dataset.content)
            if (child.dataset.content === button.dataset.id) {
                // console.log('показать', child.dataset.content)
                child.classList.remove('hidden')
            } else {
                // console.log('скрыть', child.dataset.content)
                child.classList.add('hidden')
            }
        })

        const knopki = document.querySelectorAll('.js-country')
        // console.log('knopki', knopki)
        Array.from(knopki).forEach(function (knopka) {
            console.log('knopka.dataset', knopka.dataset)
            if (knopka.dataset.id === button.dataset.id) {
                console.log('da')
                knopka.classList.add('active')
            } else {
                console.log('no')
                knopka.classList.remove('active')

            }
        })


    })
})


