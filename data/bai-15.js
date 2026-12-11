(function(){
var K=window.K,F=K.F,C=K.C;
function A(s){return s.F*s.s*Math.cos(s.al*Math.PI/180)}
window.LESSON={id:'VL10-15',total:10,MINTH:9,chapter:'Chương 4 · Năng lượng, công, công suất',
 title:'Bài 15. Năng lượng và công',
 intro:'Công của một lực phụ thuộc vào độ lớn lực, độ dời và góc giữa chúng. Em sẽ kéo một khối với các góc khác nhau để thấy công dương, bằng 0 và âm. Lực không đổi; α là góc giữa vectơ lực và vectơ dịch chuyển.',
 END:'Có lực và có dịch chuyển chưa chắc đã có công: chỉ thành phần của lực dọc theo dịch chuyển mới sinh công.',
 Q:[
  {t:'Lực kéo 10 N hợp với phương dịch chuyển một góc 60°, vật dịch chuyển 4 m. Công của lực kéo là:',
   o:['20 J','40 J','34,6 J','0 J'],c:0,tr:[-1,0,2,-1],
   h:'A = F·s·cosα. cos60° bằng bao nhiêu?',
   e:'A = 10·4·cos60° = 20 J. Quên cos cho 40 J; dùng sin thay cos cho 34,6 J.'},
  {t:'Người xách thùng nước 10 kg đi ngang đều 20 m trên đường nằm ngang. Công của lực nâng do tay tác dụng lên thùng là:',
   o:['0','2000 J','200 J','−2000 J'],c:0,tr:[-1,3,3,1],
   h:'Lực nâng hướng thẳng đứng, dịch chuyển nằm ngang. Góc giữa chúng là bao nhiêu?',
   e:'Lực vuông góc với dịch chuyển (α = 90°, cos = 0) nên công bằng 0 dù có lực và có dịch chuyển.',
   r:{t:'Vì sao?',o:['Vì lực vuông góc với phương dịch chuyển nên cosα = 0','Vì thùng đứng yên','Vì tay không có lực','Vì công luôn dương'],c:0}},
  {t:'Công của một lực là công âm khi:',
   o:['lực hợp với dịch chuyển một góc tù (lớn hơn 90°)','lực hợp với dịch chuyển một góc nhọn','lực vuông góc với dịch chuyển','vật đứng yên'],c:0,tr:[-1,1,-1,-1],
   h:'Dấu của cosα quyết định dấu của công.',
   e:'cosα < 0 khi 90° < α ≤ 180°, ví dụ lực ma sát ngược chiều dịch chuyển nên sinh công âm (công cản).'},
  {t:'Khi đốt nến, hóa năng của sáp chuyển thành nhiệt năng và quang năng. Định luật bảo toàn năng lượng cho biết:',
   o:['tổng năng lượng được bảo toàn, chỉ chuyển hóa từ dạng này sang dạng khác','năng lượng bị mất đi','năng lượng tự sinh ra thêm','chỉ có nhiệt năng tồn tại'],c:0,tr:[-1,-1,-1,-1],
   h:'Năng lượng không tự biến mất hay tự sinh ra.',
   e:'Năng lượng không tự mất đi hoặc tự sinh ra mà chỉ chuyển hóa từ dạng này sang dạng khác hoặc truyền từ vật này sang vật khác.',
   r:{t:'Vì sao?',o:['Vì tổng năng lượng của hệ cô lập không đổi','Vì nến không tỏa nhiệt','Vì ánh sáng không phải năng lượng','Vì hóa năng biến mất hoàn toàn'],c:0}}],
 retest:function(){return K.rt(function(){
   var p=K.pick([[20,4,60],[8,5,60],[10,6,120]]),f=p[0],d=p[1],al=p[2],a=f*d*Math.cos(al*Math.PI/180);
   return {t:'Lực '+f+' N hợp với phương dịch chuyển góc '+al+'°, vật dịch chuyển '+d+' m. Công của lực là bao nhiêu?',
    good:F(a,1)+' J',bad:[F(f*d,1)+' J',F(f*d*Math.sin(al*Math.PI/180),1)+' J',F(a/2,1)+' J'],tr:[0,2,-1],
    h:'A = F·s·cosα, chú ý dấu của cosα.',e:'A = '+f+'·'+d+'·cos'+al+'° = '+F(a,1)+' J.'}})},
 lab:{sliders:[
   {k:'F',label:'Lực F (N)',min:0,max:20,step:1,val:10,fmt:function(x){return F(x,0)+' N'}},
   {k:'s',label:'Độ dời s (m)',min:0,max:10,step:.5,val:4,fmt:function(x){return F(x,1)+' m'}},
   {k:'al',label:'Góc giữa lực và độ dời α',min:0,max:180,step:10,val:60,fmt:function(x){return F(x,0)+'°'}}],
  svg:function(s){
   var o=K.panel(6,6,628,388),gy=260,x0=110,x1=x0+s.s*40,a=s.al*Math.PI/180;
   o+=K.line(30,gy,610,gy,C.ground,4)+K.rect(x0-30,gy-50,60,50,'rgba(214,207,255,.25)',C.mute,6).replace('<rect','<rect stroke-dasharray="4 4"');
   o+=K.rect(x1-30,gy-50,60,50,C.obj,'#4F46E5',6)+K.arrow(x0,gy+34,x1,gy+34,C.ok,4)+K.T((x0+x1)/2,gy+56,'s = '+F(s.s,1)+' m',{fill:C.ok,w:1});
   var L=s.F*6,cx=x1,cy=gy-25;
   o+=K.arrow(cx,cy,cx+L*Math.cos(a),cy-L*Math.sin(a),C.pink,5)+K.T(cx+L*Math.cos(a)+(Math.cos(a)>=0?8:-8),cy-L*Math.sin(a)-8,'F = '+F(s.F,0)+' N',{fill:C.pink,w:1,anchor:Math.cos(a)>=0?'start':'end',fs:13});
   o+=K.arrow(cx,cy,cx+Math.max(0,60),cy,'rgba(255,255,255,.4)',2)+K.T(cx+66,cy+4,'hướng dịch chuyển',{fs:11,fill:C.mute,anchor:'start'});
   o+=K.T(36,44,'A = F·s·cosα = '+F(A(s),1)+' J',{anchor:'start',fs:20,w:1,fill:A(s)>0.0001?C.ok:(A(s)<-0.0001?C.bad:C.acc)});
   o+=K.T(36,70,A(s)>0.0001?'Công dương (công phát động)':(A(s)<-0.0001?'Công âm (công cản)':'Công bằng 0'),{anchor:'start',fs:14,fill:C.mute});
   return K.svg(o);},
  out:function(s){return K.out([['cosα',F(Math.cos(s.al*Math.PI/180),2)],['F·cosα (thành phần dọc dịch chuyển)',F(s.F*Math.cos(s.al*Math.PI/180),2)+' N'],['Công A',F(A(s),1)+' J'],['Loại công',A(s)>0.0001?'dương':(A(s)<-0.0001?'âm':'bằng 0')]])}},
 MS:[
  {t:'Kéo cùng hướng với dịch chuyển: F = 10 N, s = 5 m. Đọc công.',h:'α = 0°, cos = 1.',
   ok:function(s){return s.F===10&&s.s===5&&s.al===0},d:'A = 10·5·1 = 50 J.',k:'Lực cùng hướng dịch chuyển: A = F·s.'},
  {t:'Làm cho công của lực bằng 0 dù có lực (F > 0) và có dịch chuyển (s > 0).',h:'Cần cosα = 0.',
   ok:function(s){return s.F>0&&s.s>0&&s.al===90},d:'α = 90°: lực vuông góc với dịch chuyển nên không sinh công.',k:'Lực vuông góc với dịch chuyển không sinh công (ví dụ lực hướng tâm, lực nâng khi đi ngang).'},
  {t:'Làm cho lực sinh công âm từ −20 J trở xuống (A ≤ −20 J).',h:'Góc phải lớn hơn 90°. Thử α = 180° và tìm F·s.',
   ok:function(s){return A(s)<=-20+1e-9},d:'Ví dụ F = 10, s = 4, α = 180°: A = −40 J: lực này thực hiện công âm. Nếu tổng công của mọi lực tác dụng lên vật âm thì động năng của vật giảm.',k:'Công âm: lực cản trở chuyển động (như ma sát).'}],
 TF:[
  {t:'Về công cơ học:',s:[
   {t:'Công được đo bằng jun (J).',v:true,e:'Đúng: 1 J = 1 N·m.'},
   {t:'Công của lực vuông góc với phương dịch chuyển bằng 0.',v:true,e:'Đúng.'},
   {t:'Công luôn có giá trị không âm.',v:false,e:'Sai: công có thể âm.'},
   {t:'Vật đứng yên thì mọi lực tác dụng lên nó đều thực hiện công.',v:false,e:'Sai: không có dịch chuyển thì không có công.'}]},
  {t:'Về năng lượng và công:',s:[
   {t:'Năng lượng không tự sinh ra hay mất đi mà chuyển hóa từ dạng này sang dạng khác.',v:true,e:'Đúng.'},
   {t:'Động cơ biến hóa năng hoặc điện năng thành cơ năng và nhiệt.',v:true,e:'Đúng.'},
   {t:'Khi ma sát làm xe dừng, năng lượng của xe biến mất hoàn toàn.',v:false,e:'Sai: chuyển thành nhiệt.'},
   {t:'Công là số đo phần năng lượng được truyền đi khi lực làm vật dịch chuyển.',v:true,e:'Đúng.'}]}],
 TRAPS:[
  {t:'Quên nhân cosα',w:'Tính A = F·s dù lực hợp với dịch chuyển một góc.',f:'Chỉ thành phần F·cosα dọc theo dịch chuyển mới sinh công.'},
  {t:'Cho rằng công luôn dương',w:'Công của ma sát bị ghi là +.',f:'Lực ngược chiều dịch chuyển có công âm.'},
  {t:'Nhầm sin với cos',w:'Dùng sinα cho công.',f:'Góc α là góc giữa lực và dịch chuyển; công dùng cosα.'},
  {t:'Có lực và có dịch chuyển thì chắc chắn có công',w:'Xách thùng đi ngang tưởng sinh công dương.',f:'Lực vuông góc với dịch chuyển cho công bằng 0.'}],
 MORE:'<p><b>Công thức công tổng quát.</b> A = F·s·cosα chỉ đúng khi lực không đổi. Lực biến đổi thì công bằng diện tích dưới đồ thị F theo s.</p><p><b>Năng lượng của đời sống.</b> Điện năng, nhiệt năng, quang năng, hóa năng... chuyển hóa liên tục; mọi quá trình đều cần năng lượng.</p>'};
})();
