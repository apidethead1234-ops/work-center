(()=>{
  const text=document.querySelector('#statusText'),dot=document.querySelector('#dot'),onlineLink=document.querySelector('#onlineLink');
  const primary=onlineLink?.getAttribute('href');
  const fallback='./offline.html';
  const primaryLabel=onlineLink?.textContent;
  function render(){
    const on=navigator.onLine;
    if(text)text.textContent=on?'เชื่อมต่อเครือข่าย':'ไม่มีอินเทอร์เน็ต · ใช้ทางเข้าสำรองออฟไลน์';
    if(dot)dot.classList.toggle('on',on);
    if(onlineLink&&primary){
      onlineLink.setAttribute('href',on?primary:fallback);
      onlineLink.removeAttribute('aria-disabled');
      onlineLink.textContent=on?primaryLabel:'เปิดทางเข้าสำรองออฟไลน์';
      onlineLink.title=on?'เปิดระบบออนไลน์':'เปิดคำแนะนำและไฟล์ที่เตรียมไว้ใน Google Sheets ออฟไลน์';
    }
  }
  window.addEventListener('online',render);window.addEventListener('offline',render);
  window.addEventListener('pageshow',render);
  if(onlineLink)onlineLink.addEventListener('click',render);
  render();
  if('serviceWorker'in navigator&&document.body.dataset.sw){
    navigator.serviceWorker.register(document.body.dataset.sw).then(()=>{let e=document.querySelector('#cache');if(e)e.textContent='เตรียมหน้าเปิดระบบออฟไลน์แล้ว'}).catch(()=>{let e=document.querySelector('#cache');if(e)e.textContent='ยังไม่พร้อมเปิดตัวทางเข้าออฟไลน์'});
  }
})();
