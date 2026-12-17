import "./App.css";
import { Container } from "./components/Container";
import { Item } from "./components/Item";
import { Title } from "./components/Title";
import { TxtSearch } from "./components/TxtSearch";
import { Button } from "./components/Button";
import React from "react";

import { useTasks } from "./hooks/useTasks";

function App() {
  const { completed, total, searchValue, setSearchValue, searchTasks } =
    useTasks();

  return (
    <React.Fragment>
      <Title completed={completed} total={total}></Title>
      <TxtSearch
        searchValue={searchValue}
        setSearchValue={setSearchValue}
      ></TxtSearch>
      <Container>
        {searchTasks.map((item) => {
          return (
            <Item key={item.id} text={item.text} completed={item.completed} />
          );
        })}
      </Container>
      <Button></Button>
    </React.Fragment>
  );
}

export default App;
