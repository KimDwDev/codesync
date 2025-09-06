'use strict';
import { subject,postFetch,getCookie,djangoUrl,chapterNumber,topicNumber,makeParseDatasFunction,makeBookSection,makeBookMain,toggled,makeBookContents } from "./main_function.js"
import { closeSidebar } from "./main_base.js"



class codeTutorInit {
  constructor() {
    this.cookies = getCookie("csrftoken")
    this.datas = {}
    this.chapter_number = parseInt(chapterNumber) - 1
    this.topic_number = parseInt(topicNumber)
    this.total_number = 0
    this.parse_chapters = []
    this.parse_topics = {}
    this.contents = []
  }

  init() {
    window.addEventListener("DOMContentLoaded",(event) => {
      const nickname = localStorage.getItem('nickname')
      const newCodetutorPromise = new Promise((resolve,reject) => {
        if (!nickname) {
          reject("아이디가 존재하지 않습니다.")
        }
        else {
          resolve(subject)
        }
      })
    newCodetutorPromise
    .then( async (origin_subject) => {
      const url = `${djangoUrl}/book/codetutor/get/`
      const datas = await postFetch(url,this.cookies,{origin_subject})
      return datas
    })
    .then(datas => {
      this.datas = datas["message"]
      const chapters = datas["message"]["chapter"]
      const topics = datas["message"]["topic"]
      return {chapters,topics}
    }).then(datas => {
      const { parseChapterDatas,parseTopicDataDics } = makeParseDatasFunction(datas["chapters"],datas["topics"])
      this.parse_chapters = parseChapterDatas
      this.parse_topics = parseTopicDataDics
      const bookSection = makeBookSection(this.parse_chapters,this.parse_topics)
      makeBookMain(bookSection)
      return 0
    }).then(async (pass) => {
      const url = `${djangoUrl}/book/codetutor/contents/`
      const chapter = this.parse_chapters[this.chapter_number]
      const contentsDatas = await postFetch(url,this.cookies,{chapter})
      return contentsDatas["contents"]
    }).then(datas => {
      this.contents = datas
      this.total_number = Array.from(datas).length
      closeSidebar()
      makeBookContents(datas,this.topic_number)
      return 0
    })
    .catch(err => {
      alert("다시 로그인 해주시길 바랍니다.")
      throw new Error(err)
    })
  })
  }
  clickBtn() {
    document.addEventListener("click", async (event) => {
      if (event.target.id === "chapterName" || event.target.id === "upBtn") {
        const motherDiv = event.target.closest("div")
        const chapter = motherDiv.dataset.chapter
        const picIDiv =  Array.from(document.querySelectorAll("#upBtn")).filter(iDiv => iDiv.dataset.chapter === chapter)
        const picUlDiv = Array.from(document.querySelectorAll("#topicList")).filter(ulDiv => ulDiv.dataset.chapter === chapter)
        toggled(picUlDiv[0],picIDiv[0])
      }
      else if (event.target.id === "closeButton" || event.target.id === "closeSideBar") {
        closeSidebar()
      }
      else if (event.target.id === "topicItem") {
        const mainChapter = event.target.closest("li")
        const chapter = mainChapter.dataset.chapter
        this.topic_number = parseInt(mainChapter.dataset.topic_number)
        const newContentsPromise = new Promise((resolve) => {
          if (chapter) {
            resolve(chapter)
          }
        })
        newContentsPromise
        .then(async(chapter) => {
          const url = `${djangoUrl}/book/codetutor/contents/`
          closeSidebar()
          const contentsDatas = await postFetch(url,this.cookies,{chapter})
          return contentsDatas["contents"]
        })
        .then(datas => {
          this.contents = datas
          this.total_number = Array.from(datas).length
          makeBookContents(datas,this.topic_number)
          return 0
        })
        .catch(err => {
          console.log(err)
          throw new Error("에러발생")
        })
      }
      else if(event.target.id === "footerRightButton" || event.target.id === "footerRightButtonIbutton") {
        if (this.topic_number < this.total_number) {
          this.topic_number += 1
          makeBookContents(this.contents,this.topic_number)
        }
      }
      else if (event.target.id === "footerLeftButton" || event.target.id === "footerLeftButtonIbutton") {
        if (this.topic_number > 1) {
          this.topic_number -= 1
          makeBookContents(this.contents,this.topic_number)
        }
      }
    })
  }
}

const codetutor= new codeTutorInit
codetutor.init()
codetutor.clickBtn()