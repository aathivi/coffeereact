import React ,{useState} from 'react'
import '../../components/Reg.css'

function Reg(){
    const[issignupActive,setissignupActive]=useState(false);

    // Signup form state
    const [signupData, setSignupData] = useState({
        name: '',
        email: '',
        password: ''
    });

    // Signin form state
    const [signinData, setSigninData] = useState({
        email: '',
        password: ''
    });

    const handleSignUpclick=()=>{
        setissignupActive(true);

    }
    const handleSignInclick=()=>{
        setissignupActive(false);
       
    }

    const handleSignupChange = (e) => {
        setSignupData({
            ...signupData,
            [e.target.name]: e.target.value
        });
    };

    const handleSigninChange = (e) => {
        setSigninData({
            ...signinData,
            [e.target.name]: e.target.value
        });
    };

    const handleSignupSubmit = (e) => {
        e.preventDefault();
        console.log('Signup Data:', signupData);
        alert('Signup successful! Check console for data.');
        setSignupData({ name: '', email: '', password: '' }); // Reset form
    };

    const handleSigninSubmit = (e) => {
        e.preventDefault();
        console.log('Signin Data:', signinData);
        alert('Signin successful! Check console for data.');
        setSigninData({ email: '', password: '' }); // Reset form
    };
    
    return(
        <>
        <div className={`container ${issignupActive?'right-panel-active':''}`} id='container'>
    {/* signup form */}
        <div className="form-container sign-up-container">
            <form action="#" onSubmit={handleSignupSubmit}>
                <h1>Create Account</h1>
                <input type="text" name="name" placeholder="Name" value={signupData.name} onChange={handleSignupChange} />
                <input type="email" name="email" placeholder="Email" value={signupData.email} onChange={handleSignupChange} />
                <input type="password" name="password" placeholder="Password" value={signupData.password} onChange={handleSignupChange} />
                <button type="submit">Sign Up</button>
            </form>
        </div>  

    {/* signin form */}
        <div className="form-container sign-in-container">
            <form action="#" onSubmit={handleSigninSubmit}>
                <h1>Sign In</h1>
                <input type="email" name="email" placeholder="Email" value={signinData.email} onChange={handleSigninChange} />
                <input type="password" name="password" placeholder="Password" value={signinData.password} onChange={handleSigninChange} />
                <a href="#">Forgot your password?</a>
                <button type="submit">Sign In</button>
            </form>                                                                 
    
</div>


    {/* overlay  */}
        <div className="overlay-container">
            <div className="overlay">
                <div className="overlay-panel overlay-left">    
                    <h1>Welcome Back!</h1>
                    <p>To keep connected with us please login with your personal info</p>
                    <button className="ghost" id="signIn" onClick={handleSignInclick}>Sign In</button>
                </div>
                <div className="overlay-panel overlay-right">
                    <h1>Hello, Friend!</h1>
                    <p>Enter your personal details and start journey with us</p>
                    <button className="ghost" id="signUp" onClick={handleSignUpclick}>Sign Up</button>
                </div>
            </div>
            </div>

        </div>
        </>
    )
}
export default Reg;