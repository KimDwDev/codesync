'use strict';
import { nestjsUrl,postFetch,checkData } from "./main_function.js"

class loginClass {
  constructor() {
    this.datas = {
      "email" : document.querySelector("#email"),
      "password" : document.querySelector("#password")
    }
    this.names = ["email","password"]
    this.parseDatas = {}
  }

  init () {
    document.addEventListener("click", async (event) => {
      if (event.target.id === "loginBtn") {
        this.names.forEach(name => {
          this.parseDatas[name] = this.datas[name].value
        })
        checkData(this.parseDatas)
        const url = `${nestjsUrl}/user/login/`
        const message = await postFetch(url,this.parseDatas)
        if (message) {
          alert("로그인 되었습니다.")
          localStorage.setItem("nickname",message["message"])
          window.location.href = "/"
        }
      }
    })
  }
}

const login = new loginClass
login.init()