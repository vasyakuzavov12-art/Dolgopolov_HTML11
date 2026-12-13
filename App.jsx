import Heading from "./Heading.jsx"
import List from "./List.jsx"
import pi, {doublePi, triplePi} from "./math.js"

const {useState,useEffect} = React
const firstName = "Олег", lastName = "Долгополов", lucky = 7

function Greeting({date}){
  const h = date.getHours()
  return <h2>{h < 12 && h >= 5 ? "Good Morning" : h >= 12 && h < 18 ? "Good Afternoon" : "Good Night"}</h2>
}

function Contact({name,photo,phone,email}){
  return <article><img src={photo+".jpg"} alt={name}/><h3>{name}</h3>{phone}<br/>{email}</article>
}

function Counter(){
  const [value,setValue] = useState(0)
  return <section><small>08 / Хуки</small><h2>Счётчик</h2>
    <div className="row"><button onClick={()=>setValue(x=>x-1)}>−</button>
    <strong aria-live="polite">{value}</strong><button onClick={()=>setValue(x=>x+1)}>+</button></div></section>
}

function Welcome(){
  const [input,setInput] = useState("")
  const [name,setName] = useState("")
  return <section><small>10 / Форма</small><h2 aria-live="polite">Привет{name && ", "+name}!</h2>
    <form onSubmit={e=>{e.preventDefault();setName(input.trim())}}>
      <input aria-label="Ваше имя" placeholder="Ваше имя" value={input} maxLength={40} onChange={e=>setInput(e.target.value)}/>
      <button>Отправить</button>
    </form></section>
}

export default function App({people}){
  const [now,setNow] = useState(()=>new Date())
  useEffect(()=>{
    const id = setInterval(()=>setNow(new Date()),1000)
    return ()=>clearInterval(id)
  },[])
  return <main>
    <header><small>Лабораторная работа № 11 · ПИз-231</small><h1>ES6 и React.js</h1>
      <p>Олег Долгополов · Прикладная информатика</p></header>
    <section><small>01 / JSX</small><h2>Моя любимая еда</h2><ul><li>Пельмени</li><li>Пицца</li><li>Блины</li></ul></section>
    <section className="wide mint"><small>02–03 / Переменные и стили</small>
      <h2 style={{color:"#14594d",fontSize:"clamp(24px, 3vw, 36px)"}}>Привет, {lastName} {firstName}!</h2>
      Счастливое число <b>{lucky}</b></section>
    <section className="wide"><small>04 / Повторное использование компонентов</small>
      <div className="pair"><div><Heading/><List/></div><div><Heading/><List/></div></div></section>
    <section><small>05 / Модули</small><h2>Число π</h2><ul><li>π = {pi}</li><li>2π = {doublePi()}</li><li>3π = {triplePi()}</li></ul></section>
    <section className="dark"><small>06 / Приветствие</small><Greeting date={now}/><p>По времени устройства</p></section>
    <section className="wide"><small>07 / Пропсы · Учебные контакты</small>
      <div className="contacts">{people.map(([name,photo,phone,email])=>
        <Contact key={email} name={name} photo={photo} phone={phone} email={email}/>)}</div></section>
    <Counter/>
    <section className="mint"><small>09 / Кемерово · UTC+7</small>
      <time>{now.toLocaleTimeString("ru-RU",{timeZone:"Asia/Novokuznetsk"})}</time>
      <button onClick={()=>setNow(new Date())}>Обновить время</button></section>
    <Welcome/>
    <footer>Фото для примера · <a href="https://randomuser.me/photos">Random User</a></footer>
  </main>
}
