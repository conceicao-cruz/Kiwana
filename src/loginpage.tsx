import "./login.css";

export default function LoginPage() {
  return (
    <div className="login-page">

      <div className="login-card">

        <h1>Kiwana</h1>

        <p>
          Bem-vindo de volta à tua jornada na tecnologia.
        </p>

        <form>

          <input
            type="email"
            placeholder="Email"
          />

          <input
            type="password"
            placeholder="Palavra-passe"
          />

          <button type="submit">
            Entrar
          </button>

        </form>

      </div>

    </div>
  );
}