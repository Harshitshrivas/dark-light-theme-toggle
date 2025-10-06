function setCookie(name, value, days) {
      let date = new Date();
      date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
      document.cookie = `${name}=${value}; expires=${date.toUTCString()}; path=/`;
    }

    function getCookie(name) {
      let cookies = document.cookie.split("; ");
      for (let c of cookies) {
        let [key, value] = c.split("=");
        if (key === name) return value;
      }
      return null;
    }

    function applyTheme(theme) {
      if (theme === "dark") {
        document.body.style.background = "#222";
        document.body.style.color = "#fff";
      } else {
        document.body.style.background = "#fff";
        document.body.style.color = "#000";
      }
    }

    let savedTheme = getCookie("theme");
    if (!savedTheme) {
      setCookie("theme", "light", 7); // default: light theme
      savedTheme = "light";
    }
    applyTheme(savedTheme);

    document.getElementById("toggleBtn").addEventListener("click", () => {
      let currentTheme = getCookie("theme");
      let newTheme = currentTheme === "light" ? "dark" : "light";
      setCookie("theme", newTheme, 7);
      applyTheme(newTheme);
    });