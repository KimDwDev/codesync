'use strict';
import { getCookie,getFetch,djangoUrl,makeTotalStudyBox,currentUrl,nickname } from "./main_function.js"

const clickChapterUrl =  (origin_subject,name,idx) => (event) => {
  if (event.target.id === name) {
    const chapter_number = idx + (idx+1)
    const url = `${currentUrl}/codetutor/${nickname}/${origin_subject}/${chapter_number}/1/`
    window.location.href = url
  }
}

class MainBookInit {
  constructor() {
    this.cookies = getCookie("csrftoken")
    this.datas = {}
    this.chapterNames = ["chapterOne","chapterTwo","chapterThree"]
  }
  
  init() {
    window.addEventListener("DOMContentLoaded", async (event) => {
      const nickname = localStorage.getItem("nickname")
      
      const newTotalStudyPromise = new Promise((resolve,reject) => {
        if (!nickname) {
          alert("로그인 후 이용해주시길 바랍니다.")
          window.location.href = "/"
          reject(false)
        }
        else {
          const url = `${djangoUrl}/book/dashboard/get/`
          resolve(url)
        }
      })
      newTotalStudyPromise
      .then(async(url)=> {
        const datas = await getFetch(url,this.cookies)
        return datas["message"]
      })
      .then(datas => {
        this.datas = datas
        makeTotalStudyBox(datas)
        return 0
      })
      .then(pass => {
        this.chapterNames.forEach((name,idx) => {
          document.addEventListener("click",clickChapterUrl(this.datas["subject"][0]["origin_subject"],name,idx))
          document.removeEventListener("click",clickChapterUrl(this.datas["subject"][0]["origin_subject"],name,idx))
        })
        return 0
      })
      .catch(err => {
        throw err
      })
    })
  }
}

const dashboardInit = new MainBookInit
dashboardInit.init()