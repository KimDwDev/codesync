'use strict';

export const nestjsUrl = document.querySelector(".updateContainer").dataset.nestjsurl

export const getFetch = async ( url ) => {
  try {
    const response = await fetch(url , {
      method : "get",
      headers : {
        "Content-Type" : "application/json"
      }
    })
    if (!response.ok){
      if (response.status === 502) {
      alert("다시 로그인 해주세요.")
      throw new Error("에러 발생")}
      else {
        console.log(response.status)
        throw new Error("에러 발생")
      }
    }
    const data = await response.json()
    return data

  } 
  catch(err) {
    throw err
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
      console.log(response.status)
      throw new Error("에러가 발생했습니다.")
    }
    const data = await response.json()
    return data

  }
  catch(err) {
    throw err
  }
}

export const makeInitBox = (origin,box) => {
  const names = Object.keys(box)
  Array.from(names).forEach(name => {
    if (name === "gender" ) {
      box[name].innerHtml = `
      <option selected>${origin[name]}</option>
      <option value="남자">남자</option>
      <option value="여자">여자</option>
      `
    }
    else if (name === "group") {
      box[name].innerHtml = `
      <option selected>${origin[name]}</option>
      <option value="student">학생</option>
      <option value="employee">회사원</option>
      <option value="developer">개발자</option>
      <option value="free">무직</option>
      `
    }
    else if (name === "introduce") {
      document.querySelector("#intValue").innerHTML = origin[name]
    }
    else {
      box[name].value = origin[name]
    }
  })
}

export const check_update_data = (datas) => {
  const first_name = datas["first_name"]
  if (first_name.length > 10) {
    document.querySelector(".error_first_name").innerHTML = "성은 10글자를 넘길수 없습니다."
    throw new Error("이름(성) 양식에 어긋남")
  }
  else {
    document.querySelector(".error_first_name").innerHTML = ""
  }

  const last_name = datas["last_name"]
  if (last_name.length > 30) {
    document.querySelector(".error_last_name").innerHTML = "이름은 30글자를 넘길수 없습니다."
    throw new Error("이름 양식에 어긋남")
  }
  else {
    document.querySelector(".error_last_name").innerHTML = ""
  }

  const gender = datas["gender"]
  if (gender !== "성별" && gender !== "man" && gender !== "woman") {
    alert("성별을 정확히 입력해주시길 바랍니다.")
    throw new Error("성별 입력에 오류가 발생")
  }
  
  const group = datas["group"]
  if (group !== "그룹" && group !== "student" && group !== "employee" && group !== "developer" && group !== "free") {
    alert("그룹을 정확히 입력해주시길 바랍니다.")
    throw new Error("그룹 입력에 오류가 발생")
  }

  const phone_test = /^[0-9]*$/;
  const phone_1 = datas["phone_1"]
  const phone_2 = datas["phone_2"]
  const phone_3 = datas["phone_3"]
  if (!phone_test.test(phone_1) ||  !phone_test.test(phone_2) || !phone_test.test(phone_3)) {
    document.querySelector(".error_phone").innerHTML = "전화번호는 0~9 까지만 입력이 가능합니다."
    throw new Error("0~9만 입력가능")
  }
  else {
    document.querySelector(".error_phone").innerHTML = ""
  }

  const introduce = datas["introduce"]
  if (introduce.length > 300) {
    document.querySelector(".error_introduce").innerHTML = "자기소개는 300자까지만 적을수 있습니다."
    throw new Error("300자가 넘어갔음")
  }
}