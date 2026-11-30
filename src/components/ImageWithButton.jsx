// ImageWithButton: immagine con sotto un bottone senza stile
const ImageWithButton = ({ src, alt }) => (
  <>
    <img src={src} alt={alt} width="256" />
    <button>Sono un button collegato alle immagini</button>
  </>
)

export default ImageWithButton