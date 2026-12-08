
const products = [

    // MY SETUP

    {
        id: 1,
        section: "setup",
        name: "Audio-Technica AT-LP120X",
        category: "TURNTABLE",
        description: "Direct-drive turntable with a classic design.",
        price: 14000,
        image: "https://content.rozetka.com.ua/goods/images/big/694080575.jpg",
        link: "",
        status: "wanted"
    },

    {
        id: 2,
        section: "setup",
        name: "Полична акустика",
        category: "SPEAKERS",
        description: "Пара колонок для якісного звучання.",
        price: 6500,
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
        price: 3500,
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
        price: 7000,
        image: "",
        link: "#",
        status: "wanted"
    },


    // RECORD WISHLIST

    {
        id: 5,
        section: "records",
        name: "Sgt. Pepper’s Lonely Hearts Club Band",
        category: "THE BEATLES",
        description: "1969 · Один із найвідоміших альбомів гурту.",
        price: 2000,
        image: "https://vinyla.com/files/products/a3/122/193914/vinilovi-plativki-the-beatles-abbey-road-50th-anniversary-edition_1.800x800.jpg?e65790b04780d2a43fa29d39364c2def",
        link: "https://musicmag.com.ua/?utm_source=google&utm_medium=cpc&utm_campaign=%D0%95%D0%BB%D0%B5%D0%BA%D1%82%D1%80%D0%BE%D0%BD%D1%96%D0%BA%D0%B0_3000-100000|PFC_ADW&gad_source=1&gad_campaignid=23742387497&gbraid=0AAAAADsjlGLmhyJGQqUX7krVh2BAlm9Lz&gclid=Cj0KCQiAz9nYBhDbARIsAHKZyot5Ajp5-chRbCSQzIUb6GljyQCzQfRiOfS8Fyyiczv58MUjCnzxYDAaAirSEALw_wcB",
        status: "wanted"
    },
    {
        id: 22,
        section: "records",
        name: "Abbey Road",
        category: "THE BEATLES",
        description: "1967 · Культовый психоделический рок с необычным звучанием и экспериментами со студийной записью..",
        price: 2000,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQ-NFmSrkxLhEYozKO3DvnlHdQeJG61pIEb9re1l6Z-w&s",
        link: "https://musicmag.com.ua/?utm_source=google&utm_medium=cpc&utm_campaign=%D0%95%D0%BB%D0%B5%D0%BA%D1%82%D1%80%D0%BE%D0%BD%D1%96%D0%BA%D0%B0_3000-100000|PFC_ADW&gad_source=1&gad_campaignid=23742387497&gbraid=0AAAAADsjlGLmhyJGQqUX7krVh2BAlm9Lz&gclid=Cj0KCQiAz9nYBhDbARIsAHKZyot5Ajp5-chRbCSQzIUb6GljyQCzQfRiOfS8Fyyiczv58MUjCnzxYDAaAirSEALw_wcB",
        status: "wanted"
    },

    {
        id: 6,
        section: "records",
        name: " Greatest Hits",
        category: "Queen",
        description: "1981 · Сборник главных хитов группы",
        price: 1900,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIxc6eCnF7e140m4dG7xABMiIb1Er_UZAqdAbVStX0pvIygwPN7cjsdFc&s=10",
        link: "#",
        status: "wanted"
    },
    {
        id: 65,
        section: "records",
        name: " A Night At The Opera",
        category: "Queen",
        description: "1975 · Легендарний альбом Queen із поєднанням року, оперного звучання",
        price: 1900,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSH6qm0N2I3_vz8npS-hyko19l5A23482I94fgbV-UQvw&s=10",
        link: "#",
        status: "wanted"
    },

    {
        id: 7,
        section: "records",
        name: "The Dark Side of the Moon",
        category: "PINK FLOYD",
        description: "1973 · Легендарний альбом Pink Floyd.",
        price: 2100,
        image: "https://upload.wikimedia.org/wikipedia/uk/d/d3/Dark_Side_Pink_Floyd.jpg?utm_source=uk.wikipedia.org&utm_campaign=index&utm_content=original",
        link: "#",
        status: "wanted"
    },

    {
        id: 8,
        section: "records",
        name: "rumours ",
        category: "fleetwood mac",
        description: "1977 · «Dreams», «Go Your Own Way» та «The Chain».",
        price: 1700,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrm3GVTx9ABKX0oa633DGNlVFjkfmiM3j-mhp_tX057w&s=10",
        link: "#",
        status: "wanted"
    },

    {
    id: 15,
    name: "A Matter of Time",
    category: "Laufey",
    section: "records",
    price: 1800,
    image: "https://upload.wikimedia.org/wikipedia/ru/2/2b/Laufey_-_A_Matter_of_Time.png?utm_source=ru.wikipedia.org&utm_campaign=index&utm_content=original",
    description: "2025 · фирменное звучание Laufey.",
    link: "#",
    status: "wanted"
},
{
    id: 19,
    name: "OK Computer",
    category: "Radiohead",
    section: "records",
    price: 1800,
    image: "https://upload.wikimedia.org/wikipedia/ru/9/93/RadioheadOkComputer.jpg?utm_source=ru.wikipedia.org&utm_campaign=index&utm_content=original",
    description: "1997 · Альтернативний рок з атмосферним звучанням.",
    link: "#",
    status: "wanted"
},
{
    id: 20,
    name: "Californication",
    category: "Red Hot Chili Peppers",
    section: "records",
    price: 1800,
    image: "https://oberty.com.ua/cdn/shop/files/Red-Hot-Chili-Peppers-Californication-Vinyl.jpg?v=1786807349&width=3840",
    description: "1999 · Один із найуспішніших альбомів гурту з хітами «Californication», «Otherside» та «Scar Tissue»..",
    link: "#",
    status: "wanted"
},
{
    id: 207,
    name: "The Normal Album",
    category: "Will Wood",
    section: "records",
    price: 1800,
    image: "https://images.genius.com/3ed208bb7d04c6b72ecbab30181e52dc.1000x1000x1.png",
    description: "2020 · Экспериментальный рок с джазовыми элементами, необычными аранжировками и ироничными текстами..",
    link: "#",
    status: "wanted"
},
{
    id: 16,
    name: "Sweet Boy",
    category: "Malcolm Todd",
    section: "records",
    price: 1800,
    image: "https://cdn-images.dzcdn.net/images/cover/bee99e8730b8fb1ad941bbe2607a5a99/0x1900-000000-80-0-0.jpg",
    description: "2024 · Инди-поп с элементами R&B и lo-fi.",
    link: "#",
    status: "wanted"
},
{
    id: 17,
    name: "Weezer (Blue Album)",
    category: "Weezer",
    section: "records",
    price: 1800,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLrjRaNaq612SY7fjLcPgrozXthg8oxRkasEcoMa1-9A&s=10",
    description: "1994 · g.",
    link: "#",
    status: "wanted"
},
{
    id: 18,
    name: "Pinkerton",
    category: "Weezer",
    section: "records",
    price: 1800,
    image: "https://upload.wikimedia.org/wikipedia/ru/0/09/WeezerPinkerton.jpg?utm_source=ru.wikipedia.org&utm_campaign=index&utm_content=original",
    description: "1996 · g.",
    link: "#",
    status: "wanted"
},


{
    id: 21,
    name: "The Visitors",
    category: "ABBA",
    section: "records",
    price: 1800,
    image: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/e0/9b/13/e09b134a-0de4-f95d-d751-cf10cea4f343/12UMGIM11986.rgb.jpg/592x592bb.webp",
    description: "1981 · g.",
    link: "#",
    status: "wanted"
},


    // ACCESSORIES

    {
        id: 9,
        section: "accessories",
        name: "Щітка для чищення платівок",
        category: "CLEANING",
        description: "Для видалення пилу з вінілових платівок.",
        price: 350,
        image: "https://img.kwcdn.com/product/open/6ffd241effcf411d9ac6711cc12de86f-goods.jpeg?imageView2/2/w/800/q/70/format/avif",
        link: "https://www.temu.com/goods.html?_bg_fs=1&goods_id=601100304427198&sku_id=17595563894487&_oak_page_source=501&top_gallery_url=https%3A%2F%2Fimg.kwcdn.com%2Fproduct%2Fopen%2F2f8a38387d7244e884fdb933932a6ab3-goods.jpeg&_x_vst_scene=adg&_x_ads_channel=google&_x_ads_sub_channel=search&_x_ads_account=1879397288&_x_ads_set=21911801430&_x_ads_id=169301261743&_x_ads_creative_id=721745979054&_x_ns_source=g&_x_ns_gclid=CjwKCAiA8t7YBhB2EiwAzCSaBGny0LTFcEPRTlbYh2W9TVKqlTH5izA6rml0jp12QiUh2WPQNvMU_xoCOSkQAvD_BwE&_x_ns_placement=&_x_ns_match_type=e&_x_ns_ad_position=&_x_ns_product_id=&_x_ns_target=&_x_ns_devicemodel=&_x_ns_wbraid=CkwKCAiAz9nYBhAqEjwAsXDzyLiO8AUuOkLAmcYLWylFXwHaTSOlRdi2J8v3fzhXlKzooyVA7PnUgL2s0kdFlJ_hoVGovhBqwd0aAlMg&_x_ns_gbraid=0AAAAAo4mICG7IMQik4jqvzaBNW8-E84bN&_x_ns_keyword=%D1%82%D0%B5%D0%BC%D1%83&_x_ns_targetid=kwd-296336854939&_x_ns_extensionid=&_x_sessn_id=xtpo1hsjlp&refer_page_name=shopping_cart&refer_page_id=10037_1796756731683_t138cm3d6u&refer_page_sn=10037&no_cache_id=0wvj5",
        status: "wanted"
    },

    {
        id: 10,
        section: "accessories",
        name: "щітка",
        category: "PROTECTION",
        description: "М’яка щітка для чищення вінілових платівок",
        price: 450,
        image: "https://img.kwcdn.com/product/fancy/1d562726-6828-4d5e-aaaf-81b044cade53.jpg?imageView2/2/w/800/q/70/format/avif",
        link: "https://www.temu.com/goods.html?_bg_fs=1&goods_id=601101744573627&sku_id=17601299619737&_oak_page_source=501&top_gallery_url=https%3A%2F%2Fimg.kwcdn.com%2Fproduct%2Ffancy%2Fc61633ab-0622-47d4-9730-0afbfa100ba3.jpg&_x_vst_scene=adg&_x_ads_channel=google&_x_ads_sub_channel=search&_x_ads_account=1879397288&_x_ads_set=21911801430&_x_ads_id=169301261743&_x_ads_creative_id=721745979054&_x_ns_source=g&_x_ns_gclid=CjwKCAiA8t7YBhB2EiwAzCSaBGny0LTFcEPRTlbYh2W9TVKqlTH5izA6rml0jp12QiUh2WPQNvMU_xoCOSkQAvD_BwE&_x_ns_placement=&_x_ns_match_type=e&_x_ns_ad_position=&_x_ns_product_id=&_x_ns_target=&_x_ns_devicemodel=&_x_ns_wbraid=CkwKCAiAz9nYBhAqEjwAsXDzyLiO8AUuOkLAmcYLWylFXwHaTSOlRdi2J8v3fzhXlKzooyVA7PnUgL2s0kdFlJ_hoVGovhBqwd0aAlMg&_x_ns_gbraid=0AAAAAo4mICG7IMQik4jqvzaBNW8-E84bN&_x_ns_keyword=%D1%82%D0%B5%D0%BC%D1%83&_x_ns_targetid=kwd-296336854939&_x_ns_extensionid=&_x_sessn_id=xtpo1hsjlp&refer_page_name=shopping_cart&refer_page_id=10037_1796756643381_1d7phieq27&refer_page_sn=10037#",
        status: "wanted"
    },

    {
        id: 11,
        section: "accessories",
        name: "Антистатичні конверти",
        category: "PROTECTION",
        description: "конверти для зберігання платівок",
        price: 1500,
        image: "https://img.kwcdn.com/product/fancy/b7251a01-e499-4250-bbf9-df7dae33a642.jpg?imageView2/2/w/800/q/70/format/avif",
        link: "https://www.temu.com/goods.html?_bg_fs=1&goods_id=607147731584178&sku_id=116235639459908&_oak_page_source=501&top_gallery_url=https%3A%2F%2Fimg.kwcdn.com%2Fproduct%2Ffancy%2Fd2e82570-e9fd-4af7-a37d-6cd05a0ad936.jpg&_x_vst_scene=adg&_x_ads_channel=google&_x_ads_sub_channel=search&_x_ads_account=1879397288&_x_ads_set=21911801430&_x_ads_id=169301261743&_x_ads_creative_id=721745979054&_x_ns_source=g&_x_ns_gclid=CjwKCAiA8t7YBhB2EiwAzCSaBGny0LTFcEPRTlbYh2W9TVKqlTH5izA6rml0jp12QiUh2WPQNvMU_xoCOSkQAvD_BwE&_x_ns_placement=&_x_ns_match_type=e&_x_ns_ad_position=&_x_ns_product_id=&_x_ns_target=&_x_ns_devicemodel=&_x_ns_wbraid=CkwKCAiAz9nYBhAqEjwAsXDzyLiO8AUuOkLAmcYLWylFXwHaTSOlRdi2J8v3fzhXlKzooyVA7PnUgL2s0kdFlJ_hoVGovhBqwd0aAlMg&_x_ns_gbraid=0AAAAAo4mICG7IMQik4jqvzaBNW8-E84bN&_x_ns_keyword=%D1%82%D0%B5%D0%BC%D1%83&_x_ns_targetid=kwd-296336854939&_x_ns_extensionid=&_x_sessn_id=xtpo1hsjlp&refer_page_name=shopping_cart&refer_page_id=10037_1796756387534_bsp6ddly6b&refer_page_sn=10037&no_cache_id=twtlv",
        status: "wanted"
    },
    {
        id: 31,
        section: "accessories",
        name: "Спрей для Чищення Вінілових Платівок",
        category: "PROTECTION",
        description: "Очищувач Вінілових Платівок",
        price: 1500,
        image: "https://img.kwcdn.com/product/fancy/d0793844-79be-4b41-8769-1f9f1caf96d0.jpg?imageView2/2/w/800/q/70/format/avif",
        link: "https://www.temu.com/goods.html?_bg_fs=1&goods_id=601099574447093&sku_id=17592444109981&_oak_page_source=501&top_gallery_url=https%3A%2F%2Fimg.kwcdn.com%2Fproduct%2Ffancy%2F6af11141-cfee-443b-bc06-a82d72a6a781.jpg&_x_vst_scene=adg&_x_ads_channel=google&_x_ads_sub_channel=search&_x_ads_account=1879397288&_x_ads_set=21911801430&_x_ads_id=169301261743&_x_ads_creative_id=721745979054&_x_ns_source=g&_x_ns_gclid=CjwKCAiA8t7YBhB2EiwAzCSaBGny0LTFcEPRTlbYh2W9TVKqlTH5izA6rml0jp12QiUh2WPQNvMU_xoCOSkQAvD_BwE&_x_ns_placement=&_x_ns_match_type=e&_x_ns_ad_position=&_x_ns_product_id=&_x_ns_target=&_x_ns_devicemodel=&_x_ns_wbraid=CkwKCAiAz9nYBhAqEjwAsXDzyLiO8AUuOkLAmcYLWylFXwHaTSOlRdi2J8v3fzhXlKzooyVA7PnUgL2s0kdFlJ_hoVGovhBqwd0aAlMg&_x_ns_gbraid=0AAAAAo4mICG7IMQik4jqvzaBNW8-E84bN&_x_ns_keyword=%D1%82%D0%B5%D0%BC%D1%83&_x_ns_targetid=kwd-296336854939&_x_ns_extensionid=&_x_sessn_id=xtpo1hsjlp&refer_page_name=shopping_cart&refer_page_id=10037_1796756792956_wpmcailfnu&refer_page_sn=10037",
        status: "wanted"
    },


    // GIFT WISHLIST

        {
        id: 51,
        section: "records",
        name: "Sgt. Pepper’s Lonely Hearts Club Band",
        category: "THE BEATLES",
        description: "1969 · Один із найвідоміших альбомів гурту.",
        price: 2000,
        image: "https://vinyla.com/files/products/a3/122/193914/vinilovi-plativki-the-beatles-abbey-road-50th-anniversary-edition_1.800x800.jpg?e65790b04780d2a43fa29d39364c2def",
        link: "https://musicmag.com.ua/?utm_source=google&utm_medium=cpc&utm_campaign=%D0%95%D0%BB%D0%B5%D0%BA%D1%82%D1%80%D0%BE%D0%BD%D1%96%D0%BA%D0%B0_3000-100000|PFC_ADW&gad_source=1&gad_campaignid=23742387497&gbraid=0AAAAADsjlGLmhyJGQqUX7krVh2BAlm9Lz&gclid=Cj0KCQiAz9nYBhDbARIsAHKZyot5Ajp5-chRbCSQzIUb6GljyQCzQfRiOfS8Fyyiczv58MUjCnzxYDAaAirSEALw_wcB",
        status: "wanted"
    },
    {
        id: 221,
        section: "records",
        name: "Abbey Road",
        category: "THE BEATLES",
        description: "1967 · Культовый психоделический рок с необычным звучанием и экспериментами со студийной записью..",
        price: 2000,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQ-NFmSrkxLhEYozKO3DvnlHdQeJG61pIEb9re1l6Z-w&s",
        link: "https://musicmag.com.ua/?utm_source=google&utm_medium=cpc&utm_campaign=%D0%95%D0%BB%D0%B5%D0%BA%D1%82%D1%80%D0%BE%D0%BD%D1%96%D0%BA%D0%B0_3000-100000|PFC_ADW&gad_source=1&gad_campaignid=23742387497&gbraid=0AAAAADsjlGLmhyJGQqUX7krVh2BAlm9Lz&gclid=Cj0KCQiAz9nYBhDbARIsAHKZyot5Ajp5-chRbCSQzIUb6GljyQCzQfRiOfS8Fyyiczv58MUjCnzxYDAaAirSEALw_wcB",
        status: "wanted"
    },

    {
        id: 61,
        section: "records",
        name: " Greatest Hits",
        category: "Queen",
        description: "1981 · Сборник главных хитов группы",
        price: 1900,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIxc6eCnF7e140m4dG7xABMiIb1Er_UZAqdAbVStX0pvIygwPN7cjsdFc&s=10",
        link: "#",
        status: "wanted"
    },
    {
        id: 62,
        section: "records",
        name: " A Night At The Opera",
        category: "Queen",
        description: "1975 · Легендарний альбом Queen із поєднанням року, оперного звучання",
        price: 1900,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSH6qm0N2I3_vz8npS-hyko19l5A23482I94fgbV-UQvw&s=10",
        link: "#",
        status: "wanted"
    },

    {
        id: 73,
        section: "records",
        name: "The Dark Side of the Moon",
        category: "PINK FLOYD",
        description: "1973 · Легендарний альбом Pink Floyd.",
        price: 2100,
        image: "https://upload.wikimedia.org/wikipedia/uk/d/d3/Dark_Side_Pink_Floyd.jpg?utm_source=uk.wikipedia.org&utm_campaign=index&utm_content=original",
        link: "#",
        status: "wanted"
    },

    {
        id: 82,
        section: "records",
        name: "rumours ",
        category: "fleetwood mac",
        description: "1977 · «Dreams», «Go Your Own Way» та «The Chain».",
        price: 1700,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrm3GVTx9ABKX0oa633DGNlVFjkfmiM3j-mhp_tX057w&s=10",
        link: "#",
        status: "wanted"
    },

    {
    id: 152,
    name: "A Matter of Time",
    category: "Laufey",
    section: "records",
    price: 1800,
    image: "https://upload.wikimedia.org/wikipedia/ru/2/2b/Laufey_-_A_Matter_of_Time.png?utm_source=ru.wikipedia.org&utm_campaign=index&utm_content=original",
    description: "2025 · фирменное звучание Laufey.",
    link: "#",
    status: "wanted"
},
{
    id: 192,
    name: "OK Computer",
    category: "Radiohead",
    section: "records",
    price: 1800,
    image: "https://upload.wikimedia.org/wikipedia/ru/9/93/RadioheadOkComputer.jpg?utm_source=ru.wikipedia.org&utm_campaign=index&utm_content=original",
    description: "1997 · Альтернативний рок з атмосферним звучанням.",
    link: "#",
    status: "wanted"
},
{
    id: 202,
    name: "Californication",
    category: "Red Hot Chili Peppers",
    section: "records",
    price: 1800,
    image: "https://oberty.com.ua/cdn/shop/files/Red-Hot-Chili-Peppers-Californication-Vinyl.jpg?v=1786807349&width=3840",
    description: "1999 · Один із найуспішніших альбомів гурту з хітами «Californication», «Otherside» та «Scar Tissue»..",
    link: "#",
    status: "wanted"
},
{
    id: 202,
    name: "The Normal Album",
    category: "Will Wood",
    section: "records",
    price: 1800,
    image: "https://images.genius.com/3ed208bb7d04c6b72ecbab30181e52dc.1000x1000x1.png",
    description: "2020 · Экспериментальный рок с джазовыми элементами, необычными аранжировками и ироничными текстами..",
    link: "#",
    status: "wanted"
},
{
    id: 162,
    name: "Sweet Boy",
    category: "Malcolm Todd",
    section: "records",
    price: 1800,
    image: "https://cdn-images.dzcdn.net/images/cover/bee99e8730b8fb1ad941bbe2607a5a99/0x1900-000000-80-0-0.jpg",
    description: "2024 · Инди-поп с элементами R&B и lo-fi.",
    link: "#",
    status: "wanted"
},
{
    id: 172,
    name: "Weezer (Blue Album)",
    category: "Weezer",
    section: "records",
    price: 1800,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLrjRaNaq612SY7fjLcPgrozXthg8oxRkasEcoMa1-9A&s=10",
    description: "1994 · g.",
    link: "#",
    status: "wanted"
},
{
    id: 182,
    name: "Pinkerton",
    category: "Weezer",
    section: "records",
    price: 1800,
    image: "https://upload.wikimedia.org/wikipedia/ru/0/09/WeezerPinkerton.jpg?utm_source=ru.wikipedia.org&utm_campaign=index&utm_content=original",
    description: "1996 · g.",
    link: "#",
    status: "wanted"
},


{
    id: 213,
    name: "The Visitors",
    category: "ABBA",
    section: "records",
    price: 1800,
    image: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/e0/9b/13/e09b134a-0de4-f95d-d751-cf10cea4f343/12UMGIM11986.rgb.jpg/592x592bb.webp",
    description: "1981 · g.",
    link: "#",
    status: "wanted"
},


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

function createCard(product, recordMode = false) {

    const card = document.createElement("article");

    card.className = recordMode
        ? "record-card"
        : "product-card";

    const isGift = product.section === "gifts";

    let actionText = "";

    if (isGift) {
        actionText = product.status === "reserved"
            ? "RESERVED ✓"
            : "RESERVE THIS GIFT";
    } else {
        actionText = product.status === "purchased"
            ? "MARK AS WANTED"
            : "MARK AS PURCHASED";
    }

    const buttonClass = isGift || product.status === "purchased"
        ? "card-button secondary"
        : "card-button";

    const linkButton = product.link && product.link !== "#"
        ? `<a class="card-button secondary" href="${product.link}" target="_blank" rel="noopener noreferrer">WHERE TO BUY ↗</a>`
        : "";

    card.innerHTML = `
        <div class="product-image">
            <img
                src="${product.image}"
                alt="${product.name}"
                loading="lazy"
                onerror="this.style.display='none'"
            >
            <span class="item-tag ${product.status}">
                ${getStatusLabel(product.status)}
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
                    data-action="status"
                    data-id="${product.id}"
                    ${isGift && product.status === "reserved" ? "disabled" : ""}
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


function renderAll() {
    renderSection("setup", "setup-grid");
    renderSection("records", "records-grid", true);
    renderSection("accessories", "accessories-grid");
    renderSection("gifts", "gift-grid");
}

renderAll();


// CHANGE PRODUCT STATUS

document.addEventListener("click", function(event) {

    const button = event.target.closest("[data-action='status']");

    if (!button) return;

    const id = Number(button.dataset.id);

    const product = products.find(item => item.id === id);

    if (!product) return;

    if (product.section === "gifts") {

        if (product.status === "reserved") {
            return;
        }

        const confirmReservation = confirm(
            "Do you want to reserve this gift?"
        );

        if (!confirmReservation) return;

        product.status = "reserved";

    } else {

        product.status = product.status === "purchased"
            ? "wanted"
            : "purchased";
    }

    saveStatuses();
    renderAll();

    if (product.section === "records") {
        filterRecords();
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
