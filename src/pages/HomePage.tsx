// src/pages/HomePage.tsx
import { PageLayout } from "../components/PageLayout";
import { Card, Text, Title, Group, Button } from "@mantine/core";
import { useNavigate } from "@tanstack/react-router";


export const HomePage = () => {
  const navigate = useNavigate();

  return (
    <PageLayout title="Welcome to Reusable UI Demo">
      <Card
        shadow="md"
        padding="lg"
        radius="md"
        withBorder
        style={{
          backgroundColor: "#f8f9fa",
          maxWidth: 500,
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        <Title order={2} style={{ marginBottom: 10 }}>
         Reusable UI Demo
        </Title>

        <Text size="sm" color="dimmed" style={{ marginBottom: 20 }}>
          This app demonstrates component structure & reusability using{" "}
          <strong>Mantine UI</strong> for styling and{" "}
          <strong>TanStack Router</strong> for navigation.
        </Text>

        <Group mt="md" >
          <Button variant="filled"  onClick={() => navigate({ to: "/register" })}>
            Register
          </Button>
          <Button variant="outline" onClick={() => navigate({ to: "/login" })}>
            Login
          </Button>
        </Group>
      </Card>
    </PageLayout>
  );
};
