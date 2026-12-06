(function () {
  "use strict";

  var body = document.body;

  var burger = document.querySelector(".burger");
  var menu = document.getElementById("menu");
  if (burger && menu) {
    var toggleMenu = function (open) {
      body.classList.toggle("menu-open", open);
      menu.classList.toggle("open", open);
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) {
        var first = menu.querySelector("a");
        if (first) first.focus();
      }
    };
    burger.addEventListener("click", function () {
      toggleMenu(!menu.classList.contains("open"));
    });
    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { toggleMenu(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("open")) {
        toggleMenu(false);
        burger.focus();
      }
    });
  }

  document.querySelectorAll(".q-head").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var item = btn.closest(".q");
      var panel = item.querySelector(".q-body");
      var open = item.classList.contains("open");
      var list = item.parentElement;
      list.querySelectorAll(".q.open").forEach(function (other) {
        if (other !== item) {
          other.classList.remove("open");
          other.querySelector(".q-head").setAttribute("aria-expanded", "false");
          other.querySelector(".q-body").style.height = "0px";
        }
      });
      item.classList.toggle("open", !open);
      btn.setAttribute("aria-expanded", !open ? "true" : "false");
      panel.style.height = !open ? panel.scrollHeight + "px" : "0px";
    });
  });

  var forms = document.querySelectorAll("form[data-demo-form]");
  forms.forEach(function (form) {
    var ok = form.querySelector(".ok");
    var phone = form.querySelector('input[type="tel"]');
    var name = form.querySelector('input[name="name"]');

    function mark(field, bad) {
      if (!field) return;
      var wrap = field.closest(".fld");
      if (wrap) wrap.classList.toggle("invalid", bad);
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var bad = false;
      if (name && name.value.trim().length < 2) { mark(name, true); bad = true; } else { mark(name, false); }
      var digits = phone ? phone.value.replace(/\D/g, "") : "";
      if (phone && digits.length < 10) { mark(phone, true); bad = true; } else { mark(phone, false); }
      if (bad) {
        var firstBad = form.querySelector(".fld.invalid input, .fld.invalid select");
        if (firstBad) firstBad.focus();
        return;
      }
      if (ok) {
        ok.classList.add("show");
        ok.setAttribute("tabindex", "-1");
        ok.focus();
      }
      form.reset();
    });

    form.querySelectorAll("input, select, textarea").forEach(function (field) {
      field.addEventListener("input", function () { mark(field, false); });
    });
  });

  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
