'use strict';

export const checkData = (dataDic) => {
  const email = dataDic["email"]
  const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!regex.test(email)) {
    document.querySelector(".error_email").innerHTML = "이메일 형식을 지켜주시길 바랍니다."
    throw new Error("이메일 형식이 잘못되었음")
  }
  else {
    document.querySelector(".error_email").innerHTML = ""
  }

  const password = dataDic["password"]
  if (password.length < 4) {
    document.querySelector(".error_password").innerHTML = "비밀번호는 최소 4글자입니다."
    throw new Error('비밀번호 형식에 맞지 않음')
  }
  else if (password.length > 16) {
    document.querySelector(".error_password").innerHTML = "비밀번호는 최대 16글자입니다."
    throw new Error('비밀번호 형식에 맞지 않음')
  }
  else {
    document.querySelector(".error_password").innerHTML = ""
  }

  const confirm_password = dataDic["confirm_password"]
  if (confirm_password !== password) {
    document.querySelector(".error_confirm_password").innerHTML = "비밀번호가 서로 다릅니다."
    throw new Error("비밀번호 확인 형식에 맞지 않음")
  }
  else {
    document.querySelector(".error_confirm_password").innerHTML = ""
  }

  const nickname = dataDic["nickname"]
  if (nickname.length < 3) {
    document.querySelector(".error_nickname").innerHTML = "닉네임은 최소3글자 입니다."
    throw new Error("닉네임 형식에 맞지 않음")
  }
  else if (nickname.length > 16) {
    document.querySelector(".error_nickname").innerHTML = "닉네임은 최대 16글자 입니다."
    throw new Error('닉네임 형식에 맞지 않음')
  }
  else {
    document.querySelector('.error_nickname').innerHTML = ""
  }

  const bnvs_token = dataDic["bnvs_token"]
  if (!bnvs_token) {
    document.querySelector(".error_bnvs_token").innerHTML = "bnvs 토큰은 입력해주시길 바랍니다."
    throw new Error("bnvs 토큰 형식에 맞지 않음")
  }
  else {
    document.querySelector(".error_bnvs_token").innerHTML = ""
  }
}

export const postFetch = async (url,datas) => {
  try {
    const response = await fetch(url,{
      method : "post",
      headers : {
        'Content-Type' : 'application/json'
      },
      body : JSON.stringify(datas)
    })
    if (!response.ok) {
      if (response.status === 406) {
        document.querySelector(".error_email").innerHTML = "이미 존재하는 이메일 입니다."
        throw new Error("이메일이 존재합니다.")
      }
      else if (response.status === 304) {
        document.querySelector(".error_nickname").innerHTML = "이미 존재하는 닉네임 입니다."
        throw new Error("존재하는 닉네임")
      }
      else if (response.status === 424) {
        document.querySelector(".error_bnvs_token").innerHTML = "이 bnvs token은 이미 사용중 입니다."
        throw new Error("이 bnvs token은 이미 사용중입니다.")
      }
      else if (response.status === 404) {
        document.querySelector(".error_bnvs_token").innerHTML = "이 bnvs token은 존재하지 않습니다. 다시 확인해주시길 바랍니다."
        throw new Error("bnvs 토큰이 존재하지 않음 ")
      }
      else if (response.status ===  400) {
        alert ("이용약간에 오류가 발생했습니다. 다시 체크해 주시길 바랍니다.")
        throw new Error('이용약간에 오류 발생')
      }
      else { 
        alert("서버에 오류가 발생했습니다. bnvs 홈페이지에 문의 주시길 바랍니다.")
        throw new Error('오류 발생')
      }
    }
    const data = await response.json()
    return data
  }
  catch(err) {
    throw err
  }
}

export const nestjsUrl = document.querySelector("#userForm").dataset.nestjsurl
export const currentUrl = document.querySelector("#userForm").dataset.currenturl