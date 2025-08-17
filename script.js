document.addEventListener('DOMContentLoaded', function() {
    // Инициализация корзины
    if (!localStorage.getItem('cart')) {
        localStorage.setItem('cart', JSON.stringify([]));
    }

    // Обновление счетчика корзины
    function updateCartCounter() {
        const cart = JSON.parse(localStorage.getItem('cart'));
        const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
        document.querySelector('.cart-count').textContent = totalItems;
    }

    // Добавление товара в корзину
    function addToCart(event) {
        const button = event.target;
        const productCard = button.closest('.product-card');
        
        const product = {
            id: productCard.getAttribute('data-id'),
            name: productCard.getAttribute('data-name'),
            price: parseInt(productCard.getAttribute('data-price')),
            image: productCard.getAttribute('data-image'),
            quantity: 1
        };

        let cart = JSON.parse(localStorage.getItem('cart'));
        const existingItem = cart.find(item => item.id === product.id);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push(product);
        }

        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCounter();
        
        // Анимация кнопки
        button.textContent = 'Добавлено!';
        button.style.backgroundColor = '#4CAF50';
        setTimeout(() => {
            button.textContent = 'В корзину';
            button.style.backgroundColor = '';
        }, 1000);
    }

    // Назначение обработчиков для всех кнопок "В корзину"
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', addToCart);
    });

    // Инициализация счетчика при загрузке страницы
    updateCartCounter();

    // Обработка изменений в localStorage из других вкладок
    window.addEventListener('storage', function(event) {
        if (event.key === 'cart') {
            updateCartCounter();
        }
    });
});


