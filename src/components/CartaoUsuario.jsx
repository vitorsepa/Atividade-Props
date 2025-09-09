function CartaoUsuario({ nome, email, cargo }) {
    return (
      <div style={{ border: '1px solid #ccc', padding: '1rem', marginBottom: '1rem' }}>
        <p><strong>Nome:</strong> {nome}</p>
        <p><strong>Email:</strong> {email}</p>
        <p><strong>Cargo:</strong> {cargo}</p>
      </div>
    );
  }
  
  export default CartaoUsuario;
  