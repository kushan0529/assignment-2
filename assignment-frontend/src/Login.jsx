import { useState } from 'react';
import { useAuth } from './Context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [creds, setCreds] = useState({ username: '', password: '' });
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (await login(creds)) {
      navigate('/canvas');  // ✅ This will work now!
    }
  };

  return (
    <div style={{ maxWidth: 300, margin: '100px auto', padding: 20 }}>
      <h2>Login (admin/user)</h2>
      <form onSubmit={handleSubmit}>
        <input 
          placeholder="Username" 
          value={creds.username} 
          onChange={e => setCreds({...creds, username: e.target.value})}
          style={{display:'block',margin:'10px 0',padding:8,width:'100%'}} 
        />
        <input 
          type="password" 
          placeholder="Password" 
          value={creds.password} 
          onChange={e => setCreds({...creds, password: e.target.value})}
          style={{display:'block',margin:'10px 0',padding:8,width:'100%'}} 
        />
        <button type="submit" style={{width:'100%',padding:10}}>Login</button>
      </form>
    </div>
  );
};

export default Login;
