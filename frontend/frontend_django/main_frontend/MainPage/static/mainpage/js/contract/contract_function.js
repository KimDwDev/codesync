'use strict';

export const checkBox =(name,nameDatas,send_datas) => (event)  => {
  if (event.target.id === name) {
    const data = document.querySelector(`#${name}`)
    data.dataset.value === "yes" ? data.dataset.value = "no" : data.dataset.value = 'yes'
    const dataName = nameDatas[name]
    send_datas[dataName] = !send_datas[dataName]
  }
}

export const postFetch = async  (url,datas) => {
  try {
    const response = await fetch(url, {
      method : "post",
      headers : {
        "Content-Type" : "application/json"
      },
      body : JSON.stringify(datas)
    })
    if (!response.ok) {
      if (response.status === 502) {
        alert("필수 이용 약간은 모두 동의해 주시길 바랍니다.")
        throw new Error("필수 이용 약간 동의 바람")
      }
    }
    const data = await response.json()
    return data
  }
  catch(err) {
    throw err
  }
}

export const checkData = (dataList) => {
  if (dataList["check1"] === "false" || dataList["check2"] === "false" || dataList["choice"] === undefined  ) {
    alert("필수 사항은 모두 체크해 주시길 바랍니다.")
    throw new Error("필수는 모두 체크해 주시길 바랍니다.")
  }

}

export const nestjsUrl = document.querySelector("#accordionExample1").dataset.nestjsurl

export const currentUrl = document.querySelector("#accordionExample1").dataset.currenturl