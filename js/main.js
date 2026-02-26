const swiperFirst = new Swiper(
	'.products__slider:not(.products__slider--second)',
	{
		loop: true,
		slidesPerView: 4,
		spaceBetween: 20,
		navigation: {
			nextEl: '.button-next',
			prevEl: '.button-prev',
		},
	}
)

const swiperSecond = new Swiper('.products__slider--second', {
	loop: true,
	slidesPerView: 4,
	spaceBetween: 20,
	navigation: {
		nextEl: '.button-next-second',
		prevEl: '.button-prev-second',
	},
	autoplay: {
		delay: 3000,
		disableOnInteraction: false,
	},
})

// Получаем элементы
const hamburgerButton = document.querySelector('.menu-bar__hamburger-button')
const closeButton = document.querySelector('.sidebar__close')
const sidebar = document.querySelector('.sidebar')
const overlay = document.querySelector('.overlay')

// Открываем боковую панель
hamburgerButton.addEventListener('click', () => {
	sidebar.classList.add('open')
	overlay.classList.add('active') // Показываем затемнение
})

// Закрываем боковую панель
closeButton.addEventListener('click', () => {
	closeSidebar()
})

// Закрываем боковую панель при клике на затемнение
overlay.addEventListener('click', () => {
	closeSidebar()
})

// Функция для закрытия панели
function closeSidebar() {
	sidebar.classList.remove('open')
	overlay.classList.remove('active') // Скрываем затемнение
}

// Закрываем боковую панель при клике вне её
document.addEventListener('click', event => {
	if (
		!sidebar.contains(event.target) &&
		!hamburgerButton.contains(event.target)
	) {
		closeSidebar()
	}
})
