'use strict';

const buttonAuth = document.querySelector('.button-auth');
const modalAuth = document.querySelector('.modal-auth');
const closeAuth = document.querySelector('.close-auth');
const logInForm = document.querySelector('#logInForm');
const loginInput = document.querySelector('#login');
const passwordInput = document.querySelector('#password');
const userName = document.querySelector('.user-name');
const buttonOut = document.querySelector('.button-out');
const cardsRestaurants = document.querySelector('.cards-restaurants');
const containerPromo = document.querySelector('.container-promo');
const restaurants = document.querySelector('.restaurants');
const menu = document.querySelector('.menu');
const logo = document.querySelector('.logo');
const cardsMenu = document.querySelector('.cards-menu');

let login = localStorage.getItem('gloDelivery');

function clearFieldError(input) {
	input.classList.remove('input-error');
	input.style.borderColor = '';
	input.placeholder = '';
}

function clearAuthErrors() {
	clearFieldError(loginInput);
	clearFieldError(passwordInput);
}

function toggleModalAuth() {
	modalAuth.classList.toggle('is-open');
	clearAuthErrors();

	if (modalAuth.classList.contains('is-open')) {
		disableScroll();
	} else {
		enableScroll();
		logInForm.reset();
	}
}

function returnMain() {
	if (!containerPromo || !restaurants || !menu) return;
	containerPromo.classList.remove('hide');
	restaurants.classList.remove('hide');
	menu.classList.add('hide');
}

function authorized() {
	function logOut() {
		login = null;
		localStorage.removeItem('gloDelivery');
		buttonAuth.style.display = '';
		userName.style.display = '';
		buttonOut.style.display = '';
		userName.textContent = '';
		logInForm.reset();
		buttonOut.removeEventListener('click', logOut);
		checkAuth();
		returnMain();
	}

	userName.textContent = login;
	buttonAuth.style.display = 'none';
	userName.style.display = 'inline';
	buttonOut.style.display = 'flex';

	buttonOut.addEventListener('click', logOut);
}

function notAuthorized() {
	function logIn(event) {
		event.preventDefault();

		const enteredLogin = loginInput.value.trim();
		const enteredPassword = passwordInput.value.trim();
		let hasError = false;

		if (!enteredLogin) {
			loginInput.classList.add('input-error');
			loginInput.style.borderColor = '#ff4d4f';
			loginInput.placeholder = 'Введіть логін';
			hasError = true;
		} else {
			clearFieldError(loginInput);
		}

		if (!enteredPassword) {
			passwordInput.classList.add('input-error');
			passwordInput.style.borderColor = '#ff4d4f';
			passwordInput.placeholder = 'Введіть пароль';
			hasError = true;
		} else {
			clearFieldError(passwordInput);
		}

		if (hasError) {
			if (!enteredLogin) {
				loginInput.focus();
			} else {
				passwordInput.focus();
			}
			return;
		}

		login = enteredLogin;
		localStorage.setItem('gloDelivery', login);

		toggleModalAuth();
		buttonAuth.removeEventListener('click', toggleModalAuth);
		closeAuth.removeEventListener('click', toggleModalAuth);
		logInForm.removeEventListener('submit', logIn);
		logInForm.reset();
		checkAuth();
	}

	buttonAuth.addEventListener('click', toggleModalAuth);
	closeAuth.addEventListener('click', toggleModalAuth);
	logInForm.addEventListener('submit', logIn);
}

function checkAuth() {
	if (login) {
		authorized();
	} else {
		notAuthorized();
	}
}

function createCardRestaurant() {
	const card = `
		<a class="card card-restaurant">
			<img src="img/pizza-plus/preview.jpg" alt="image" class="card-image" />
			<div class="card-text">
				<div class="card-heading">
					<h3 class="card-title">Піца плюс</h3>
					<span class="card-tag tag">50 хвилин</span>
				</div>
				<div class="card-info">
					<div class="rating">
						4.5
					</div>
					<div class="price">від 200 ₴</div>
					<div class="category">Піца</div>
				</div>
			</div>
		</a>
	`;

	cardsRestaurants.insertAdjacentHTML('beforeend', card);
}

function createCardGood() {
	const card = document.createElement('div');
	card.className = 'card';

	card.insertAdjacentHTML('beforeend', `
		<img src="img/pizza-plus/pizza-vesuvius.jpg" alt="image" class="card-image" />
		<div class="card-text">
			<div class="card-heading">
				<h3 class="card-title card-title-reg">Піца Везувій</h3>
			</div>
			<div class="card-info">
				<div class="ingredients">Соус томатний, сир «Моцарелла», шинка, пепероні, перець «Халапіння», соус «Тобаско», томати.</div>
			</div>
			<div class="card-buttons">
				<button class="button button-primary button-add-cart">
					<span class="button-card-text">У кошик</span>
					<span class="button-cart-svg"></span>
				</button>
				<strong class="card-price-bold">545 ₴</strong>
			</div>
		</div>
	`);

	cardsMenu.insertAdjacentElement('beforeend', card);
}

function openGoods(event) {
	const target = event.target;
	const restaurant = target.closest('.card-restaurant');

	if (restaurant) {
		if (!login) {
			toggleModalAuth();
			return;
		}

		cardsMenu.textContent = '';
		containerPromo.classList.add('hide');
		restaurants.classList.add('hide');
		menu.classList.remove('hide');

		createCardGood();
		createCardGood();
		createCardGood();
	}
}

loginInput.addEventListener('input', function () {
	clearFieldError(loginInput);
});

passwordInput.addEventListener('input', function () {
	clearFieldError(passwordInput);
});

modalAuth.addEventListener('click', function (event) {
	if (event.target.classList.contains('is-open')) {
		toggleModalAuth();
	}
});

if (cardsRestaurants) {
	cardsRestaurants.addEventListener('click', openGoods);
	logo.addEventListener('click', returnMain);

	createCardRestaurant();
	createCardRestaurant();
	createCardRestaurant();
}

checkAuth();
