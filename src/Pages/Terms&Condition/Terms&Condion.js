import React from 'react';
import './Terms&Condition.css';

const TermsAndConditions = () => {
  return (
    <div className="terms-container">
      <h1 className='terms-heading'>Terms and Conditions</h1>
      <p>Welcome to DevWorld's TV. By accessing this website, you agree to be bound by the following terms and conditions:</p>
      
      <h2>1. Acceptance of Terms</h2>
      <p>By using our website, you agree to comply with and be legally bound by these terms.</p>

      <h2>2. Use of Website</h2>
      <p>You agree to use the website only for lawful purposes and not to engage in any activities that may harm the site or its users.</p>

      <h2>3. Intellectual Property</h2>
      <p>All content on this website, including text, graphics, and logos, is the property of DevWorld's TV and is protected by copyright laws.</p>

      <h2>4. Limitation of Liability</h2>
      <p>We are not liable for any damages resulting from the use of this website.</p>

      <h2>5. Changes to Terms</h2>
      <p>We reserve the right to modify these terms at any time. Continued use of the website means you accept the new terms.</p>

      <h2>6. Contact Us</h2>
      <p>If you have any questions about these Terms and Conditions, please contact us at <a style={{color: 'green'}} href="mailto:usman228452@gmsi.coom">usman228452@gmsi.coom</a>.</p>
    </div>
  );
};

export default TermsAndConditions;
