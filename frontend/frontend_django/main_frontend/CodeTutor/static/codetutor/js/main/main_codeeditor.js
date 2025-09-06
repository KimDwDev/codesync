'use strict';
import { getCookie,makeCodeFunc } from "./main_function.js"


class CodeEditorClass  {
  constructor() {
    this.code = () => editor.getValue()
    this.cookies = getCookie("csrftoken")
  }

  init () {
    document.addEventListener('keydown',(event) => {
      if (event.ctrlKey && event.key === "Enter") {
        event.preventDefault()
        const code = this.code()
        makeCodeFunc(code,this.cookies)
      }
    })

    document.addEventListener('click',(event) => {
      if (event.target.id === "run") {
        const code = this.code()
        makeCodeFunc(code,this.cookies)
      }
    })

  }
}

const codeinit = new CodeEditorClass
codeinit.init()