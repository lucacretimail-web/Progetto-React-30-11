import './App.css'
import MyButton from './components/MyButton'
import ImageWithButton from './components/ImageWithButton'
import reactLogo from './assets/reactLogo.png'
import webDev from './assets/webDev.png'

// App: colonna centrata con bottoni e immagini
const App = () => (
  <main className="app">
    <MyButton text="Sono un button" />
    <div className="gallery">
      <ImageWithButton src={reactLogo} alt="Logo React" />
      <ImageWithButton src={webDev} alt="Sviluppatore web" />
      <div className="side-button">
        <MyButton text="Sono un terzo button, sto da un'altra parte" />
      </div>
    </div>
    <MyButton text="Sono un nuovo button, sto altrove" />  </main>
)

export default App