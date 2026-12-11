(function(){
var K=window.K,F=K.F,C=K.C,G=10;
function mo(s){return {l:s.m1*G*s.d1,r:s.m2*G*s.d2}}
window.LESSON={id:'VL10-14',total:10,MINTH:9,chapter:'Chương 3 · Động lực học',
 title:'Bài 14. Momen lực. Điều kiện cân bằng của vật',
 intro:'Một lực làm vật quay mạnh hay yếu phụ thuộc vào cả độ lớn lực và khoảng cách đến trục. Em sẽ cân bằng bập bênh bằng quy tắc momen (g = 10 m/s²). Bập bênh đối xứng, bỏ qua khối lượng thanh.',
 END:'Muốn cân bằng, lực nhỏ phải đặt xa trục hơn: tích lực nhân cánh tay đòn hai bên phải bằng nhau.',
 Q:[
  {t:'Momen của lực F đối với một trục quay có độ lớn M = F·d. Trong đó d là:',
   o:['khoảng cách từ trục quay đến giá của lực','khoảng cách từ trục quay đến điểm đặt của lực','chiều dài của vật','độ dài vectơ lực'],c:0,tr:[-1,0,-1,-1],
   h:'d là khoảng cách ngắn nhất từ trục đến đường thẳng chứa lực.',
   e:'d là cánh tay đòn: khoảng cách từ trục đến giá của lực. Khi lực không vuông góc với cán, khoảng cách tới điểm đặt không phải cánh tay đòn.'},
  {t:'Hai bạn ngồi trên bập bênh đang cân bằng. Bạn A nặng 40 kg ngồi cách trục 1,5 m. Bạn B nặng 60 kg ngồi cách trục:',
   o:['1 m','2,25 m','1,5 m','0,67 m'],c:0,tr:[-1,1,1,-1],
   h:'Cân bằng khi m₁d₁ = m₂d₂.',
   e:'40·1,5 = 60·d nên d = 1 m. Người nặng hơn ngồi gần trục hơn.'},
  {t:'Vật có trục quay cố định cân bằng khi:',
   o:['tổng momen làm quay thuận chiều kim đồng hồ bằng tổng momen ngược chiều','tổng các lực bằng 0 là đủ','các lực có độ lớn bằng nhau','các lực có cùng điểm đặt'],c:0,tr:[-1,3,1,-1],
   h:'Điều kiện nói về momen, không chỉ về lực.',
   e:'Quy tắc momen: tổng momen thuận bằng tổng momen ngược. Chỉ có tổng lực bằng 0 thì vật vẫn có thể quay (ví dụ cặp lực).',
   r:{t:'Vì sao?',o:['Vì vật quay được dù tổng lực bằng 0 nếu momen không triệt tiêu','Vì lực không gây quay','Vì momen luôn bằng 0','Vì trục quay không cần cố định'],c:0}},
  {t:'Cờ lê dài 0,2 m. Tác dụng lực 50 N vuông góc với cán ở đầu cờ lê. Momen đối với đai ốc là:',
   o:['10 N·m','250 N·m','100 N·m','2,5 N·m'],c:0,tr:[-1,-1,-1,-1],
   h:'M = F·d với d = 0,2 m.',
   e:'M = 50 · 0,2 = 10 N·m. Chia 50/0,2 cho 250 là nhầm công thức.'}],
 retest:function(){return K.rt(function(){
   var p=K.pick([[4,3,6],[2,3,3],[6,2,4],[5,2,10],[3,2,2]]),m1=p[0],d1=p[1],m2=p[2],d2=m1*d1/m2;
   return {t:'Bập bênh cân bằng. Bên trái có vật '+m1+' kg cách trục '+d1+' m, bên phải có vật '+m2+' kg. Vật bên phải cách trục bao nhiêu mét?',
    good:F(d2,2)+' m',bad:[F(d1,2)+' m',F(m2*d1/m1,2)+' m',F(m1*d1,2)+' m'],tr:[1,1,-1],
    h:'m₁d₁ = m₂d₂.',e:'d₂ = '+m1+'·'+d1+'/'+m2+' = '+F(d2,2)+' m.'}})},
 lab:{sliders:[
   {k:'m1',label:'Vật trái m_1 (kg)',min:1,max:10,step:1,val:4,fmt:function(x){return F(x,0)+' kg'}},
   {k:'d1',label:'Cách trục d_1 (m)',min:.5,max:3,step:.5,val:2,fmt:function(x){return F(x,1)+' m'}},
   {k:'m2',label:'Vật phải m_2 (kg)',min:1,max:10,step:1,val:4,fmt:function(x){return F(x,0)+' kg'}},
   {k:'d2',label:'Cách trục d_2 (m)',min:.5,max:3,step:.5,val:1,fmt:function(x){return F(x,1)+' m'}}],
  svg:function(s){
   var q=mo(s),tilt=Math.max(-14,Math.min(14,(q.r-q.l)/Math.max(q.l,q.r,1)*20)),th=tilt*Math.PI/180,cx=320,cy=250,k=80;
   var o=K.panel(6,6,628,388);
   o+='<polygon points="'+cx+','+cy+' '+(cx-30)+','+(cy+80)+' '+(cx+30)+','+(cy+80)+'" fill="'+C.obj2+'" stroke="#fff"/>';
   var L=[cx-3*k*Math.cos(th),cy+3*k*Math.sin(th)],R=[cx+3*k*Math.cos(th),cy-3*k*Math.sin(th)];
   o+=K.line(L[0],L[1],R[0],R[1],C.obj,8);
   var pl=[cx-s.d1*k*Math.cos(th),cy+s.d1*k*Math.sin(th)],pr=[cx+s.d2*k*Math.cos(th),cy-s.d2*k*Math.sin(th)];
   var wl=16+s.m1*3,wr=16+s.m2*3;
   o+=K.rect(pl[0]-wl/2,pl[1]-wl-4,wl,wl,C.v,'#4F46E5',4)+K.rect(pr[0]-wr/2,pr[1]-wr-4,wr,wr,C.a,'#4F46E5',4);
   o+=K.T(pl[0],pl[1]-wl-12,s.m1+' kg',{fs:12,w:1})+K.T(pr[0],pr[1]-wr-12,s.m2+' kg',{fs:12,w:1});
   o+=K.circle(cx,cy,6,'#4F46E5')+K.T(cx,cy+100,'trục quay',{fs:12,fill:C.mute});
   o+=K.T(36,44,'M_trái = m₁·g·d₁ = '+F(q.l,0)+' N·m',{anchor:'start',fs:15,fill:C.v,w:1})+K.T(36,68,'M_phải = m₂·g·d₂ = '+F(q.r,0)+' N·m',{anchor:'start',fs:15,fill:C.a,w:1});
   o+=K.T(36,96,Math.abs(q.l-q.r)<1e-9?'CÂN BẰNG':(q.r>q.l?'Quay xuống bên phải':'Quay xuống bên trái'),{anchor:'start',fs:17,w:1,fill:Math.abs(q.l-q.r)<1e-9?C.ok:C.acc});
   return K.svg(o);},
  out:function(s){var q=mo(s);return K.out([['M trái = m₁gd₁',F(q.l,0)+' N·m'],['M phải = m₂gd₂',F(q.r,0)+' N·m'],['Chênh lệch',F(q.r-q.l,0)+' N·m'],['Trạng thái',Math.abs(q.l-q.r)<1e-9?'cân bằng':(q.r>q.l?'nghiêng phải':'nghiêng trái')]])}},
 MS:[
  {t:'Làm bập bênh cân bằng với hai vật có khối lượng khác nhau.',h:'Vật nặng hơn đặt gần trục hơn: m₁d₁ = m₂d₂.',
   ok:function(s){var q=mo(s);return Math.abs(q.l-q.r)<1e-6&&s.m1!==s.m2},d:'Ví dụ m₁ = 4, d₁ = 3, m₂ = 6, d₂ = 2: 4·3 = 6·2.',k:'Quy tắc momen: m₁d₁ = m₂d₂ khi cân bằng.'},
  {t:'Làm cân bằng với vật phải nặng gấp ba vật trái (m_2 = 3m_1).',h:'Cánh tay đòn phải ngắn đi 3 lần.',
   ok:function(s){var q=mo(s);return s.m2===3*s.m1&&Math.abs(q.l-q.r)<1e-6},d:'Ví dụ m₁ = 2, d₁ = 3, m₂ = 6, d₂ = 1: 2·3 = 6·1.',k:'Lực gấp ba thì cánh tay đòn phải bằng một phần ba để momen bằng nhau.'},
  {t:'Đặt sao cho momen bên phải lớn hơn bên trái đúng 20 N·m.',h:'m₂gd₂ − m₁gd₁ = 20, tức m₂d₂ − m₁d₁ = 2.',
   ok:function(s){var q=mo(s);return K.eq(q.r-q.l,20)},d:'Ví dụ m₁d₁ = 6 và m₂d₂ = 8: 80 − 60 = 20 N·m, bập bênh nghiêng phải.',k:'Momen tổng khác 0 làm vật quay về phía momen lớn hơn.'}],
 TF:[
  {t:'Về momen lực:',s:[
   {t:'Momen lực có đơn vị N·m.',v:true,e:'Đúng.'},
   {t:'M = F·d, d là khoảng cách từ trục đến giá của lực.',v:true,e:'Đúng.'},
   {t:'Lực có giá đi qua trục quay có momen khác 0.',v:false,e:'Sai: d = 0 nên M = 0.'},
   {t:'Hai lực bằng nhau luôn gây momen bằng nhau.',v:false,e:'Sai: còn phụ thuộc cánh tay đòn.'}]},
  {t:'Về điều kiện cân bằng:',s:[
   {t:'Vật có trục quay cố định cân bằng về quay khi tổng momen theo chiều kim đồng hồ bằng tổng momen ngược chiều.',v:true,e:'Đúng.'},
   {t:'Trên bập bênh cân bằng, vật nặng hơn phải ngồi gần trục hơn.',v:true,e:'Đúng.'},
   {t:'Với vật rắn tự do (bài toán phẳng), chỉ cần tổng các lực bằng 0 là vật cân bằng.',v:false,e:'Sai: còn cần tổng momen bằng 0. Ví dụ hai lực bằng nhau, ngược chiều nhưng có giá khác nhau (ngẫu lực) có tổng lực 0 mà vẫn làm vật quay.'},
   {t:'Cùng một lực, tăng cánh tay đòn gấp đôi thì momen gấp đôi.',v:true,e:'Đúng.'}]}],
 TRAPS:[
  {t:'Lấy khoảng cách tới điểm đặt thay cho cánh tay đòn',w:'Đo từ trục đến chỗ cầm tay, dù lực xiên.',f:'Cánh tay đòn là khoảng cách từ trục đến giá của lực.'},
  {t:'Nghĩ cân bằng khi hai lực bằng nhau',w:'Hai bạn nặng bằng nhau thì ngồi chỗ nào cũng cân bằng.',f:'Phải so momen F·d, không chỉ so F.'},
  {t:'Quên chiều quay khi cộng momen',w:'Cộng mọi momen với nhau như số thường.',f:'Momen thuận và ngược chiều kim đồng hồ mang dấu khác nhau.'},
  {t:'Chỉ kiểm tra tổng lực',w:'Tổng lực bằng 0 thì cho rằng vật không quay.',f:'Hai lực song song ngược chiều bằng nhau (ngẫu lực) có tổng 0 nhưng vẫn làm vật quay.'}],
 MORE:'<p><b>Ngẫu lực.</b> Hai lực song song, ngược chiều, cùng độ lớn, tác dụng lên vật: tổng lực bằng 0 nhưng momen khác 0, như hai tay vặn vô lăng.</p><p><b>Đòn bẩy.</b> Kìm, kéo, cái mở nắp chai đều dùng quy tắc momen để nhân lực lên.</p>'};
})();
