'use strict';

export const djangoUrl = document.querySelector("#dashboardContainer").dataset.djangourl

export const getCookie = (name) => {
  let value = "; " + document.cookie;
  let parts = value.split("; " + name + "=");
  if (parts.length === 2) return parts.pop().split(";").shift();
}

export const getFetch = async (url,cookies,datas) => {
  try {
    const response = await fetch(url,{
      method : 'get',
      headers : {
        "Content-Type" : "application/json",
        "X-CSRFToken" : cookies
      }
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

export const makeTotalStudyBox = (dataDic) => {
  const subjects = dataDic["subject"]
  const chapters = dataDic["chapter"]
  const topics = dataDic["topic"]
  const mainContents = document.querySelector(".plusStudy")
  Array.from(subjects).forEach(subject => {
    const pickChapterDatas = Array.from(chapters).filter(chapter => {
      if (chapter["origin_subject"] === subject["origin_subject"]) {
        return true
      }
      else {
        return false
      }
    })
    const chapterDataDic = {}
    pickChapterDatas.forEach(chapter => {
      const chapterName = chapter["chapter"]
      const topicDatas = topics.filter(topic => {
      if (topic["chapter"] === chapterName ) {
        return true
      }
      else {
        return false
      }
      })
      topicDatas.forEach(topic => {
        if (chapterDataDic[topic["chapter"]] >= 1 ) {
          chapterDataDic[topic["chapter"]] += 1
        }
        else {
          chapterDataDic[topic["chapter"]] = 1
        }
      })
    })
    const chapterKeys = Object.keys(chapterDataDic)
    let subjectBox = ChapterList(subject.subject)

    chapterKeys.forEach(key => {
      const chapKey = `<li>${key} : ${chapterDataDic[key]}</li>`
      subjectBox += chapKey
    })
    subjectBox += "</ul>"
    mainContents.innerHTML += subjectBox
  })
}

export const ChapterList = (subject) => `<ul id="${subject}" class="plusStudyData">${subject}`
export const currentUrl = document.querySelector("#dashboardContainer").dataset.currenturl
export const nickname = document.querySelector("#dashboardContainer").dataset.nickname