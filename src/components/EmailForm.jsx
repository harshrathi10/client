import { useEffect, useState } from 'react';
import './EmailForm.css';
import CaptchaWidget from './CaptchaWidget';

const EmailForm = () => {
  const [email, setEmail] = useState('');

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   if (window.CheckCaptcha && window.CheckCaptcha()) {
  //     console.log('Captcha Verified. Token:', window.CyberSiaraToken);
  //     console.log('Submitted email:', email);
  //     alert(`Email submitted: ${email}\nToken: ${window.CyberSiaraToken}`);
  //     setEmail('');
  //   } else {
  //     console.error('Captcha validation failed');
  //     alert('Please complete the captcha verification.');
  //   }
  // };
  const token = window.CyberSiaraToken;
  console.log(token);
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (window.CheckCaptcha && window.CheckCaptcha()) {
      const token = window.CyberSiaraToken;
      console.log('Token from window:', token);

      if (!token) {
        alert('Error: Token is missing from window.CyberSiaraToken!');
        return;
      }

      alert(`Token generated: ${token.substring(0, 10)}... (sending to server)`);

      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/captcha/validate`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ email, token }),
        });

        const data = await response.json();
        console.log('Backend response:', data);

        if (response.ok) {
          alert('Verification successful!');
        } else {
          alert('Verification failed.');
        }

      } catch (error) {
        console.error('Error submitting form:', error);
        alert('An error occurred. Please try again.');
      }
    } else {
      alert('Please complete the captcha.');
    }
    // console.log(window.CheckCaptcha)
  }

  useEffect(() => {
    const publicKey = import.meta.env.VITE_CYBERSIARA_PUBLIC_KEY;

    const initPayload = () => {
      if (window.InitCaptcha) {
        console.log("Initializing Captcha...");
        window.InitCaptcha(publicKey);
      } else {
        console.log("InitCaptcha not found yet, retrying...");
        setTimeout(initPayload, 500);
      }
    };

    initPayload();
  }, []);

  return (

    <div className="email-form-container">
      <h2 className="email-form-title">Stay Connected</h2>
      <form onSubmit={handleSubmit} className="email-form">
        <div className="form-group">
          <input
            type="email"
            className="form-input"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            aria-label="Email Address"
          />
        </div>
        <div className="SiaraShield"></div>
        {/* <CaptchaWidget /> */}
        <button type="submit" className="submit-btn CaptchaSubmit">
          Subscribe
        </button>
      </form>
    </div>
  );
};

export default EmailForm;
