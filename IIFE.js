// SECTION 8 – IIFE

(function () {
  console.log("Website Loaded");
})();

(function (price) {
  let discount = price * 0.10;
  console.log("Discount Price:", price - discount);
})(1000);
