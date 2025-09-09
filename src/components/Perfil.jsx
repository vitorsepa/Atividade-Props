function Perfil({ nome = "Visitante Anônimo", idade = 0 }) {
    return (
      <p>
        Nome: {nome} | Idade: {idade}
      </p>
    );
  }
  
  export default Perfil;
  