'use strict';
const starTtext1 = "welcome bnvs"
const starTtext2 = "BNVS와 함께할 유능한 인재를 기다리고 있습니다."

console.log(starTtext1)
console.log(starTtext2)

// 기본 설정 함수들 
// nav bar icon userinfo click시 popup--------------------------------------------------
function togglePopup(display) {
  var userInfoPopup = document.getElementById("userInfo-popup-dash");

  // display 인자에 따라 팝업 상태 설정
  if (display) {
      userInfoPopup.style.display = "block";
      setTimeout(function () {
          userInfoPopup.style.opacity = "1";
      }, 10);
  } else {
      userInfoPopup.style.opacity = "0";
      setTimeout(function () {
          userInfoPopup.style.display = "none";
      }, 500); // 트랜지션 시간과 일치해야 합니다.
  }
}

// userInfo 버튼 클릭 이벤트
document.getElementById("userInfo-dash").addEventListener("click", function(event) {
  var userInfoBtn = this;
  var userInfoPopup = document.getElementById("userInfo-popup-dash");

  // 팝업창의 top 위치 설정
  userInfoPopup.style.top = (userInfoBtn.offsetTop + userInfoBtn.offsetHeight + 15) + "px";

  // 팝업창의 right 위치 설정
  // 전체 창 너비에서 버튼의 오른쪽 위치까지의 거리를 계산
  var distanceFromRight = window.innerWidth - (userInfoBtn.offsetLeft + userInfoBtn.offsetWidth);
  
  userInfoPopup.style.right = distanceFromRight + "px";

  var computedStyle = window.getComputedStyle(userInfoPopup);
  if (computedStyle.display === "none") {
      togglePopup(true);
      event.stopPropagation();
  }
});

// 윈도우 클릭 이벤트 - 팝업이 열려있으면 닫기
window.addEventListener("click", function () {
  var userInfoPopup = document.getElementById("userInfo-popup-dash");
  if (window.getComputedStyle(userInfoPopup).display !== "none") {
      togglePopup(false);
  }
});

// ESC 키 이벤트 - 팝업이 열려있으면 닫기
window.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
      var userInfoPopup = document.getElementById("userInfo-popup-dash");
      if (window.getComputedStyle(userInfoPopup).display !== "none") {
          togglePopup(false);
      }
  }
});


const getFetch = async (url) => {
  try {
    const response = await fetch(url,{
      method : "get",
      headers : {
        "Content-Type" : "application/json"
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
 
document.addEventListener("click",async (event) => {
  if (event.target.id === "logoutPopup") {
    const origin_url = document.querySelector("#popUpItems").dataset.nestjsurl
    const url = `${origin_url}/auth/logout/`
    localStorage.removeItem("nickname")
    const message = await getFetch(url)
    alert(message["message"])
    window.location.href = "/"
  }
})
