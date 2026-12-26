/* Link mời: mở trang kèm #1234 là vào thẳng bàn 1234 */
{const link=()=>location.href.split('#')[0]+'#'+room.name.slice(4);const b=document.createElement('button');b.className='go';b.textContent='Chép link mời';b.hidden=true;$('top').insertBefore(b,$('snd'));
 const st=document.createElement('style');st.textContent='@media(max-width:620px){#top{flex-wrap:wrap;justify-content:space-between;row-gap:6px}#top b{order:9;flex:1 0 100%;text-align:center}#top button{padding:4px 10px}}';document.head.append(st);
 b.onclick=async()=>{try{await navigator.clipboard.writeText(link());toast('Đã chép, dán gửi cho bạn nhé')}catch(e){toast(link())}};
 let auto=location.hash.slice(1),shown='';if(!/^\d{4}$/.test(auto))auto='';
 setInterval(()=>{if(auto&&lob&&!room&&!solo){const c=auto;auto='';enter(c,false)}
  b.hidden=!room;const h=room?'#'+room.name.slice(4):'';if(h!==shown){shown=h;history.replaceState(null,'',h||location.pathname+location.search)}},250);
 addEventListener('hashchange',()=>{const c=location.hash.slice(1);if(/^\d{4}$/.test(c)&&!room)auto=c})}
