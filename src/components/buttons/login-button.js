import { useAuth0 } from "@auth0/auth0-react";
import React from "react";

export const LoginButton = () => {
  const { loginWithRedirect } = useAuth0();

  const handleLogin = async () => {
    await loginWithRedirect({
      appState: {
        returnTo: "/orders",
      },
      authorizationParams: {
      audience: process.env.REACT_APP_AUTH0_AUDIENCE,
      scope: "create:orders",
    },
  });

  };

  return (
    <button className="button__login" onClick={handleLogin}>
      Log In
    </button>
  );
};