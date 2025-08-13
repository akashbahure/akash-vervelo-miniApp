import {
    createRouter,
    createRootRoute,
    createRoute,
  } from "@tanstack/react-router";
  import App from "./App";
  import { HomePage } from "./pages/HomePage";
  import { RegisterPage } from "./pages/RegisterPage";
  import { LoginPage } from "./pages/LoginPage";
  
  export const rootRoute = createRootRoute({
    component: App,
  });
  
  export const homeRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/",
    component: HomePage,
  });
  
  export const registerRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/register",
    component: RegisterPage,
  });
  
  export const loginRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/login",
    component: LoginPage,
  });
  
  const routeTree = rootRoute.addChildren([
    homeRoute,
    registerRoute,
    loginRoute,
  ]);
  
  export const router = createRouter({ routeTree });
  
  declare module "@tanstack/react-router" {
    interface Register {
      router: typeof router;
    }
  }
  