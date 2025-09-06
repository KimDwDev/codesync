'use strict';
import {  postGetLogout,nestjsUrl } from "./main_function.js"

document.addEventListener("click", async (event) => {
  if (event.target.id === "logoutBtn") {
    localStorage.removeItem("nickname")
    const url = `${nestjsUrl}/auth/logout/`
    const message =  await postGetLogout(url)
    window.location.href = "/"
  }
})