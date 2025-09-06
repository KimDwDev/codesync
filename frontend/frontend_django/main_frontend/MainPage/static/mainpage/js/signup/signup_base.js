'use strict';
import { checkData,postFetch,nestjsUrl,currentUrl } from "./signup_function.js"

class LoginClass {
  constructor() {
    this.datas = {
      "email" : document.querySelector("#email"),
      "password" : document.querySelector("#password"),
      "confirm_password" : document.querySelector("#confirm_password"),
      "nickname" : document.querySelector("#nickname"),
      "bnvs_token" : document.querySelector("#bnvs_token"),
      "csm" : document.querySelector("#userForm").dataset.csm
    }
    this.dataNames = ["email","password","confirm_password","nickname","bnvs_token"]
    this.parseData = {}
  }

  clickSubmit() {
    document.addEventListener("click", async (event) => {
      if (event.target.id === "submitBtn") {
        this.dataNames.forEach(name => {this.parseData[name] = this.datas[name].value})
        this.parseData["csm"] =  this.datas["csm"]
        checkData(this.parseData)
        const url = `${nestjsUrl}/user/signup/`
        const message = await postFetch(url,this.parseData)
        if (message) {
          alert(message["message"])
          window.location.href = currentUrl
        }
      }
    })
  }
}

const login = new LoginClass
login.clickSubmit()