import Alerta from './components/Alerta';

function App() {
  return (
    <div>
      <h1>Exemplo de Alertas</h1>
      <Alerta mensagem="Operação realizada com sucesso!" ehErro={false} />
      <Alerta mensagem="Erro ao processar os dados." ehErro={true} />
    </div>
  );
}

export default App;
