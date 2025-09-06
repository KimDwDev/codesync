'use strict';

window.addEventListener("DOMContentLoaded",(event) => {
  const nickname = localStorage.getItem("nickname")
  if (nickname) {
    document.querySelector("#loginStatus").innerHTML = `
    <div class="nav-hello fs-4">${nickname}님 <i class="fas fa-hand-paper fa-lg fa-rotate-45 ms-1" style="color: #ffd753;"></i></div>
    <div id="logoutBtn" class="btn btn-warning btn-signup btn-lg fw-bold ms-3">Sign Out</div>
    `
  }
})

