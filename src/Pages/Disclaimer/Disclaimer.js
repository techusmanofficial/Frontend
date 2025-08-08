import React from 'react';
import './Disclaimer.css';

const Disclaimer = () => {
  return (
    <div className="disclaimer-container">
      <h1 className='disclaimer-heading'>Disclaimer</h1>

      <section>
        <h2>1. General Information</h2>
        <p>
          The information provided on this website is for general informational purposes only. All content is provided in good faith; however, we make no representation or warranty of any kind regarding the accuracy, adequacy, validity, reliability, availability, or completeness of any information on the site.
        </p>
      </section>

      <section>
        <h2>2. External Links Disclaimer</h2>
        <p>
          Our website may contain links to external websites that are not provided or maintained by us. Please note that we do not guarantee the accuracy, relevance, timeliness, or completeness of any information on these external websites.
        </p>
      </section>

      <section>
        <h2>3. Professional Advice Disclaimer</h2>
        <p>
          The content on this site is not intended to be a substitute for professional advice. Always seek the advice of qualified professionals with any questions you may have regarding legal, financial, medical, or other matters.
        </p>
      </section>

      <section>
        <h2>4. Limitation of Liability</h2>
        <p>
          Under no circumstances shall we be liable for any loss or damage, including without limitation, indirect or consequential loss or damage, arising from the use of this website.
        </p>
      </section>

      <section>
        <h2>5. Consent</h2>
        <p>
          By using our website, you hereby consent to our disclaimer and agree to its terms.
        </p>
      </section>

      <section>
        <h2>6. Contact Us</h2>
        <p>
          If you have any questions about this disclaimer, you can contact us at <strong>usman228452@gmail.com</strong>.
        </p>
      </section>
    </div>
  );
};

export default Disclaimer;
