import { useState } from "react";

function Auth() {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  return { token, user };
}

export default Auth;
