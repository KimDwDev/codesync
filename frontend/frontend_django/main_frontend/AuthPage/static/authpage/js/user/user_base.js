'use strict';
import { nestjsUrl,getFetch,makeInitBox,check_update_data, postFetch } from "./user_function.js"

const check_password_data = (datas) => {

  const password = datas["password"]
  if (password.length < 4){
    document.querySelector(".error_password").innerHTML = "비밀번호는 최소 4글자입니다."
    throw new Error("비밀번호 형식이 잘못되었습니다.")
  }
  else if (password.length > 16) {
    document.querySelector(".error_password").innerHTML = "비밀번호는 최대 16글자 입니다."
    throw new Error("비밀번호 형식이 잘못되었습니다.")
  }
  else {
    document.querySelector(".error_password").innerHTML = ""
  }

  const confirm_password = datas["confirm_password"]
  if (confirm_password !== password) {
     document.querySelector(".error_confirm_password").innerHTML = "비밀번호가 맞지 않습니다. 다시 확인해 주세요."
     throw new Error("비밀번호 확인 형식에 오류가 있음")
  }
  else {
    document.querySelector(".error_confirm_password").innerHTML =""
  }


}

class initClass {
  constructor() {
    this.selfint = {
      "first_name" : document.querySelector("#firstName"),
      "last_name" : document.querySelector("#lastName"),
      "gender" : document.querySelector(".gender"),
      "group" : document.querySelector(".group"),
      "phone_1" : document.querySelector(".firstNumber"),
      "phone_2" : document.querySelector(".middleNumber"),
      "phone_3" : document.querySelector(".lastNumber"),
      "introduce" : document.querySelector(".introduce")
    }
    this.selfpassword = {
      "password" : document.querySelector("#password"),
      "confirm_password" : document.querySelector("#confirm_password")
    }
  }


  start_user () {
    window.addEventListener("DOMContentLoaded",async (event) => {
      const nickname = localStorage.getItem("nickname")
      if (!nickname) {
        alert("로그인 후 이용해주시길 바랍니다.")
        window.location.href = "/"
      }
      const url = `${nestjsUrl}/auth/user/get/`
      const data = await getFetch(url)
      if (data) {
        makeInitBox(data,this.selfint)
  
      }
    })
  }

  update_user () {
    document.addEventListener("click",async(event) => {
      if (event.target.id === "userUpdate") {
        const names = Object.keys(this.selfint)
        const parseData = {}
        Array.from(names).forEach(name => {
          parseData[name] = this.selfint[name].value
        })
        check_update_data(parseData)
        const url = `${nestjsUrl}/auth/update/`
        const message = await postFetch(url,parseData)
        alert(message[message])
      }
      else if (event.target.id === "passwordBtn") {
        const names = Object.keys(this.selfpassword)
        const parseData = {}
        Array.from(names).forEach(name => {
          parseData[name] = this.selfpassword[name].value
        })
        check_password_data(parseData)
        const url = `${nestjsUrl}/auth/update/password/`
        const message = await postFetch(url,parseData)
        alert(message[message])
      }
    })
  }
}

const updateInit = new initClass
updateInit.start_user()
updateInit.update_user()