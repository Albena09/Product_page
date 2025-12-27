let productImg = document.getElementById("productImg");
let btn = document.getElementsByClassName("btn");

btn[0].onclick = function () {
  // productImg.src = "/images/iphone2.png";
  productImg.src = "images/iphone5.png";

  for (let bt of btn) {
    bt.classList.remove("active");
  }
  this.classList.add("active");
};
btn[1].onclick = function () {
  productImg.src = "images/iphone3.png";
  for (bt of btn) {
    bt.classList.remove("active");
  }
  this.classList.add("active");
};

btn[2].onclick = function () {
  productImg.src = "images/iphone4.png";
  for (bt of btn) {
    bt.classList.remove("active");
  }
  this.classList.add("active");
};
