
import PropTypes from 'prop-types'
import React, {useState} from 'react'
import pic01 from '../images/pic01.jpg'
import pic02 from '../images/pic02.jpg'
import gio from '../images/gio.jpeg'
import ale from '../images/ale.jpeg'
import emailjs from 'emailjs-com';
import Snackbar from '@mui/material/Snackbar';
import SnackbarContent from '@mui/material/SnackbarContent';

export default function Main(props) {

  const [isFormValid, setIsFormValid] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: ''
  }); 

  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const handleSnackbarOpen = () => {
    setSnackbarOpen(true);
  };

  const handleSnackbarClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    setSnackbarOpen(false);
  };

  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  const sendContactForm= (e) => {
    e.preventDefault();
    emailjs.sendForm('service_jvnl04b', 'template_nlgk3vm', e.target.form, '0VEetdClQaNNhp-ot')
      .then((result) => {
        console.log('Email inviata:', result.text);
      }, (error) => {
        console.log('Errore:', error.text);
      });
    handleSnackbarOpen();
  }

  const validateForm = (form) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (form.email !== '' && !emailRegex.test(form.email)) {
      return false;
    }
    return form.name !== '' && form.email !== '' && form.message !== '';
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setContactForm((prevForm) => {
      const updatedForm = { ...prevForm, [name]: value };
      const isValid = validateForm(updatedForm);
      setIsFormValid(isValid);
      // console.log(updatedForm); 
      return updatedForm;
    });
  };

  const clearForm = () => {
    setContactForm({
      name: '',
      email: '',
      message: ''});
  };

  let close = (
    <div
      className="close"
      onClick={() => {
        props.onCloseArticle()
      }}
    ></div>
  )

  return (
    <div
      ref={props.setWrapperRef}
      id="main"
      style={props.timeout ? { display: 'flex' } : { display: 'none' }}
    >
      <article
        id="intro"
        className={`${props.article === 'intro' ? 'active' : ''} ${
          props.articleTimeout ? 'timeout' : ''
        }`}
        style={{ display: 'none' }}
      >
        <h2 className="major">Intro</h2>
        {/* <span className="image main">
          <img src={pic01} alt="" />
        </span> */}
        <p>
          Aenean ornare velit lacus, ac varius enim ullamcorper eu. Proin
          aliquam facilisis ante interdum congue. Integer mollis, nisl amet
          convallis, porttitor magna ullamcorper, amet egestas mauris. Ut
          magna finibus nisi nec lacinia. Nam maximus erat id euismod egestas.
          By the way, check out my <a href="#work">awesome work</a>.
        </p>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis
          dapibus rutrum facilisis. Class aptent taciti sociosqu ad litora
          torquent per conubia nostra, per inceptos himenaeos. Etiam tristique
          libero eu nibh porttitor fermentum. Nullam venenatis erat id
          vehicula viverra. Nunc ultrices eros ut ultricies condimentum.
          Mauris risus lacus, blandit sit amet venenatis non, bibendum vitae
          dolor. Nunc lorem mauris, fringilla in aliquam at, euismod in
          lectus. Pellentesque habitant morbi tristique senectus et netus et
          malesuada fames ac turpis egestas. In non lorem sit amet elit
          placerat maximus. Pellentesque aliquam maximus risus, vel sed
          vehicula.
        </p>
        {close}
      </article>

      <article
        id="work"
        className={`${props.article === 'work' ? 'active' : ''} ${
          props.articleTimeout ? 'timeout' : ''
        }`}
        style={{ display: 'none' }}
      >
        <h2 className="major">Cosa Facciamo</h2>
        <span className="image main">
          <img src={pic02} alt="" />
        </span>
        <p style={{ textAlign: 'justify' }}>
          Con una profonda conoscenza delle tecnologie più avanzate e delle ultime tendenze del web, 
          siamo pronti a trasformare la tua visione in una realtà digitale di successo.
        </p>
        <p style={{ textAlign: 'justify' }}>
          Cosa Offriamo:

          <ul>
            <li><strong>Soluzioni Personalizzate</strong>: Ogni sito web è unico e progettato su misura per rispondere alle esigenze specifiche della tua attività.</li> 
            <li><strong>Design Accattivante</strong>: Creiamo interfacce utente intuitive e visivamente attraenti che catturano l’attenzione dei tuoi clienti.</li>
            <li><strong>Ottimizzazione SEO</strong>: Miglioriamo la visibilità del tuo sito sui motori di ricerca per attirare più visitatori e potenziali clienti.</li>
            <li><strong>Supporto Continuo</strong>: Offriamo assistenza e aggiornamenti costanti per garantire che il tuo sito rimanga sempre al passo con i tempi.</li>
          </ul>
        </p>
        {close}
      </article>

      <article
        id="about"
        className={`${props.article === 'about' ? 'active' : ''} ${
          props.articleTimeout ? 'timeout' : ''
        }`}
        style={{ display: 'none' }}
      >
        <h2 className="major">Chi siamo</h2>
        <span className="image main">
          <img 
            src={gio} 
            alt="Giovanni" 
            style={{ borderRadius: '100%', padding: '20px', filter: isHovered ? 'grayscale(0%)' : 'grayscale(100%)' }} 
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          />
          <img 
            src={ale} 
            alt="Alessandro" 
            style={{ borderRadius: '100%', padding: '20px', filter: isHovered ? 'grayscale(0%)' : 'grayscale(100%)' }} 
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          />
        </span>
        <p style={{ textAlign: 'justify' }}>
          Siamo Giovanni ed Alessandro, due professionisti che sviluppano soluzioni web presso un'azienda internazionale leader nel settore biomedicale. 
          Abbiamo esperienze complementari che ci permettono di affrontare ogni progetto web con una visione a 360 gradi. <br />
          Giovanni, con oltre 15 anni di esperienza nel settore, ha una conoscenza approfondita delle migliori tecnologie e tendenze del mondo web, sapendo trasformare le idee in realtà digitali di qualità.
          Alessandro, sviluppatore da più di 5 anni e con un dottorato di ricerca sull'intelligenza artificiale, porta un approccio innovativo ed analitico, capace di affrontare anche le sfide più complesse. <br />
        </p>
        <p style={{ textAlign: 'justify' }}>
          Insieme, uniamo le nostre forze per offrirti soluzioni complete, innovative e su misura per le tue esigenze.
        </p>
        {close}
      </article>

      <article
        id="contact"
        className={`${props.article === 'contact' ? 'active' : ''} ${
          props.articleTimeout ? 'timeout' : ''
        }`}
        style={{ display: 'none' }}
      >
        <h2 className="major">Contattaci</h2>
        <form>
          <div className="field half first">
            <label htmlFor="name">Nome</label>
            <input type="text" name="name" id="name"
              value={contactForm.name} onChange={(e) => handleInputChange(e, 'name')} />
          </div>
          <div className="field half">
            <label htmlFor="email">Email</label>
            <input type="text" name="email" id="email"
              value={contactForm.email} onChange={(e) => handleInputChange(e, 'email')} />
          </div>
          <div className="field">
            <label htmlFor="message">Messaggio</label>
            <textarea name="message" id="message" rows="4"
              value={contactForm.message} onChange={(e) => handleInputChange(e, 'message')}></textarea>
          </div>
          <ul className="actions">
            <li>
              <input type="button" value="Invia" className="special" onClick={sendContactForm} disabled={!isFormValid} />
            </li>
            <li>
              <input type="reset" value="Reset" onClick={clearForm}/>
            </li>
          </ul>
        </form>
        {          
          /* <ul className="icons">
          <li>
            <a
              href="https://twitter.com/HuntaroSan"
              className="icon fa-twitter"
            >
              <span className="label">Twitter</span>
            </a>
          </li>
          <li>
            <a href="https://codebushi.com" className="icon fa-facebook">
              <span className="label">Facebook</span>
            </a>
          </li>
          <li>
            <a href="https://codebushi.com" className="icon fa-instagram">
              <span className="label">Instagram</span>
            </a>
          </li>
          <li>
            <a
              href="https://github.com/codebushi/gatsby-starter-dimension"
              className="icon fa-github"
            >
              <span className="label">GitHub</span>
            </a>
          </li>
        </ul> */}
        {close}
      </article>
      <div>
        <Snackbar
          anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
          open={snackbarOpen}
          autoHideDuration={6000}
          onClose={handleSnackbarClose}
        >
          <SnackbarContent
            message="Email inviata con successo!"
            style={{ backgroundColor: '#577F5D', color: 'white', borderRadius: '5px', justifyContent: 'center'}}
          />
        </Snackbar>
      </div>
    </div>
  )
}

Main.propTypes = {
  route: PropTypes.object,
  article: PropTypes.string,
  articleTimeout: PropTypes.bool,
  onCloseArticle: PropTypes.func,
  timeout: PropTypes.bool,
  setWrapperRef: PropTypes.func.isRequired,
}
