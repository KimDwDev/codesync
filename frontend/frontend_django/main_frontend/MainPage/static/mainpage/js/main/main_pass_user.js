'use strict';
import { currenturl } from './main_function.js'

document.addEventListener("click", (event) => {
  if (event.target.id === "subjectBtn") {
    const nickname = localStorage.getItem("nickname")
    if (nickname) {
      const url = `${currenturl}/auth/dashboard/${nickname}/`
      window.location.href = url
    }
    else {
      alert("로그인을 먼저 해주시길 바랍니다.")
      throw new Error("로그인이 먼저 되어야 함")
    }
  }
})