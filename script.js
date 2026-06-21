const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
document.body.classList.toggle("dark");

const icon = themeToggle.querySelector("i");

if(document.body.classList.contains("dark")){
icon.classList.remove("fa-moon");
icon.classList.add("fa-sun");
}else{
icon.classList.remove("fa-sun");
icon.classList.add("fa-moon");
}
});

const translations = {

ar:{

home:"الرئيسية",
phones:"الهواتف",
services:"الخدمات",
hours:"الدوام",
contact:"اتصل بنا",

heroTitle:"متجر زانا للموبايلات",
heroText:"أفضل الهواتف الذكية الأصلية بأفضل الأسعار مع خدمات الصيانة والإكسسوارات.",
shopNow:"استعرض المنتجات",

feature1:"ضمان أصلي",
feature2:"صيانة احترافية",
feature3:"توصيل سريع",
feature4:"دعم فني",

phonesTitle:"أحدث الهواتف",

servicesTitle:"خدماتنا",

srv1:"بيع الهواتف",
srv1txt:"أحدث الهواتف العالمية الأصلية.",

srv2:"الصيانة",
srv2txt:"إصلاح جميع أنواع الأعطال.",

srv3:"تبديل البطاريات",
srv3txt:"بطاريات أصلية مع ضمان.",

srv4:"الإكسسوارات",
srv4txt:"سماعات وشواحن وكفرات.",

hoursTitle:"أوقات الدوام",

workdays:"السبت - الخميس",

holiday:"يوم العطلة:",

locationTitle:"موقعنا",

contactTitle:"تواصل معنا",

phone:"رقم الهاتف",

support:"خدمة الزبائن",

footerText:"جميع الحقوق محفوظة © 2026"

},

en:{

home:"Home",
phones:"Phones",
services:"Services",
hours:"Working Hours",
contact:"Contact",

heroTitle:"ZANA Mobile Store",
heroText:"Best original smartphones with maintenance and accessories services.",
shopNow:"View Products",

feature1:"Original Warranty",
feature2:"Professional Repair",
feature3:"Fast Delivery",
feature4:"Technical Support",

phonesTitle:"Latest Phones",

servicesTitle:"Our Services",

srv1:"Phone Sales",
srv1txt:"Latest original smartphones.",

srv2:"Maintenance",
srv2txt:"Repairing all device problems.",

srv3:"Battery Replacement",
srv3txt:"Original batteries with warranty.",

srv4:"Accessories",
srv4txt:"Headphones, chargers and covers.",

hoursTitle:"Working Hours",

workdays:"Saturday - Thursday",

holiday:"Holiday:",

locationTitle:"Our Location",

contactTitle:"Contact Us",

phone:"Phone Number",

support:"Customer Service",

footerText:"All Rights Reserved © 2026"

},

ku:{

home:"سەرەکی",
phones:"مۆبایلەکان",
services:"خزمەتگوزارییەکان",
hours:"کاتی کار",
contact:"پەیوەندی",

heroTitle:"فرۆشگای زانا مۆبایل",
heroText:"باشترین مۆبایلە ڕەسەنەکان بە باشترین نرخ لەگەڵ چاکسازی و ئاکسسوارات.",
shopNow:"بینینی بەرهەمەکان",

feature1:"گەرانتی ڕەسەن",
feature2:"چاکسازی پیشەیی",
feature3:"گەیاندنی خێرا",
feature4:"پاڵپشتی تەکنیکی",

phonesTitle:"نوێترین مۆبایلەکان",

servicesTitle:"خزمەتگوزارییەکانمان",

srv1:"فرۆشتنی مۆبایل",
srv1txt:"نوێترین مۆبایلە ڕەسەنەکان.",

srv2:"چاکسازی",
srv2txt:"چارەسەری هەموو کێشەکان.",

srv3:"گۆڕینی باتری",
srv3txt:"باتری ڕەسەن لەگەڵ گەرانتی.",

srv4:"ئاکسسوارات",
srv4txt:"گوێگر و شارجەر و کاڤەر.",

hoursTitle:"کاتی کار",

workdays:"شەممە - پێنجشەممە",

holiday:"پشوو:",

locationTitle:"شوێنمان",

contactTitle:"پەیوەندیمان پێوە بکە",

phone:"ژمارەی تەلەفۆن",

support:"خزمەتگوزاری کڕیار",

footerText:"هەموو مافەکان پارێزراون © 2026"

}

};

const languageSwitcher =
document.getElementById("languageSwitcher");

languageSwitcher.addEventListener("change", (e)=>{

const lang = e.target.value;

document.querySelectorAll("[data-lang]")
.forEach(element=>{

const key =
element.getAttribute("data-lang");

if(translations[lang][key]){
element.textContent =
translations[lang][key];
}

});

if(lang === "ar" || lang === "ku"){
document.documentElement.dir = "rtl";
}else{
document.documentElement.dir = "ltr";
}

});