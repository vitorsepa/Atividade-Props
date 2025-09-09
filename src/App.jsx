import CartaoUsuario from './components/CartaoUsuario';

function App() {
  return (
    <div>
      <h1>Usuários</h1>
      <CartaoUsuario
        nome="Vitor C"
        email="vitor@gmail.com"
        cargo="Ser insano"
      />
      <CartaoUsuario
        nome="Vicenzo"
        email="vicenzo@gmail.com"
        cargo="Arrombado "
      />
    </div>
  );
}

export default App;
