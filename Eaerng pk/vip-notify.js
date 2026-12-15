// ===== VIP SIDE NOTIFICATION - PURI WEBSITE KE LIYE =====
// Background ko kuch nahi karega, sirf side me notification aayega

function showVipNotify(msg, type){
  // Purana notification ho to hata do
  var old = document.getElementById('vipSideNotify');
  if(old) old.remove();

  var isError = (type === 'error');
  var isSuccess = (type === 'success' || !type);

  var div = document.createElement('div');
  div.id = 'vipSideNotify';
  div.style.cssText = "position:fixed;top:20px;right:20px;z-index:10000;max-width:320px;background:#0a1f14;border:2px solid #facc15;border-left:6px solid #22c55e;border-radius:14px;padding:14px 16px;color:white;display:flex;align-items:center;gap:12px;box-shadow:0 10px 30px rgba(0,0,0,.5);font-family:Arial,sans-serif;animation:vipSlideIn .4s ease;";

  var icon = isError ? '❌' : '👑';
  var title = isError ? 'Oops!' : 'Mubarak ho!';

  div.innerHTML = "<div style='font-size:28px;line-height:1'>"+icon+"</div>" +
  "<div style='flex:1'><div style='color:#facc15;font-weight:bold;font-size:14px;margin-bottom:2px'>"+title+"</div>" +
  "<div style='font-size:13px;line-height:1.4;color:#e8f5ee'>"+msg+"</div></div>" +
  "<div onclick=\"document.getElementById('vipSideNotify').remove()\" style='cursor:pointer;color:#94a3b8;font-size:18px;padding:0 4px'>×</div>";

  // Animation ke liye style ek baar add karo
  if(!document.getElementById('vipNotifyStyle')){
    var st = document.createElement('style');
    st.id = 'vipNotifyStyle';
    st.innerHTML = "@keyframes vipSlideIn{from{transform:translateX(100%);opacity:0}to{transform:translateX(0);opacity:1}}";
    document.head.appendChild(st);
  }

  document.body.appendChild(div);

  // 4 second baad khud hi gayab ho jayega
  setTimeout(function(){
    var n = document.getElementById('vipSideNotify');
    if(n) n.remove();
  }, 4000);
}

// Purane alert() ki jagah ab ye chalega - same kaam, VIP style me
// Jaise: showVipNotify('Plan Request Bhej Di Gayi!');
// Error ke liye: showVipNotify('Trx ID likhna zaroori hai!', 'error');