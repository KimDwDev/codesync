'use strict'
import { checkBox,nestjsUrl,currentUrl,postFetch,checkData } from "./contract_function.js"

// datas는 내가 전송할 데이터 
class contractFunction {
  constructor(datas) {
    this.datas = datas
    this.dataNameBox = {
      "flexCheckDefault1" : "check1",
      "flexCheckDefault2" : 'check2',
      "flexCheckDefault3" : "choice"
    }
  }

  initfunc(arrs,func) {
    Array.from(arrs).forEach(name => {
      document.addEventListener("change",func(name,this.dataNameBox,this.datas))
      document.removeEventListener("change",func(name,this.dataNameBox,this.datas))
    })
  }

  clickBtn (func,url) {
    document.addEventListener("click", async (event) => {
      if (event.target.id === "submitButton") {
        checkData(this.datas)
        const message = await func(url,this.datas)
        if (message) {
          window.location.href = `${currentUrl}/join/${message["message"]}/`
        }
      }
    })
  }
}

const initClass =new contractFunction({"check1":false,"check2":false,"choice":false})

initClass.initfunc(["flexCheckDefault1","flexCheckDefault2","flexCheckDefault3"],checkBox)
initClass.clickBtn(postFetch,`${nestjsUrl}/user/contract/`)