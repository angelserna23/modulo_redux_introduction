import AddTaskForm from "../AddTaskForm";
import TaskList from "../TaskList";
import { AppContainer, AppHeader, HeaderTitle } from "./styles";

const App = () => {
  return (
    <AppContainer>
      <AppHeader>
        <HeaderTitle>ToDo List App</HeaderTitle>
      </AppHeader>
      <AddTaskForm />
      <TaskList />
    </AppContainer>
  )
}

export default App;
