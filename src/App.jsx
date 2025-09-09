// src/App.jsx
import ListaDeTarefas from './components/ListaDeTarefas';

function App() {
  const minhasTarefas = [
    'Estudar na escola',
    'Almoçar',
    'Trabalhar',
    'Voltar pra casa'
  ];

  return (
    <div>
      <ListaDeTarefas tarefas={minhasTarefas} />
    </div>
  );
}

export default App;
