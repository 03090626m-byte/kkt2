(function loadK(i){
  const u=[
    "https://testingcf.jsdelivr.net/gh/03090626m-byte/kkt2@main/kkt-v5.js",
    "https://gcore.jsdelivr.net/gh/03090626m-byte/kkt2@main/kkt-v5.js",
    "https://fastly.jsdelivr.net/gh/03090626m-byte/kkt2@main/kkt-v5.js",
    "https://cdn.jsdelivr.net/gh/03090626m-byte/kkt2@main/kkt-v5.js"
  ];
  if(i>=u.length){document.body.innerHTML="<div style='padding:24px;font-size:13px'>⚠️ 网络波动，请刷新重试</div>";return}
  let ok=0;const s=document.createElement("script"),t=setTimeout(()=>{if(!ok){s.onerror=null;loadK(i+1)}},2500);
  s.src=u[i];s.onload=()=>{ok=1;clearTimeout(t)};s.onerror=()=>{clearTimeout(t);loadK(i+1)};document.body.appendChild(s);
})(0);
