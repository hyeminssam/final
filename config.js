/* =========================================================
 * 1학년 6반 1년 마무리 - 설정 파일
 * 새 버전이 나와도 이 파일은 그대로 두고 index.html만 바꾸면 됩니다.
 * ========================================================= */
window.APP_CONFIG = {
  // ① Apps Script 웹 앱 주소 (배포 후 나오는 https://script.google.com/macros/s/..../exec)
  API_URL: "https://script.google.com/macros/s/AKfycbyjzBrl_4t515A5Od1j6dLIRHHusgDsmzTETSrfih8XeK0kYyLhcx8mQmYWwotfrNDA/exec",

  // ② 올해 연도 (시상식 화면에 표시)
  YEAR: 2026,

  // ③ 반 이름
  CLASS_NAME: "1학년 6반",

  // ④ 담임 선생님 이름 (영상 마지막 화면)
  TEACHER_NAME: "혜민쌤",

  // ⑤ 라면 선택지 (사 올 라면에 맞게 자유롭게 고치세요)
  //    물을 따라 버려야 하는 볶음면은 교실에서 번거로워 일부러 뺐어요.
  RAMEN_OPTIONS: [
    "신라면 컵", "진라면 순한맛 컵", "진라면 매운맛 컵", "육개장 사발면",
    "튀김우동 큰사발", "김치사발면", "새우탕 큰사발", "오징어짬뽕 컵", "너구리 컵"
  ]
};
