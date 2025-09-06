'use strict';

// 시작 언어 
const startText1 = "BNVS에 오신걸 환영합니다."
const startText2 = "BNVS는 뛰어난 인재를 기다립니다."

console.log(startText1)
console.log(startText2)


export const getCookie = (name) => {
  let value = "; " + document.cookie;
  let parts = value.split("; " + name + "=");
  if (parts.length === 2) return parts.pop().split(";").shift();
}


export const requestGet = async (url, cookie=undefined) => {
  try {
    const response = await fetch(url, {
      method : "get",
      headers : {
        "Content-Type" : 'application/json',
        "X-CSRFToken" : cookie
      }
    })
    if (!response.ok) {
      throw new Error("오류가 발생했습니다.")
    }
    const getData  = await response.json()
    return getData
  }
  catch(err) {
    throw err
  }
}