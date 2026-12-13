(() => {
  // Heading.jsx
  function Heading() {
    return /* @__PURE__ */ React.createElement("h2", null, "\u041C\u043E\u044F \u043B\u044E\u0431\u0438\u043C\u0430\u044F \u0435\u0434\u0430");
  }

  // List.jsx
  function List() {
    return /* @__PURE__ */ React.createElement("ul", null, /* @__PURE__ */ React.createElement("li", null, "\u041F\u0435\u043B\u044C\u043C\u0435\u043D\u0438"), /* @__PURE__ */ React.createElement("li", null, "\u041F\u0438\u0446\u0446\u0430"), /* @__PURE__ */ React.createElement("li", null, "\u0411\u043B\u0438\u043D\u044B"));
  }

  // math.js
  var pi = Math.PI;
  var math_default = pi;
  var doublePi = () => 2 * pi;
  var triplePi = () => 3 * pi;

  // App.jsx
  var { useState, useEffect } = React;
  var firstName = "\u041E\u043B\u0435\u0433";
  var lastName = "\u0414\u043E\u043B\u0433\u043E\u043F\u043E\u043B\u043E\u0432";
  var lucky = 7;
  function Greeting({ date }) {
    const h = date.getHours();
    return /* @__PURE__ */ React.createElement("h2", null, h < 12 && h >= 5 ? "Good Morning" : h >= 12 && h < 18 ? "Good Afternoon" : "Good Night");
  }
  function Contact({ name, photo, phone, email }) {
    return /* @__PURE__ */ React.createElement("article", null, /* @__PURE__ */ React.createElement("img", { src: photo + ".jpg", alt: name }), /* @__PURE__ */ React.createElement("h3", null, name), phone, /* @__PURE__ */ React.createElement("br", null), email);
  }
  function Counter() {
    const [value, setValue] = useState(0);
    return /* @__PURE__ */ React.createElement("section", null, /* @__PURE__ */ React.createElement("small", null, "08 / \u0425\u0443\u043A\u0438"), /* @__PURE__ */ React.createElement("h2", null, "\u0421\u0447\u0451\u0442\u0447\u0438\u043A"), /* @__PURE__ */ React.createElement("div", { className: "row" }, /* @__PURE__ */ React.createElement("button", { onClick: () => setValue((x) => x - 1) }, "\u2212"), /* @__PURE__ */ React.createElement("strong", { "aria-live": "polite" }, value), /* @__PURE__ */ React.createElement("button", { onClick: () => setValue((x) => x + 1) }, "+")));
  }
  function Welcome() {
    const [input, setInput] = useState("");
    const [name, setName] = useState("");
    return /* @__PURE__ */ React.createElement("section", null, /* @__PURE__ */ React.createElement("small", null, "10 / \u0424\u043E\u0440\u043C\u0430"), /* @__PURE__ */ React.createElement("h2", { "aria-live": "polite" }, "\u041F\u0440\u0438\u0432\u0435\u0442", name && ", " + name, "!"), /* @__PURE__ */ React.createElement("form", { onSubmit: (e) => {
      e.preventDefault();
      setName(input.trim());
    } }, /* @__PURE__ */ React.createElement("input", { "aria-label": "\u0412\u0430\u0448\u0435 \u0438\u043C\u044F", placeholder: "\u0412\u0430\u0448\u0435 \u0438\u043C\u044F", value: input, maxLength: 40, onChange: (e) => setInput(e.target.value) }), /* @__PURE__ */ React.createElement("button", null, "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C")));
  }
  function App({ people: people2 }) {
    const [now, setNow] = useState(() => /* @__PURE__ */ new Date());
    useEffect(() => {
      const id = setInterval(() => setNow(/* @__PURE__ */ new Date()), 1e3);
      return () => clearInterval(id);
    }, []);
    return /* @__PURE__ */ React.createElement("main", null, /* @__PURE__ */ React.createElement("header", null, /* @__PURE__ */ React.createElement("small", null, "\u041B\u0430\u0431\u043E\u0440\u0430\u0442\u043E\u0440\u043D\u0430\u044F \u0440\u0430\u0431\u043E\u0442\u0430 \u2116 11 \xB7 \u041F\u0418\u0437-231"), /* @__PURE__ */ React.createElement("h1", null, "ES6 \u0438 React.js"), /* @__PURE__ */ React.createElement("p", null, "\u041E\u043B\u0435\u0433 \u0414\u043E\u043B\u0433\u043E\u043F\u043E\u043B\u043E\u0432 \xB7 \u041F\u0440\u0438\u043A\u043B\u0430\u0434\u043D\u0430\u044F \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0442\u0438\u043A\u0430")), /* @__PURE__ */ React.createElement("section", null, /* @__PURE__ */ React.createElement("small", null, "01 / JSX"), /* @__PURE__ */ React.createElement("h2", null, "\u041C\u043E\u044F \u043B\u044E\u0431\u0438\u043C\u0430\u044F \u0435\u0434\u0430"), /* @__PURE__ */ React.createElement("ul", null, /* @__PURE__ */ React.createElement("li", null, "\u041F\u0435\u043B\u044C\u043C\u0435\u043D\u0438"), /* @__PURE__ */ React.createElement("li", null, "\u041F\u0438\u0446\u0446\u0430"), /* @__PURE__ */ React.createElement("li", null, "\u0411\u043B\u0438\u043D\u044B"))), /* @__PURE__ */ React.createElement("section", { className: "wide mint" }, /* @__PURE__ */ React.createElement("small", null, "02\u201303 / \u041F\u0435\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0435 \u0438 \u0441\u0442\u0438\u043B\u0438"), /* @__PURE__ */ React.createElement("h2", { style: { color: "#14594d", fontSize: "clamp(24px, 3vw, 36px)" } }, "\u041F\u0440\u0438\u0432\u0435\u0442, ", lastName, " ", firstName, "!"), "\u0421\u0447\u0430\u0441\u0442\u043B\u0438\u0432\u043E\u0435 \u0447\u0438\u0441\u043B\u043E ", /* @__PURE__ */ React.createElement("b", null, lucky)), /* @__PURE__ */ React.createElement("section", { className: "wide" }, /* @__PURE__ */ React.createElement("small", null, "04 / \u041F\u043E\u0432\u0442\u043E\u0440\u043D\u043E\u0435 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u0438\u0435 \u043A\u043E\u043C\u043F\u043E\u043D\u0435\u043D\u0442\u043E\u0432"), /* @__PURE__ */ React.createElement("div", { className: "pair" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(Heading, null), /* @__PURE__ */ React.createElement(List, null)), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(Heading, null), /* @__PURE__ */ React.createElement(List, null)))), /* @__PURE__ */ React.createElement("section", null, /* @__PURE__ */ React.createElement("small", null, "05 / \u041C\u043E\u0434\u0443\u043B\u0438"), /* @__PURE__ */ React.createElement("h2", null, "\u0427\u0438\u0441\u043B\u043E \u03C0"), /* @__PURE__ */ React.createElement("ul", null, /* @__PURE__ */ React.createElement("li", null, "\u03C0 = ", math_default), /* @__PURE__ */ React.createElement("li", null, "2\u03C0 = ", doublePi()), /* @__PURE__ */ React.createElement("li", null, "3\u03C0 = ", triplePi()))), /* @__PURE__ */ React.createElement("section", { className: "dark" }, /* @__PURE__ */ React.createElement("small", null, "06 / \u041F\u0440\u0438\u0432\u0435\u0442\u0441\u0442\u0432\u0438\u0435"), /* @__PURE__ */ React.createElement(Greeting, { date: now }), /* @__PURE__ */ React.createElement("p", null, "\u041F\u043E \u0432\u0440\u0435\u043C\u0435\u043D\u0438 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430")), /* @__PURE__ */ React.createElement("section", { className: "wide" }, /* @__PURE__ */ React.createElement("small", null, "07 / \u041F\u0440\u043E\u043F\u0441\u044B \xB7 \u0423\u0447\u0435\u0431\u043D\u044B\u0435 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u044B"), /* @__PURE__ */ React.createElement("div", { className: "contacts" }, people2.map(([name, photo, phone, email]) => /* @__PURE__ */ React.createElement(Contact, { key: email, name, photo, phone, email })))), /* @__PURE__ */ React.createElement(Counter, null), /* @__PURE__ */ React.createElement("section", { className: "mint" }, /* @__PURE__ */ React.createElement("small", null, "09 / \u041A\u0435\u043C\u0435\u0440\u043E\u0432\u043E \xB7 UTC+7"), /* @__PURE__ */ React.createElement("time", null, now.toLocaleTimeString("ru-RU", { timeZone: "Asia/Novokuznetsk" })), /* @__PURE__ */ React.createElement("button", { onClick: () => setNow(/* @__PURE__ */ new Date()) }, "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u0432\u0440\u0435\u043C\u044F")), /* @__PURE__ */ React.createElement(Welcome, null), /* @__PURE__ */ React.createElement("footer", null, "\u0424\u043E\u0442\u043E \u0434\u043B\u044F \u043F\u0440\u0438\u043C\u0435\u0440\u0430 \xB7 ", /* @__PURE__ */ React.createElement("a", { href: "https://randomuser.me/photos" }, "Random User")));
  }

  // index.js
  var people = [
    ["\u0410\u043D\u043D\u0430 \u041C\u0438\u0440\u043E\u043D\u043E\u0432\u0430", "44", "+1 202 555 0101", "anna@example.com"],
    ["\u0418\u0432\u0430\u043D \u0412\u043E\u043B\u043A\u043E\u0432", "32", "+1 202 555 0102", "ivan@example.com"],
    ["\u0415\u043B\u0435\u043D\u0430 \u041E\u0440\u043B\u043E\u0432\u0430", "68", "+1 202 555 0103", "elena@example.com"]
  ];
  ReactDOM.render(/* @__PURE__ */ React.createElement(App, { people }), document.getElementById("root"));
})();
