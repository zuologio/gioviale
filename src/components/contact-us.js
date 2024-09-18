import React, {useState} from 'react';
import emailjs from 'emailjs-com';
import Snackbar from '@mui/material/Snackbar';
import SnackbarContent from '@mui/material/SnackbarContent';
import LoadingOverlay from 'react-loading-overlay-ts';

function ContactUs() {
  const [isFormValid, setIsFormValid] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: ''
  }); 
  const [isLoading, setIsLoading] = useState(false);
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

  
  const sendContactForm = (e) => {
    e.preventDefault();
    setIsLoading(true);
    emailjs.sendForm('ZedCodeSmtp', 'template_nlgk3vm', e.target.form, '0VEetdClQaNNhp-ot')
      .then((result) => {
        setIsLoading(false);
        handleSnackbarOpen();
        clearForm();
      }, (error) => {
        console.log('Errore:', error.text);
      });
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
      message: ''
    });
  };

  return (
    <>
      <h2 className="major">Contattaci</h2>
      <LoadingOverlay
        active={isLoading}
        spinner
        text='Invio mail in corso...'
      >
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
              <input type="reset" value="Reset" onClick={clearForm} />
            </li>
          </ul>
        </form>
      </LoadingOverlay>
      <div>
        <Snackbar
          anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
          open={snackbarOpen}
          autoHideDuration={6000}
          onClose={handleSnackbarClose}
        >
          <SnackbarContent
            message="Email inviata con successo!"
            style={{ backgroundColor: '#577F5D', color: 'white', borderRadius: '5px', justifyContent: 'center' }}
          />
        </Snackbar>
      </div>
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
    </>
  )
}


export default ContactUs