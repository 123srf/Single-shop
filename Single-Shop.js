let number = document.querySelector(".number");
let pilus = document.querySelector(".pilus");
let minus = document.querySelector(".minus");

let count = 1



pilus.addEventListener( "click",()=>{
    count++
    number.textContent = count;
}) ;

minus.addEventListener( "click",()=>{
    if(count > 1){
        count--
        number.textContent = count;
    }
}) ;




let ox = document.getElementById("upArrow");
ox.onclick = () => window.scrollTo(0, 0);
 

let Submit =document.querySelector(".Submit");
Submit.addEventListener("click", () =>  alert("fill in the notes and submit the form") );




// ------------------------------- modal
let icon = document.querySelector("#main-pictures .picture-search");

let modal = document.getElementById("modal");
let modalImg = document.getElementById("modalImg");
let close = document.getElementById("close");

// klik → aç
icon.onclick = () => {
  modal.style.display = "flex";
  modalImg.src = img.src;
};

// bağla
close.onclick = () => {
  modal.style.display = "none";
};

modal.onclick = (e) => {
  if(e.target === modal){
    modal.style.display = "none";
  }
};

// ---------------------------  big mani -picture
let card = document.getElementById("main-pictures");
let img = card.querySelector("img");

card.addEventListener("mouseenter", () => {
  rect = img.getBoundingClientRect(); // kartın yox, şəklin rect-i
});
card.addEventListener("mousemove", (e) => {
  let rect = card.getBoundingClientRect();

  // padding ölçüsünü alırıq
  let style = getComputedStyle(card);
  let paddingLeft = parseFloat(style.paddingLeft);
  let paddingTop = parseFloat(style.paddingTop);

  // mouse position (padding daxilində)
  let x = e.clientX - rect.left - paddingLeft;
  let y = e.clientY - rect.top - paddingTop;

  let innerWidth = rect.width - paddingLeft * 2;
  let innerHeight = rect.height - paddingTop * 2;

  let moveX = -(x / innerWidth - 0.5) * 20;
  let moveY = -(y / innerHeight - 0.5) * 20;

  img.style.transform = `translate(${moveX}px, ${moveY}px) scale(1.1)`;
});

card.addEventListener("mouseleave", () => {
  img.style.transform = "translate(0,0) scale(1)";
});

card.addEventListener("mouseleave", () => {
  img.style.transform = "translate(0,0) scale(1)";
});


// ----------------------------- two-pencere
// Tab funksiyası - Description və Reviews üçün
let descBtn = document.querySelector(".Description");
let reviewBtn = document.querySelector(".Reviews");
let descContent = document.querySelector(".Description-sentence");
let reviewContent = document.querySelector(".Reviews-sentence");

// Başda Description açıq olsun
descContent.style.display = "block";
reviewContent.style.display = "none";
descBtn.classList.add("active-tab");

descBtn.addEventListener("click", () => {
    // contentlər
    descContent.style.display = "block";
    reviewContent.style.display = "none";

    // active
    descBtn.classList.add("active-tab");
    reviewBtn.classList.remove("active-tab");

});

reviewBtn.addEventListener("click", () => {
    // contentlər
    reviewContent.style.display = "block";
    descContent.style.display = "none";

    // active
    reviewBtn.classList.add("active-tab");
    descBtn.classList.remove("active-tab");

});

// ------------------------------ color -bacground-color
// ↓ RƏNGLƏNDİRİCİ
let colorOptions = document.querySelectorAll(".color-option");

colorOptions.forEach(option => {
    option.addEventListener("click", () => {
        let color = option.getAttribute("data-color");

        // upArrow
        document.getElementById("upArrow").style.backgroundColor = color;

        // (1 customer review) spanı
        document.querySelector(".m1 span").style.color = color;

        // m2 və m3 spanları
        document.querySelector(".m2 span").style.color = color;
        document.querySelector(".m3 span").style.color = color;

        // minus-pilus border
        document.querySelector(".minus-pilus").style.borderColor = color;

        // number border
        document.querySelector(".number").style.borderColor = color;

        // Add to cart düyməsi
        let addCart = document.querySelector(".minus-pilus-add-cart");
        addCart.style.backgroundColor = color;
        addCart.onmouseenter = () => {
            addCart.style.backgroundColor = "#fff";
            addCart.style.color = color;
        };
        addCart.onmouseleave = () => {
            addCart.style.backgroundColor = color;
            addCart.style.color = "#fff";
        };

        // Description və Reviews
        let descBtn = document.querySelector(".Description");
        let reviewBtn = document.querySelector(".Reviews");
        [descBtn, reviewBtn].forEach(btn => {
            btn.style.backgroundColor = color;
            btn.onmouseenter = () => {
                btn.style.backgroundColor = color;
            };
            btn.onmouseleave = () => {
                // active-tab varsa rəng qalsın, yoxsa sil
                if (!btn.classList.contains("active-tab")) {
                    btn.style.backgroundColor = "";
                }
            };
        });

        // active-tab rəngi
        document.querySelectorAll(".active-tab").forEach(el => {
            el.style.backgroundColor = color;
        });

        // Revers-star ulduzları
        document.querySelectorAll(".Revers-star i").forEach(star => {
            star.style.color = color;
        });

        // Submit
        let submit = document.querySelector(".Submit");
        submit.style.backgroundColor = color;
        submit.onmouseenter = () => {
            submit.style.backgroundColor = "#fff";
            submit.style.color = color;
        };
        submit.onmouseleave = () => {
            submit.style.backgroundColor = color;
            submit.style.color = "#fff";
        };

        // cart-button hamısı
        document.querySelectorAll(".cart-button").forEach(btn => {
            btn.style.backgroundColor = color;
            btn.onmouseenter = () => {
                btn.style.backgroundColor = "#fff";
                btn.style.color = color;
            };
            btn.onmouseleave = () => {
                btn.style.backgroundColor = color;
                btn.style.color = "#fff";
            };
        });
    });
});
