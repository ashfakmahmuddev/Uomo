(function () {
  const second = 1000,
    minute = second * 60,
    hour = minute * 60,
    day = hour * 24;

  //I'm adding this section so I don't have to keep updating this pen every year :-)
  //remove this if you don't need it
  let today = new Date(),
    dd = String(today.getDate()).padStart(2, "0"),
    mm = String(today.getMonth() + 1).padStart(2, "0"),
    yyyy = today.getFullYear(),
    nextYear = yyyy + 1,
    dayMonth = "12/22/",
    birthday = dayMonth + yyyy;

  today = mm + "/" + dd + "/" + yyyy;
  if (today > birthday) {
    birthday = dayMonth + nextYear;
  }
  //end

  const countDown = new Date(birthday).getTime(),
    x = setInterval(function () {
      const now = new Date().getTime(),
        distance = countDown - now;

      (document.getElementById("days").innerText = Math.floor(distance / day)),
        (document.getElementById("hours").innerText = Math.floor(
          (distance % day) / hour
        )),
        (document.getElementById("minutes").innerText = Math.floor(
          (distance % hour) / minute
        )),
        (document.getElementById("seconds").innerText = Math.floor(
          (distance % minute) / second
        ));

      //do something later when date is reached
      if (distance < 0) {
        document.getElementById("headline").innerText = "It's my birthday!";
        document.getElementById("countdown").style.display = "none";
        document.getElementById("content").style.display = "block";
        clearInterval(x);
      }
      //seconds
    }, 0);
})();

$(document).ready(function () {
  $(".slider").slick({
    slidesToShow: 4,
    slidesToScroll: 2,
    autoplay: true,
    autoplaySpeed: 2000,
    prevArrow:
      '<a href="#"><i class="fa-solid fa-chevron-left prevArrow"></i></a>',
    nextArrow:
      '<a href="#"><i class="fa-solid fa-chevron-right nextArrow"></i></a>',
  });
});

// Function to toggle dropdown
function setupDropup(buttonId, menuId) {
  const btn = document.getElementById(buttonId);
  const menu = document.getElementById(menuId);

  btn.addEventListener("click", (e) => {
    e.stopPropagation(); // click bubble up হওয়া বন্ধ
    // আগে সব dropup বন্ধ করো
    document.querySelectorAll(".dropup-open").forEach((el) => {
      if (el !== menu) el.classList.add("hidden");
    });
    // নিজেরটা toggle করো
    menu.classList.toggle("hidden");
    if (!menu.classList.contains("hidden")) {
      menu.classList.add("dropup-open");
    }
  });

  // বাইরে ক্লিক করলে বন্ধ
  document.addEventListener("click", () => {
    menu.classList.add("hidden");
  });
}

setupDropup("langBtn", "langMenu");
setupDropup("currencyBtn", "currencyMenu");
