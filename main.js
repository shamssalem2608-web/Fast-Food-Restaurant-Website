 $(document).ready(function () {

    // ===== بيانات قائمة الطعام =====
    const menuItems = [
        { name: "كيكة الكراميل والتوت", description: "كيكة لذيذة بطعم الكراميل والتوت.", price: "18", image: "images/caramel-berry-cake.jpg" },
        { name: "بيتزا الجبن", description: "بيتزا شهية بالجبن الطازج.", price: "25", image: "images/cheese-pizza.jpg" },
        { name: "دجاج سيزر", description: "وجبة شهية بمكونات طازجة.", price: "20", image: "images/chicken-caesar.jpg" },
        { name: "سلطة الدجاج", description: "سلطة متنوعة بمكونات طازجة.", price: "22", image: "images/chicken-caesar-salad.jpg" },
        { name: "ساندويش كلوب", description: "ساندويش لذيذ ومميز.", price: "20", image: "images/club-sandwich.jpg" },
        { name: "توست الذرة والجبن", description: "توست مقرمش بالذرة والجبن.", price: "15", image: "images/corn-cheese-toast.jpg" },
        { name: "راب اللحم المقرمش", description: "راب شهي بحشوة اللحم.", price: "22", image: "images/crispy-beef.jpg" },
        { name: "الطبق المقرمش", description: "طبق متنوع ولذيذ.", price: "30", image: "images/crispy-platter.jpg" },
        { name: "وجبة البرغر المزدوج", description: "برغر شهي مع إضافات مميزة.", price: "30", image: "images/double-burger-meal.jpg" },
        { name: "البطاطا المقلية", description: "بطاطا ذهبية ومقرمشة.", price: "10", image: "images/french-fries.jpg" },
        { name: "العصير الطازج", description: "عصير منعش بطعم طبيعي.", price: "12", image: "images/fresh-juice.jpeg" }
    ];

    // ===== عرض قائمة الطعام =====
    const menuContainer = $("#menu-dynamic-container");
    menuContainer.empty();

    menuItems.forEach(function (item) {
        const card = `
            <article class="menu_card">
                <img src="${item.image}" alt="${item.name}">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <div class="price">
                    السعر: ${item.price} شيكل
                </div>
            </article>
        `;
        menuContainer.append(card);
    });

    // ===== رقم الهاتف: أرقام فقط =====
    $("#userPhone").on("input", function () {
        this.value = this.value
            .replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d))
            .replace(/[^0-9]/g, "");
    });

    // ===== تفعيل روابط شريط التنقل =====
    $(".nav-links li a").on("click", function () {
        $(".nav-links li a").removeClass("active");
        $(this).addClass("active");
    });

    // ===== تحديث الرابط النشط أثناء التمرير =====
    $(window).on("scroll", function () {
        let currentSection = "Home";

        $("section[id]").each(function () {
            let sectionTop = $(this).offset().top - $(".navbar").outerHeight() - 40;
            let sectionBottom = sectionTop + $(this).outerHeight();

            if (
                $(window).scrollTop() >= sectionTop &&
                $(window).scrollTop() < sectionBottom
            ) {
                currentSection = $(this).attr("id");
            }
        });

        $(".nav-links li a").removeClass("active");
        $('.nav-links li a[href="#' + currentSection + '"]').addClass("active");
    });

    // ===== التحقق من نموذج التواصل =====
    $("#contact-form").on("submit", function (event) {
        event.preventDefault();

        let name = $("#userName").val().trim();
        let email = $("#userEmail").val().trim();
        let phone = $("#userPhone").val().trim();
        let address = $("#userAddress").val().trim();
        let message = $("#userMessage").val().trim();

        if (name === "" || email === "" || phone === "" || address === "" || message === "") {
            alert("يرجى تعبئة جميع الحقول.");
            return;
        }

        alert("شكراً لك! تم استلام رسالتك بنجاح.");
        this.reset();
    });
});