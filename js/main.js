document.addEventListener('DOMContentLoaded', function() {

    const ramo = [
        { id: 1, nombre: "Forgive me blooms", precio: "$10 000", img: "../img/ramo 1.jpeg" },
        { id: 2, nombre: "Just because", precio: "$10 000", img: "../img/ramo 2.jpeg" },
        { id: 3, nombre: "Heart healing", precio: "$10 000", img: "../img/ramo 3.jpeg" },
        { id: 4, nombre: "Books and petals", precio: "$10 000", img: "../img/ramo 4.jpeg" },
        { id: 5, nombre: "Start over", precio: "$10 000", img: "../img/ramo 5.jpeg" },
        { id: 6, nombre: "After the storm", precio: "$10 000", img: "../img/ramo 6.jpeg" },
        { id: 7, nombre: "Subtle apology", precio: "$10 000", img: "../img/ramo 7.jpeg" },
        { id: 8, nombre: "Still yours", precio: "$10 000", img: "../img/ramo 8.jpeg" },
    ];

    const contenedorPadre = document.querySelector(".contenedor_padre");

    ramo.forEach(ramo => {
        const card = document.createElement("div");
        card.classList.add("card"); 

        const nombre = document.createElement("h3");
        nombre.textContent = ramo.nombre; 
        card.appendChild(nombre); 

        const imagen = document.createElement("img");
        imagen.src = ramo.img; 
        card.appendChild(imagen); 

        const precio = document.createElement("p");
        precio.textContent = `Precio: ${ramo.precio}`; 
        card.appendChild(precio);

        const btn_card = document.createElement("button");
        btn_card.textContent = "Comprar";
        btn_card.classList.add("card_btn"); 
        card.appendChild(btn_card);

        btn_card.addEventListener('click', function() {
            agregarAlCarrito(ramo);
        });

        contenedorPadre.appendChild(card);
    });

    const hamburgerButton = document.getElementById('hamburgerButton');
    const menu = document.getElementById('menu');
    const carritoLink = document.getElementById('carritoLink');
    const carritoMenu = document.getElementById('carritoMenu');
    const salirButton = document.getElementById('salirButton');
    const carritoItems = document.getElementById('carritoItems');
    const vaciar = document.getElementById('btn_vaciar');
    const carritoTotalEl = document.getElementById('carritoTotal');

    // Estado del total (en la misma unidad que los precios del array, p.ej. 10000)
    let total = 0;

    function formatPrice(n) {
        // formatea 10000 -> "10 000"
        return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    }

    function updateTotalDisplay() {
        carritoTotalEl.textContent = `Total: $${formatPrice(total)}`;
    }

    function toggleMenu() {
        if (menu.style.display === 'block') {
            menu.style.display = 'none';
            hamburgerButton.innerHTML = '&#9776;'; 
        } else {
            menu.style.display = 'block';
            hamburgerButton.innerHTML = '✖';
        }
    }

    hamburgerButton.addEventListener('click', toggleMenu);

    window.addEventListener('resize', function() {
        if (window.innerWidth > 600) {
            menu.style.display = 'flex';
            hamburgerButton.innerHTML = '&#9776;';
        } else {
            menu.style.display = 'none';
        }
    });

    if (window.innerWidth > 600) {
        menu.style.display = 'flex';
    } else {
        menu.style.display = 'none';
    }

    carritoLink.addEventListener('click', function(event) {
        event.preventDefault(); 
        carritoMenu.style.display = 'block'; 
    });

    salirButton.addEventListener('click', function() {
        carritoMenu.style.display = 'none'; 
    });

    vaciar.addEventListener('click', function() {
        carritoItems.innerHTML = ''; 
        total = 0;
        updateTotalDisplay();
    });

    function parsePriceString(priceStr) {
        const digits = priceStr.replace(/[^\d]/g, '');
        return parseInt(digits || '0', 10);
    }

    function agregarAlCarrito(ramo) {
        const item = document.createElement("li");
        item.classList.add("li_carrito");

        const texto = document.createElement('span');
        texto.textContent = `${ramo.nombre} - ${ramo.precio}`;
        item.appendChild(texto);

        const priceNum = parsePriceString(ramo.precio);
        item.dataset.price = priceNum;

        const eliminarBtn = document.createElement("button");
        eliminarBtn.textContent = "Eliminar";
        eliminarBtn.classList.add("btn_carrito");

        eliminarBtn.addEventListener('click', function() {
            const p = parseInt(item.dataset.price || '0', 10);
            total = Math.max(0, total - p);
            updateTotalDisplay();
            carritoItems.removeChild(item);
        });

        item.appendChild(eliminarBtn);
        carritoItems.appendChild(item);

        total += priceNum;
        updateTotalDisplay();
    }
    
})
