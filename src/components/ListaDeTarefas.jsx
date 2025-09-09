function ListaDeTarefas({ tarefas }) {
    return (
      <div>
        <h2>Minhas Tarefas</h2>
        <ul>
          {tarefas.map((tarefa, index) => (
            <li key={index}>{tarefa}</li>
          ))}
        </ul>
      </div>
    );
  }
  
  export default ListaDeTarefas;
  