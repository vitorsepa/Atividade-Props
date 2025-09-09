function Alerta({ mensagem, ehErro }) {
    const estilo = {
      padding: '1rem',
      borderRadius: '5px',
      color: ehErro ? 'red' : 'green',
      backgroundColor: ehErro ? '#ffe5e5' : '#e5ffe5',
      border: `1px solid ${ehErro ? 'red' : 'green'}`,
      marginBottom: '1rem'
    };
  
    return <div style={estilo}>{mensagem}</div>;
  }
  
  export default Alerta;
  