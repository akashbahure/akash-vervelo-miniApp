// src/components/PageLayout.tsx
import { Container, Title, Paper } from "@mantine/core";
import type { ReactNode } from "react";
import { NavBar } from "./NavBar";

type PageLayoutProps = {
  title: string;
  children: ReactNode;
};

export const PageLayout = ({ title, children }: PageLayoutProps) => {
  return (
    <Container size="xs">
      <NavBar />
      <Title align="center" mb="md">{title}</Title>
      <Paper align="center" shadow="sm" p="md" radius="md">
        {children}
      </Paper>
    </Container>
  );
};
