'use strict';

export const nestjsUrl = document.querySelector("#mainContainer").dataset.nestjsurl 
export const djangoUrl = document.querySelector("#mainContainer").dataset.djangourl 
export const currentUrl = document.querySelector("#mainContainer").dataset.currenturl 
export const subject = document.querySelector("#mainContainer").dataset.subject
export const chapterNumber = document.querySelector("#mainContainer").dataset.chapternumber
export const topicNumber = document.querySelector("#mainContainer").dataset.topicnumber

export const getCookie = (name) => {
  let value = "; " + document.cookie;
  let parts = value.split("; " + name + "=");
  if (parts.length === 2) return parts.pop().split(";").shift();
}

export const getFetch = async (url,cookies) => {
  try {
    const response = await fetch(url, {
      method : "get",
      headers : {
        "Content-Type" : "application/json",
        "X-CSRFToken" : cookies
      }
    })
    if (!response.ok) {
      console.log(response.status)
      throw new Error("오류 발생")
    }
    const data = await response.json()
    return data
  }
  catch(err) {
    throw err
  }
}

export const postFetch = async (url,cookies,datas) => {
  try {
    const response = await fetch(url, {
      method : "post",
      headers : {
        "Content-Type" : "application/json",
        "X-CSRFToken" : cookies
      },
      body : JSON.stringify(datas)
    })
    if (!response.ok) {
      console.log(response.status)
      throw new Error("오류 발생")
    }
    const data = await response.json()
    return data
  }
  catch(err) {
    throw err
  }
}

export const makeParseDatasFunction = (chapters,topics) => {
  const parseChapterDataDics =  Array.from(chapters).sort((a,b) => a.chapterNumber - b.chapterNumber)
  const parseChapterDatas = parseChapterDataDics.map(chapter => chapter["chapter"])

  const parseTopicDataDics = {}
  parseChapterDatas.forEach(chapterName => {
    parseTopicDataDics[chapterName] = []
    Array.from(topics).forEach((topic) => {
      if (topic["chapter"] === chapterName ) {
        parseTopicDataDics[chapterName].push(topic)
      }
    })
  })
  parseChapterDatas.forEach(chapterName => {
    parseTopicDataDics[chapterName] = parseTopicDataDics[chapterName].sort((a,b) => a.topic_Number - b.topic_Number).map(top => top["topic"])
  })

  return { parseChapterDatas,parseTopicDataDics }
}

export const makeBookSection = (chapters,topics) => {
  const chapterTextBox = (chapter) => `
  <div class="chapterToggle">
    <div id="chapterName" class="chapterName" data-chapter="${chapter}">${chapter}</div>
    <div id="chapterToggle2" class="chapterToggle2" data-chapter="${chapter}"><i id="upBtn" class="fas fa-lg fa-chevron-up" data-chapter="${chapter}"></i></div>
  </div>
  `

  const topicTextBox = (chapter,chapter_number,topics) =>  {
    const chapterUlLists = document.createElement("ul");
    chapterUlLists.id = "topicList"; // id 속성 설정
    chapterUlLists.className = "topicList"; // class 속성 설정
    chapterUlLists.style.display = "none"; // style 속성 설정
    chapterUlLists.dataset.chapter = chapter; // dataset 속성 설정
    chapterUlLists.dataset.chapter_number = chapter_number; // dataset 속성 설정

    Array.from(topics).forEach((topic,idx) => {
      const topicElement = document.createElement("li")
      topicElement.id = "topicItem"
      topicElement.dataset.chapter = chapter
      topicElement.dataset.topic = topic 
      topicElement.dataset.topic_number = idx +1 
      topicElement.innerHTML = topic
      chapterUlLists.appendChild(topicElement)
    })

    return chapterUlLists.outerHTML
  }

  const bookToggleBox = Array.from(chapters).map((chapter,idx) =>{ 
    let chapterBox = chapterTextBox(chapter)
    const PickTopicBox = topics[chapter]
    const addChapBox = topicTextBox(chapter,idx+1,PickTopicBox)
    chapterBox += addChapBox
    return chapterBox  
  })

  return bookToggleBox
}

export const makeBookMain = (sectionList) => {
  Array.from(sectionList).forEach(section => {
    document.querySelector("#sidebar").innerHTML += section
  })
}

export const toggled = (topicList,upBtn) => {
  if (topicList.style.display === "none" || topicList.style.display === "") {
      topicList.style.display = "block";
      upBtn.classList.remove("fa-chevron-down");
      upBtn.classList.add("fa-chevron-up");
  } else {
      topicList.style.display = "none";
      upBtn.classList.remove("fa-chevron-up");
      upBtn.classList.add("fa-chevron-down");
  }
}

export const makeBookContents = (contentsBox,number) => {
  const bookSection = document.querySelector("#book-section")
  const headItems = {
    "chapter" : document.querySelector("#headChap"),
    "topic" : document.querySelector("#headTopic"),
  }
  const countItems = {
    "currentNums" : document.querySelector("#topic-count-current"),
    "totalNums" : document.querySelector("#topic-count-total"),
  }
  const countValues = {
    "currentNums" : number,
    "totalNums" : Array.from(contentsBox).length
  }
  const nowDatas = contentsBox[number-1]
  const nowContents = nowDatas["Contents"]

  bookSection.innerHTML = nowContents
  Array.from(Object.keys(headItems)).forEach(head => {
    headItems[head].innerHTML = `> ${nowDatas[head]}`
  })
  Array.from(Object.keys(countItems)).forEach(count => {
    countItems[count].innerHTML = countValues[count]
  })
} 

export const codeOutputs = () => {
  const codeToggle = document.getElementById("code-output-toggle")
  const currentBottom = window.getComputedStyle(codeToggle).bottom;
  if (currentBottom === "-505px") {
    codeToggle.style.bottom = "6.5%"
  }
}

export const makeCodeFunc = (code,cookies) => {
  const newCodePromise = new Promise((resolve) => {
    if (code) {
      resolve(code)
    }
  })
  newCodePromise
  .then(async(code) => {
    const url = `${djangoUrl}/code/codetutor/codeeditor/`
    const output = await postFetch(url,cookies,{code})
    return output["output"]
  })
  .then(output => {
    document.querySelector('#output').innerHTML = output
    codeOutputs()
    return 0
  })
  .catch(err => {
    throw new Error("에러발생")
  }) 
}