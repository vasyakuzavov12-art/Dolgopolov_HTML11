import App from "./App.jsx"

const people = [
  ["Анна Миронова", "44", "+1 202 555 0101", "anna@example.com"],
  ["Иван Волков", "32", "+1 202 555 0102", "ivan@example.com"],
  ["Елена Орлова", "68", "+1 202 555 0103", "elena@example.com"]
]
ReactDOM.render(<App people={people}/>, document.getElementById("root"))
