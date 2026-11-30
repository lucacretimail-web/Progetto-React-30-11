import './MyButton.css'

// MyButton: bottone viola, il testo arriva da props
const MyButton = ({ text }) => <button className="my-button">{text}</button>

export default MyButton