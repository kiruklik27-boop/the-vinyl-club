
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import {
    getDatabase,
    ref,
    onValue,
    runTransaction,
    remove
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-database.js";
import {
    getAuth,
    signInAnonymously
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyAbDqHWV6n70NIw299vOMNZawMH5SxDBWU",
    authDomain: "the-vinyl-club.firebaseapp.com",
    databaseURL: "https://the-vinyl-club-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "the-vinyl-club",
    storageBucket: "the-vinyl-club.firebasestorage.app",
    messagingSenderId: "288192044792",
    appId: "1:288192044792:web:191bcdb8ace5ced2bee50d"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const auth = getAuth(app);

let currentUser = null;
let reservedRecords = {};

const authReady = signInAnonymously(auth)
    .then(result => {
        currentUser = result.user;
        console.log("Anonymous authentication ready!");

        onValue(ref(db, "reservations"), snapshot => {
            reservedRecords = snapshot.val() || {};
            renderGiftWishlist();
        });

        return currentUser;
    })
    .catch(error => {
        console.error("Authentication error:", error);
        alert("Could not connect to reservations. Please refresh the page.");
        throw error;
    });

const products = [
    {
        id: 1,
        section: "setup",
        name: "Audio-Technica AT-LP120X",
        category: "TURNTABLE",
        description: "Direct-drive turntable with a classic design.",
        price: 30000,
        image: "https://content.rozetka.com.ua/goods/images/big/694080575.jpg",
        link: "",
        status: "purchased"
    },
    {
        id: 2,
        section: "setup",
        name: "Полична акустика",
        category: "SPEAKERS",
        description: "Пара колонок для якісного звучання.",
        price: 1000,
        image: "",
        link: "#",
        status: "wanted"
    },
    {
        id: 3,
        section: "setup",
        name: "Фонокоректор",
        category: "PHONO PREAMP",
        description: "Для підключення вінілового програвача до аудіосистеми.",
        price: 1000,
        image: "",
        link: "#",
        status: "wanted"
    },
    {
        id: 4,
        section: "setup",
        name: "Стереопідсилювач",
        category: "AMPLIFIER",
        description: "Для підключення та роботи акустики.",
        price: 1000,
        image: "",
        link: "#",
        status: "wanted"
    },
 {
    id: 278,
    section: "records",
    name: "Love at First Sting",
    category: "Scorpions",
    description: "1984 · Один із найвідоміших альбомів гурту з хітами «Rock You Like a Hurricane» та «Still Loving You».",
    price: 2059,
    image:"https://townsquare.media/site/295/files/2015/03/Scorpions-Love-at-First-Sting.jpg?w=1200&h=0&zc=1&s=0&a=t&q=89",
    link:"https://www.muziker.ua/scorpions-love-at-first-sting-reissue-special-edition-silver-coloured-180-g-lp",
    status: "wanted"
},
{
    id: 279,
    section: "records",
    name: "Rubber Soul",
    category: "The Beatles",
    description: "1965 · Альбом, у якому гурт відійшов від раннього попроку до більш експериментального звучання.",
    price: 2264,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRY4PZOcon9OhcLygHEGJcSPyVDqtVPkGAzpDJv1LrGSA&s=10",
    link:"https://www.muziker.ua/the-beatles-rubber-soul-half-speed-mastering-reissue-limited-special-deluxe-edition-gatefold-180-g-2-lp",
    status: "wanted"
},
{
    id: 270,
    section: "records",
    name: "The Rise and Fall of Ziggy Stardust and the Spiders from Mars",
    category: "David Bowie",
    description: "1972 · Концептуальний рок-альбом про вигаданого рок-музиканта Зіггі Стардаста.",
    price: 1802,
    image:"https://upload.wikimedia.org/wikipedia/ru/5/55/Ziggy_Stardust_cover.jpg?utm_source=ru.wikipedia.org&utm_campaign=index&utm_content=original",
    link:"https://www.muziker.ua/david-bowie-the-rise-and-fall-of-ziggy-stardust-and-the-spiders-from-mars-half-speed-reissue-50th-anniversary-edition-remastered-180-g-lp",
    status: "wanted"
},
    {
        id: 5,
        section: "records",
        name: "Sgt. Pepper’s Lonely Hearts Club Band",
        category: "THE BEATLES",
        description: "1967 · Один із найвідоміших альбомів гурту.",
        price: 2930,
        image: "https://upload.wikimedia.org/wikipedia/uk/6/67/Pepper%27s.jpg?utm_source=uk.wikipedia.org&utm_campaign=index&utm_content=original",
        link: "https://playvinyl.com.ua/products/the-beatles-sgt-pepper-s-lonely-hearts-club-band-anniversary-edition-lp?_pos=2&_sid=c4afa6e05&_ss=r",
        status: "PURCHASED"
    },
    {
        id: 22,
        section: "records",
        name: "Abbey Road",
        category: "THE BEATLES",
        description: "1969 · Один із найвідоміших альбомів The Beatles.",
        price: 3360,
        image: "https://upload.wikimedia.org/wikipedia/commons/a/a4/The_Beatles_Abbey_Road_album_cover.jpg?utm_source=ru.wikipedia.org&utm_campaign=index&utm_content=original",
        link: "https://playvinyl.com.ua/products/the-beatles-abbey-road-anniversary-lp?_pos=1&_sid=8d11c3418&_ss=r",
        status: "PURCHASED"
    },
     {
        id: 761,
        section: "records",
        name: "Guardians Of The Galaxy Vol. 3",
        category: "...",
        description: "2023  · Guardians Of The Galaxy Vol. 3: Awesome Mix Vol. 3.",
        price: 3386,
        image: "https://vinyl.com.ua/files/images/items/301/301999vdd1fa243.jpg",
        link: "https://vinyl.com.ua/uk/vinyl/guardians-of-the-galaxy-vol-3-awesome-mix-vol-3-301999.html",
        status: "wanted"
    },
    {
        id: 6,
        section: "records",
        name: "Greatest Hits",
        category: "Queen",
        description: "1981 · Збірка головних хітів гурту.",
        price: 3250,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIxc6eCnF7e140m4dG7xABMiIb1Er_UZAqdAbVStX0pvIygwPN7cjsdFc&s=10",
        link: "https://playvinyl.com.ua/products/queen-greatest-hits-2lp-1?_pos=2&_psq=Greatest+Hits&_psid=7b96cd963&_ss=e",
        status: "wanted"
    },
    {
        id: 65,
        section: "records",
        name: "A Night at the Opera",
        category: "Queen",
        description: "1975 · Легендарний альбом Queen із поєднанням року та оперного звучання.",
        price: 2760,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSH6qm0N2I3_vz8npS-hyko19l5A23482I94fgbV-UQvw&s=10",
        link: "https://playvinyl.com.ua/products/queen-a-night-at-the-opera-lp?_pos=11&_sid=fdb3938ce&_ss=r",
        status: "wanted"
    },
    {
        id: 7,
        section: "records",
        name: "The Dark Side of the Moon",
        category: "PINK FLOYD",
        description: "1973 · Легендарний альбом Pink Floyd.",
        price: 3420,
        image: "https://upload.wikimedia.org/wikipedia/uk/d/d3/Dark_Side_Pink_Floyd.jpg?utm_source=uk.wikipedia.org&utm_campaign=index&utm_content=original",
        link: "https://playvinyl.com.ua/products/pink-floyd-the-dark-side-of-the-moon-50th-anniversary-lp?_pos=1&_sid=36ca8fb1c&_ss=r",
        status: "PURCHASED"
    },
    {
        id: 8,
        section: "records",
        name: "Rumours",
        category: "Fleetwood Mac",
        description: "1977 · «Dreams», «Go Your Own Way» та «The Chain».",
        price: 2800,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrm3GVTx9ABKX0oa633DGNlVFjkfmiM3j-mhp_tX057w&s=10",
        link: "https://playvinyl.com.ua/products/fleetwood-mac-rumours-lp?_pos=1&_psq=Rumours&_psid=afa39a88c&_ss=e",
        status: "wanted"
    },
    {
        id: 15,
        section: "records",
        name: "A Matter of Time",
        category: "Laufey",
        description: "2025 · Фірмове звучання Laufey.",
        price: 3250,
        image: "https://upload.wikimedia.org/wikipedia/ru/2/2b/Laufey_-_A_Matter_of_Time.png?utm_source=ru.wikipedia.org&utm_campaign=index&utm_content=original",
        link: "https://playvinyl.com.ua/products/laufey-a-matter-of-time-lp-7inch-timeless-blue",
        status: "wanted"
    },
    {
        id: 19,
        section: "records",
        name: "OK Computer",
        category: "Radiohead",
        description: "1997 · Альтернативний рок з атмосферним звучанням.",
        price: 3420,
        image: "https://upload.wikimedia.org/wikipedia/ru/9/93/RadioheadOkComputer.jpg?utm_source=ru.wikipedia.org&utm_campaign=index&utm_content=original",
        link: "https://playvinyl.com.ua/products/radiohead-ok-computer-2lp?_pos=1&_sid=314ae1708&_ss=r",
        status: "wanted"
    },
    {
        id: 20,
        section: "records",
        name: "Californication",
        category: "Red Hot Chili Peppers",
        description: "1999 · Один із найуспішніших альбомів гурту з хітами «Californication», «Otherside» та «Scar Tissue».",
        price: 3480,
        image: "https://oberty.com.ua/cdn/shop/files/Red-Hot-Chili-Peppers-Californication-Vinyl.jpg?v=1786807349&width=3840",
        link: "https://playvinyl.com.ua/products/red-hot-chili-peppers-californication-limited-edition-2lp-colored",
        status: "wanted"
    },
    {
        id: 207,
        section: "records",
        name: "The Normal Album",
        category: "Will Wood",
        description: "2020 · Експериментальний рок з джазовими елементами, незвичними аранжуваннями та іронічними текстами.",
        price: 2119,
        image: "https://images.genius.com/3ed208bb7d04c6b72ecbab30181e52dc.1000x1000x1.png",
        link: "https://www.muziker.ua/will-wood-the-normal-album-limited-edition-indie-exclusive-purple-splatter-coloured-lp?srsltid=AY6E960SE5w-mFPOr4YvkpQImY9eOrb1wrTjpJ9D4JkWGvfvJoCGVOUV",
        status: "wanted"
    },
    {
        id: 16,
        section: "records",
        name: "AM",
        category: "Arctic Monkeys",
        description: "2013 · A fifth studio album that combines indie rock with elements of psychedelic rock, R&B and hip-hop.",
        price: 3000,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXPlSGNLRg7AQOevUyVSYV8VESH3chX5mHugi4upbp9w&s=10",
        link: "https://playvinyl.com.ua/collections/vinilovi-plativki/products/arctic-monkeys-am-lp",
        status: "wanted"
    },

    {
        id: 17,
        section: "records",
        name: "Weezer (Blue Album)",
        category: "Weezer",
        description: "1994 · Дебютний альбом гурту Weezer.",
        price: 2100,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLrjRaNaq612SY7fjLcPgrozXthg8oxRkasEcoMa1-9A&s=10",
        link: "https://playvinyl.com.ua/products/weezer-weezer-blue-album-lp?_pos=4&_sid=d4ee710fd&_ss=r",
        status: "wanted"
    },
    {
        id: 18,
        section: "records",
        name: "Pinkerton",
        category: "Weezer",
        description: "1996 · Другий студійний альбом гурту Weezer.",
        price: 1300,
        image: "https://upload.wikimedia.org/wikipedia/ru/0/09/WeezerPinkerton.jpg?utm_source=ru.wikipedia.org&utm_campaign=index&utm_content=original",
        link: "https://www.muziker.ua/weezer-pinkerton-reissue-lp?gad_source=1&gad_campaignid=22791103599&gbraid=0AAAABAdrI2_K3pk7oaNrCancvhsEBdWIa&gclid=CjwKCAiAleTYBhA6EiwA9YSDKTECHCPZZmIdrnfbM3u_5MpdT6K9NTiRk7N22ckt0m2dQ84hWoJV0BoCqjQQAvD_BwE",
        status: "wanted"
    },
    {
        id: 21,
        section: "records",
        name: "The Visitors",
        category: "ABBA",
        description: "1981 · Восьмий студійний альбом гурту ABBA.",
        price: 3030,
        image: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/e0/9b/13/e09b134a-0de4-f95d-d751-cf10cea4f343/12UMGIM11986.rgb.jpg/592x592bb.webp",
        link: "https://playvinyl.com.ua/products/abba-the-visitors-2lp?_pos=1&_psq=The+Visitors&_psid=a17d838e4&_ss=e",
        status: "wanted"
    },
   


    {
        id: 9,
        section: "accessories",
        name: "Щітка для чищення платівок",
        category: "CLEANING",
        description: "Для видалення пилу з вінілових платівок.",
        price: 1,
        image: "https://img.kwcdn.com/product/open/6ffd241effcf411d9ac6711cc12de86f-goods.jpeg?imageView2/2/w/800/q/70/format/avif",
        link: "https://www.temu.com/goods.html?_bg_fs=1&goods_id=601100304427198&sku_id=17595563894487",
        status: "purchased"
    },
    {
        id: 10,
        section: "accessories",
        name: "Щітка",
        category: "PROTECTION",
        description: "М’яка щітка для чищення вінілових платівок.",
        price: 1,
        image: "https://img.kwcdn.com/product/fancy/1d562726-6828-4d5e-aaaf-81b044cade53.jpg?imageView2/2/w/800/q/70/format/avif",
        link: "https://www.temu.com/goods.html?_bg_fs=1&goods_id=601101744573627&sku_id=17601299619737",
        status: "purchased"
    },
    {
        id: 11,
        section: "accessories",
        name: "Антистатичні конверти",
        category: "PROTECTION",
        description: "Конверти для зберігання платівок.",
        price: 1,
        image: "https://img.kwcdn.com/product/fancy/b7251a01-e499-4250-bbf9-df7dae33a642.jpg?imageView2/2/w/800/q/70/format/avif",
        link: "https://www.temu.com/goods.html?_bg_fs=1&goods_id=607147731584178&sku_id=116235639459908",
        status: "purchased"
    },
    {
        id: 31,
        section: "accessories",
        name: "Спрей для чищення вінілових платівок",
        category: "PROTECTION",
        description: "Очищувач вінілових платівок.",
        price: 1,
        image: "https://img.kwcdn.com/product/fancy/d0793844-79be-4b41-8769-1f9f1caf96d0.jpg?imageView2/2/w/800/q/70/format/avif",
        link: "https://www.temu.com/goods.html?_bg_fs=1&goods_id=601099574447093&sku_id=17592444109981",
        status: "purchased"
    }
];


// SAVE AND LOAD STATUSES

const savedStatuses = JSON.parse(
    localStorage.getItem("vinylStatuses") || "{}"
);

products.forEach(product => {
    if (savedStatuses[product.id]) {
        product.status = savedStatuses[product.id];
    }
});

function saveStatuses() {
    const statuses = {};

    products.forEach(product => {
        statuses[product.id] = product.status;
    });

    localStorage.setItem("vinylStatuses", JSON.stringify(statuses));
}


// PRICE FORMAT

function formatPrice(price) {
    return new Intl.NumberFormat("uk-UA").format(price) + " ₴";
}


// STATUS LABELS

function getStatusLabel(status) {
    if (status === "purchased") return "PURCHASED";
    if (status === "reserved") return "RESERVED";
    return "WANTED";
}


// CREATE PRODUCT CARDS

function createCard(product, recordMode = false, giftMode = false) {
    const card = document.createElement("article");

    card.className = recordMode ? "record-card" : "product-card";

    let actionText = "";
    let action = "status";
    let disabled = false;

    if (giftMode) {
        action = "reserve";

        const reservation = reservedRecords[product.id];
        const isMine = reservation && currentUser &&
            reservation.uid === currentUser.uid;

        if (isMine) {
            actionText = "CANCEL RESERVATION";
        } else if (reservation) {
            actionText = "RESERVED ✓";
            disabled = true;
        } else {
            actionText = "RESERVE THIS GIFT";
        }
    } else {
        actionText = product.status === "purchased"
            ? "MARK AS WANTED"
            : "MARK AS PURCHASED";
    }

    const buttonClass = giftMode || product.status === "purchased"
        ? "card-button secondary"
        : "card-button";

    const linkButton = product.link && product.link !== "#"
        ? `<a class="card-button secondary" href="${product.link}" target="_blank" rel="noopener noreferrer">WHERE TO BUY ↗</a>`
        : "";

    const visibleStatus = giftMode && reservedRecords[product.id]
        ? "reserved"
        : product.status;

    card.innerHTML = `
        <div class="product-image">
            <img
                src="${product.image}"
                alt="${product.name}"
                loading="lazy"
                onerror="this.style.display='none'"
            >
            <span class="item-tag ${visibleStatus}">
                ${getStatusLabel(visibleStatus)}
            </span>
        </div>

        <div class="product-info">
            <div class="product-category">${product.category}</div>

            <h3>${product.name}</h3>

            <p class="product-description">
                ${product.description}
            </p>

            <div class="product-price">
                ${formatPrice(product.price)}
            </div>

            <div class="product-actions">
                <button
                    class="${buttonClass}"
                    data-action="${action}"
                    data-id="${product.id}"
                    ${disabled ? "disabled" : ""}
                >
                    ${actionText}
                </button>

                ${linkButton}
            </div>
        </div>
    `;

    return card;
}


// DISPLAY PRODUCTS

function renderSection(section, containerId, recordMode = false) {
    const container = document.getElementById(containerId);

    if (!container) return;

    const filtered = products.filter(product =>
        product.section === section
    );

    container.innerHTML = "";

    if (filtered.length === 0) {
        container.innerHTML = `
            <div class="empty-message">
                NOTHING HERE YET ♡
            </div>
        `;
        return;
    }

    filtered.forEach(product => {
        container.appendChild(createCard(product, recordMode));
    });
}


// DISPLAY GIFT WISHLIST

function renderGiftWishlist() {
    const container = document.getElementById("gift-grid");

    if (!container) return;

    const wantedRecords = products.filter(product =>
        product.section === "records" &&
        product.status === "wanted"
    );

    container.innerHTML = "";

    if (wantedRecords.length === 0) {
        container.innerHTML = `
            <div class="empty-message">
                NOTHING HERE YET ♡
            </div>
        `;
        return;
    }

    wantedRecords.forEach(record => {
        const giftProduct = {
            ...record,
            section: "gifts",
            status: reservedRecords[record.id]
                ? "reserved"
                : "wanted"
        };

        container.appendChild(
            createCard(giftProduct, false, true)
        );
    });
}


// RENDER EVERYTHING

function renderAll() {
    renderSection("setup", "setup-grid");
    renderSection("records", "records-grid", true);
    renderSection("accessories", "accessories-grid");
    renderGiftWishlist();
}

renderAll();


// RESERVE OR CANCEL A GIFT

document.addEventListener("click", async function(event) {
    const button = event.target.closest("[data-action]");

    if (!button) return;

    const id = Number(button.dataset.id);
    const action = button.dataset.action;

    const product = products.find(item => item.id === id);

    if (!product) return;


    if (action === "reserve") {
        try {
            await authReady;

            const reservationRef = ref(db, `reservations/${id}`);
            const existingReservation = reservedRecords[id];

            if (existingReservation) {
                if (existingReservation.uid !== currentUser.uid) {
                    alert("This record has already been reserved.");
                    return;
                }

                const confirmCancel = confirm(
                    "Do you want to cancel your reservation?"
                );

                if (!confirmCancel) return;

                await remove(reservationRef);
                return;
            }

            const confirmReservation = confirm(
                "Do you want to reserve this gift?"
            );

            if (!confirmReservation) return;

            const result = await runTransaction(
                reservationRef,
                currentData => {
                    if (currentData !== null) {
                        return;
                    }

                    return {
                        uid: currentUser.uid,
                        reservedAt: Date.now()
                    };
                },
                { applyLocally: false }
            );

            if (!result.committed) {
                alert("Sorry, someone has already reserved this record.");
            }

        } catch (error) {
            console.error("Reservation error:", error);
            alert("Something went wrong. Please try again.");
        }

        return;
    }


    // CHANGE WANTED / PURCHASED STATUS

    if (action === "status") {
        product.status = product.status === "purchased"
            ? "wanted"
            : "purchased";

        saveStatuses();
        renderAll();

        if (product.section === "records") {
            filterRecords();
        }
    }
});


// RECORD SEARCH AND FILTER

const searchInput = document.getElementById("record-search");
const filterSelect = document.getElementById("record-filter");

function filterRecords() {
    if (!searchInput || !filterSelect) return;

    const search = searchInput.value.toLowerCase().trim();
    const filter = filterSelect.value;

    const container = document.getElementById("records-grid");

    if (!container) return;

    const filtered = products.filter(product => {
        if (product.section !== "records") return false;

        const matchesSearch =
            product.name.toLowerCase().includes(search) ||
            product.category.toLowerCase().includes(search);

        const matchesFilter =
            filter === "all" || product.status === filter;

        return matchesSearch && matchesFilter;
    });

    container.innerHTML = "";

    if (filtered.length === 0) {
        container.innerHTML = `
            <div class="empty-message">
                NO RECORDS FOUND ♡
            </div>
        `;
        return;
    }

    filtered.forEach(product => {
        container.appendChild(createCard(product, true));
    });
}

if (searchInput) {
    searchInput.addEventListener("input", filterRecords);
}

if (filterSelect) {
    filterSelect.addEventListener("change", filterRecords);
}

console.log("THE VINYL CLUB is ready! ♡");
