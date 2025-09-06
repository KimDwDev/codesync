'use strict';

export const checkData = (dataDic) => {
  const email = dataDic["email"]
  const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!regex.test(email)) {
    document.querySelector(".error_email").innerHTML = "이메일 형식에 맞지 않습니다."
    throw new Error("이메일 형식에 맞지 않음")
  }
  else {
    document.querySelector(".error_email").innerHTML = ""
  }

  const password = dataDic["password"]
  if (password.length < 4) {
    document.querySelector(".error_password").innerHTML = "비밀번호는 최소 4글자 입니다."
    throw new Error("비밀번호 형식에 맞지 않음")
  }
  else if (password.length > 16) {
    document.querySelector(".error_password").innerHTML = "비밀번호는 최대 16글자 입니다."
    throw new Error("비밀번호 형식에 맞지 않음")
  }
  else {
    document.querySelector(".error_password").innerHTML = ""
  }

}

export const postFetch = async (url,datas) => {
  try {
    const response = await fetch(url,{
      method : "post",
      headers : {
        "Content-Type" : "application/json"
      },
      body : JSON.stringify(datas)
    })
    if (!response.ok) {
      if (response.status === 404) {
        document.querySelector(".error_email").innerHTML = "이메일이 틀립니다."
        throw new Error("오류 발생")
      }
      else if (response.status === 403) {
        document.querySelector(".error_password").innerHTML ="비밀번호가 다릅니다."
        throw new Error("비밀번호가 문제 있음")
      }
      else {
        alert ("서버에 오류가 발생했습니다.")
        throw new Error("오류발생")
      }
    
    }
    const data = await response.json()
    return data
  }
  catch(err) {
    throw err
  }
}

export const nestjsUrl = document.querySelector("#loginBox").dataset.nestjsurl
export const currenturl = document.querySelector(".container").dataset.currenturl

export const postGetLogout = async (url) => {
  try {
    const response = await fetch(url, {
      method : "get",
      headers : {
        "Content-Type" : "application/json"
      }
    })
    if (!response.ok) {
      console.log(response.status)
      throw new Error("오류 발생")
    }

    const data  = await response.json()
    return data

  }
  catch(err) {
    throw err
  }
}