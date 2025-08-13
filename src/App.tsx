import { Container } from "@mantine/core";
import { Outlet } from "@tanstack/react-router";

function App() {
  return (
    <Container>
      <Outlet /> 
    </Container>
  );
}

export default App;
