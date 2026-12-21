let button = document.querySelector("button");
let ul = document.querySelector("ul");
let input = document.querySelector("input");

button.addEventListener("click", function () {
  let item = document.createElement("li");
  item.innerText = input.value;

  let delBtn = document.createElement("button");
  delBtn.innerText = "delete";
  delBtn.classList.add("delete");
  item.appendChild(delBtn);

  ul.appendChild(item);
  input.value = "";
});

ul.addEventListener("click", function (e) {
  if (e.target.nodeName == "BUTTON") {
    let listItem = e.target.parentElement;
    listItem.remove();
  }
});

// Visitor count from visits.apoorvdarshan.com, shown quietly at the foot of the page.
// Runs only on the deployed site and counts this browser at most once a day (UTC);
// later loads only read the count. If it can't be loaded, nothing is shown.
(function () {
  const VISITS_URL = "https://visits.apoorvdarshan.com/v1/todo-app";
  const VISIT_DAY_KEY = "todo-app:visit-day";
  const visitCount = document.querySelector(".visit-count");

  if (
    !visitCount ||
    location.protocol !== "https:" ||
    /^(localhost|127\.|\[::1\])/.test(location.hostname)
  ) {
    return;
  }

  const today = new Date().toISOString().slice(0, 10);
  let counted;
  try {
    counted = localStorage.getItem(VISIT_DAY_KEY) === today;
  } catch (e) {
    // Storage blocked: only read the count, so this browser can't inflate it.
    counted = true;
  }

  fetch(VISITS_URL, {
    method: counted ? "GET" : "POST",
    headers: { Accept: "application/json" },
  })
    .then(function (response) {
      return response.ok ? response.json() : null;
    })
    .then(function (data) {
      if (!data || !Number.isFinite(data.visits) || data.visits <= 0) return;
      try {
        localStorage.setItem(VISIT_DAY_KEY, today);
      } catch (e) {
        // Storage blocked: still show the count.
      }
      visitCount.textContent =
        new Intl.NumberFormat("en-US").format(data.visits) +
        (data.visits === 1 ? " visitor" : " visitors");
      visitCount.hidden = false;
    })
    .catch(function () {});
})();
