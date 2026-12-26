# Ghép game.html + net.js + invite.js thành ../index.html (bản chạy bằng link)
import hashlib,base64,sys,pathlib
d=pathlib.Path(__file__).parent;s=(d/'game.html').read_text()
def r(a,b):
    global s
    assert s.count(a)==1,a; s=s.replace(a,b)
sri=(d/'mqtt.sri').read_text().strip()
r('<script>\nconst $=',f'<script src="https://cdn.jsdelivr.net/npm/mqtt@5.10.1/dist/mqtt.min.js" integrity="{sri}" crossorigin="anonymous"></script>\n<script>\n{(d/"net.js").read_text()}</script>\n<script>\nconst $=')
r('</script></body>',f'</script>\n<script>\n{(d/"invite.js").read_text()}</script></body>')
r('Cần đăng nhập Claude và được chủ trang mời; vẫn chơi với máy được.','Kiểm tra mạng rồi tải lại trang; vẫn chơi với máy được.')
r('Tạo bàn rồi gửi mã cho bạn, hoặc vào bàn đang mở.','Tạo bàn rồi gửi link mời, hoặc vào bàn đang mở. Tên và bàn của m hiện cho mọi người đang chơi.')
# rớt mạng giữa ván thì máy đánh thay, vào lại thì lấy lại ghế
r("p:x.p?String(x.p):null,","p:x.p?String(x.p):null,q:x.q?String(x.q):null,")
r("x.p=null;else","{x.q=x.p;x.p=null}else")
r("if(S.ph==='wait'||S.ph==='end')for","S.seats.forEach(x=>{if(x&&!x.p&&x.q&&has(x.q)){x.p=x.q;x.q=null;S.msg=x.n+' quay lại bàn';ch=true}});\n if(S.ph==='wait'||S.ph==='end')for")
(d.parent/'index.html').write_text(s)
