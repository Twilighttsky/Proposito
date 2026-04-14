import './Login.css'

function Login() {
  return (
    <>
    <main>
        <header className='headerLogin'>
          <h2>Welcome</h2>
          <p>Efetue Login.</p>
        </header>
        <form>
            <div className="campos">
        
                      <label htmlFor="email">Email:</label>
                      <input type="email" id="email" name="email" required placeholder='Insira seu email'/>
            </div>
            <div className="campos">
                <label htmlFor="password" >Password:</label>
                <input type="password" id="password" name="password" required placeholder="Insira sua senha"/>
            </div>
            <button type="submit">Login</button>
        </form>
    </main>
    </>
  )
}

export default Login;