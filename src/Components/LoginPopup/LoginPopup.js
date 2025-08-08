import React, { useEffect, useState } from 'react'
import './LoginPopup.css'
import crossIcon from '../../asserts/Fronted end/cross_icon.png'
import { useNavigate } from 'react-router-dom';

const LoginPopup = (props) => {

    const [currState, setCurrState] = useState('Sign up');
    const [credential, setCredential] = useState({ name: '', email: '', password: '' });
    const { setShowLogin } = props;
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault(); // Prevent page reload
        const { name, email, password } = credential;

        try {
            let response;
            if (currState === 'Sign up') {
                // Sign Up API Call
                response = await fetch('http://localhost:5000/api/auth/createuser', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ name, email, password }),
                });
            } else {
                // Login API Call
                response = await fetch('http://localhost:5000/api/auth/login', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ email, password }),
                });
            }

            const json = await response.json();
            console.log('API Response:', json);

            if (json.success) {
                // Save user data to localStorage
                localStorage.setItem(`token_${credential.email}`, json.authtoken)
                localStorage.setItem(`id_${email}`, json.user.id);  // Storing the user's profile image
                localStorage.setItem('email', credential.email);
                navigate('/profile');
                window.location.reload(); // Reload to apply changes

                // Redirect to profile page
                navigate('/profile');
            } else {
                alert('Invalid credentials');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('An error occurred. Please try again.');
        }
    };

    const onChange = (e) => {
        setCredential({ ...credential, [e.target.name]: e.target.value });
    };

    useEffect(() => {
        console.log('Credential updated:', credential);
    }, [credential]);


    return (
        <div className='login-popup'>
            <div className='login-container'>
                <div className='login-title'>
                    <h2>{currState}</h2>
                    <img onClick={() => setShowLogin(false)} src={crossIcon} />
                </div>
                <div className='login-inputs'>
                    {currState === 'Login' ? <></> : <input type='text' placeholder='Your name' name='name' id='name' value={credential.name} onChange={onChange} required />}
                    <input type='email' placeholder='Your email' name='email' id='email' value={credential.email} onChange={onChange} required />
                    <input type='password' placeholder='Password' name='password' id='password' value={credential.password} onChange={onChange} required />
                </div>
                <button onClick={handleSubmit}>{currState === 'Sign up' ? "Create a account" : "Login"}</button>
                <div className='login-condition'>
                    <input type='checkbox' required />
                    <p>By continuing, i agree to the terms of use & policy</p>
                </div>
                {currState === 'Login' ? <p>Create a new account? <span onClick={() => setCurrState('Sign up')}>Click here</span> </p> : <p>Already have an account? <span onClick={() => setCurrState('Login')}>Click here</span> </p>}
            </div>
        </div>
    )
}

export default LoginPopup