'use strict';

// 시작 언어 
const startText1 = "BNVS에 오신걸 환영합니다."
const startText2 = "BNVS는 뛰어난 인재를 기다립니다."

console.log(startText1)
console.log(startText2)

// 필요함수들 

// 현재 위치의 로케이션
export const currentUrl = window.location.href

// csrf 용 토큰
export const getCookie = (name) => {
  let value = "; " + document.cookie;
  let parts = value.split("; " + name + "=");
  if (parts.length === 2) return parts.pop().split(";").shift();
}