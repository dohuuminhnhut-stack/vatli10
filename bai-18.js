(function(){
var K=window.K,F=K.F,C=K.C;
function r(s){var p=s.m*s.v;return {p:p,V:p/s.M}}
window.LESSON={id:'VL10-18',total:10,MINTH:9,chapter:'Chương 5 · Động lượng',
 title:'Bài 18. Động lượng và định luật bảo toàn động lượng',
 intro:'Súng giật lùi khi bắn vì tổng động lượng của hệ súng và đạn được bảo toàn. Em sẽ chọn khối lượng súng, khối lượng đạn và vận tốc đạn. Mọi vận tốc đo trong hệ quy chiếu gắn với mặt đất; bỏ qua xung lượng của ngoại lực trong thời gian rất ngắn của vụ bắn.',
 END:'Trong hệ kín, vật này nhận động lượng bao nhiêu thì vật kia mất bấy nhiêu, nên tổng không đổi.',
 Q:[
  {t:'Vật 2 kg chuyển động với vận tốc 3 m/s. Độ lớn động lượng của vật là:',
   o:['6 kg·m/s','18 kg·m/s','3 kg·m/s','9 kg·m/s'],c:0,tr:[-1,1,-1,1],
   h:'p = m·v.',
   e:'p = 2·3 = 6 kg·m/s. Bình phương vận tốc (18) hay lấy ½mv² (9 J, là động năng) là nhầm.'},
  {t:'Súng 4 kg bắn viên đạn 20 g với vận tốc 500 m/s (ban đầu đứng yên). Vận tốc giật lùi của súng có độ lớn:',
   o:['2,5 m/s','2 500 m/s','25 m/s','0,25 m/s'],c:0,tr:[-1,3,-1,-1],
   h:'Đổi 20 g sang kg trước. Tổng động lượng bằng 0: M·V = m·v.',
   e:'m = 0,02 kg; V = m·v/M = 0,02·500/4 = 2,5 m/s. Quên đổi gam sang kilôgam cho 2500 m/s.'},
  {t:'Hệ kín là hệ:',
   o:['không có ngoại lực tác dụng, hoặc các ngoại lực cân bằng nhau','không có nội lực','gồm các vật đứng yên','gồm các vật cùng khối lượng'],c:0,tr:[-1,-1,-1,-1],
   h:'Hệ kín không bị tác động từ bên ngoài (hoặc tổng tác động bên ngoài bằng 0).',
   e:'Trong hệ kín, các nội lực có thể rất lớn (như lực nổ), nhưng tổng ngoại lực bằng 0, nên tổng động lượng của hệ bảo toàn.',
   r:{t:'Vì sao?',o:['Vì tổng ngoại lực bằng 0 nên tổng động lượng không đổi','Vì nội lực bằng 0','Vì mọi vật dừng lại','Vì khối lượng không đổi'],c:0}},
  {t:'Tên lửa phụt khí mạnh xuống dưới thì bay lên vì:',
   o:['tổng động lượng của hệ tên lửa và khí được bảo toàn: khí đi xuống thì tên lửa đi lên','khí đẩy vào không khí xung quanh','trọng lực hướng lên','lực nâng của Trái Đất'],c:0,tr:[-1,-1,-1,-1],
   h:'Tên lửa bay được cả trong chân không, nên không dựa vào không khí.',
   e:'Chuyển động bằng phản lực: khí phụt ra mang động lượng hướng xuống nên tên lửa nhận động lượng hướng lên.'}],
 retest:function(){return K.rt(function(){
   var p=K.pick([[4,20,500,2.5],[5,50,400,4],[2,10,400,2],[10,50,600,3]]),M=p[0],mg=p[1],v=p[2],V=p[3];
   return {t:'Súng khối lượng '+M+' kg bắn viên đạn '+mg+' g với vận tốc '+v+' m/s (ban đầu đứng yên). Vận tốc giật lùi của súng có độ lớn bao nhiêu?',
    good:F(V,1)+' m/s',bad:[F(V*1000,0)+' m/s',F(mg*v/1000*M,1)+' m/s',F(v/M,1)+' m/s'],tr:[3,-1,-1],
    h:'Đổi gam sang kg. Tổng động lượng bằng 0: M·V = m·v.',e:'V = ('+mg+'/1000)·'+v+'/'+M+' = '+F(V,1)+' m/s.'}})},
 lab:{sliders:[
   {k:'M',label:'Khối lượng súng M (kg)',min:1,max:10,step:1,val:4,fmt:function(x){return F(x,0)+' kg'}},
   {k:'m',label:'Khối lượng đạn m (kg)',min:.05,max:.5,step:.05,val:.2,fmt:function(x){return F(x,2)+' kg'}},
   {k:'v',label:'Vận tốc đạn v (m/s)',min:100,max:800,step:100,val:300,fmt:function(x){return F(x,0)+' m/s'}}],
  svg:function(s){
   var q=r(s),o=K.panel(6,6,628,388);
   o+=K.line(30,250,610,250,C.ground,3);
   var gw=60+s.M*5;
   o+=K.rect(280-gw/2,210,gw,36,C.obj,'#4F46E5',6)+K.T(280,234,'súng '+s.M+' kg',{fs:12,fill:'#2a1b00'}).replace('stroke-width:3.5px','stroke-width:0px');
   o+=K.circle(280+gw/2+22,228,6+s.m*18,C.a,'#4F46E5',2)+K.arrow(280+gw/2+34,228,280+gw/2+34+Math.min(220,s.v/4),228,C.v,5)+K.T(280+gw/2+60,200,'đạn: v = '+F(s.v,0)+' m/s',{fs:12,fill:C.v,w:1,anchor:'start'});
   o+=K.arrow(280-gw/2,228,280-gw/2-Math.min(200,q.V*8),228,C.pink,5)+K.T(280-gw/2-30,200,'V = '+F(q.V,2)+' m/s',{fs:12,fill:C.pink,w:1,anchor:'end'});
   o+=K.T(36,50,'Trước khi bắn: tổng động lượng = 0',{anchor:'start',fs:14,w:1})+K.T(36,76,'Sau khi bắn: m·v − M·V = 0',{anchor:'start',fs:14,w:1})+K.T(36,110,'p_đạn = '+F(q.p,1)+' kg·m/s',{anchor:'start',fs:14,fill:C.v,w:1})+K.T(36,134,'p_súng = '+F(q.p,1)+' kg·m/s (ngược chiều)',{anchor:'start',fs:14,fill:C.pink,w:1});
   return K.svg(o);},
  out:function(s){var q=r(s);return K.out([['p_đạn = m·v',F(q.p,1)+' kg·m/s'],['Vận tốc giật V = m·v/M',F(q.V,2)+' m/s'],['p_súng = M·V',F(s.M*q.V,1)+' kg·m/s'],['Tổng động lượng sau bắn',F(q.p-s.M*q.V,1)]])}},
 MS:[
  {t:'Làm cho vận tốc giật lùi của súng đúng 10 m/s.',h:'V = m·v/M = 10. Thử m = 0,1 và v = 500.',
   ok:function(s){return K.eq(r(s).V,10)},d:'Ví dụ M = 5, m = 0,1, v = 500: V = 50/5 = 10 m/s.',k:'M·V = m·v: súng càng nhẹ, giật càng mạnh.'},
  {t:'Làm cho vận tốc giật lùi đúng 5 m/s.',h:'Cần m·v/M = 5. Thử M = 10 và m·v = 50.',
   ok:function(s){return K.eq(r(s).V,5)},d:'Ví dụ M = 10, m = 0,1, v = 500: V = 50/10 = 5 m/s: súng nặng gấp đôi thì giật bằng một nửa.',k:'Cùng đạn, M gấp đôi thì V giảm một nửa.'},
  {t:'Chọn m và v để động lượng của đạn đúng 100 kg·m/s.',h:'p = m·v = 100. Thử m = 0,2.',
   ok:function(s){return K.eq(s.m*s.v,100)},d:'Ví dụ m = 0,2 kg, v = 500 m/s: p = 100 kg·m/s.',k:'Động lượng p = m·v là vectơ cùng hướng vận tốc.'}],
 TF:[
  {t:'Về động lượng:',s:[
   {t:'Động lượng p = m·v là vectơ cùng hướng với vận tốc.',v:true,e:'Đúng.'},
   {t:'Đơn vị của động lượng là kg·m/s.',v:true,e:'Đúng.'},
   {t:'Động lượng của hệ kín luôn bảo toàn.',v:true,e:'Đúng.'},
   {t:'Động lượng của từng vật trong hệ kín luôn bảo toàn.',v:false,e:'Sai: chỉ tổng động lượng của hệ được bảo toàn.'}]},
  {t:'Về súng giật và chuyển động bằng phản lực:',s:[
   {t:'Súng giật lùi do bảo toàn động lượng.',v:true,e:'Đúng.'},
   {t:'Cùng viên đạn, súng nhẹ hơn thì giật mạnh hơn.',v:true,e:'Đúng: V = mv/M.'},
   {t:'Sau khi bắn, tổng động lượng của súng và đạn bằng 0 (nếu trước đó đứng yên).',v:true,e:'Đúng.'},
   {t:'Động lượng và động năng là cùng một đại lượng.',v:false,e:'Sai: động lượng là vectơ mv, động năng là số vô hướng ½mv².'}]}],
 TRAPS:[
  {t:'Quên động lượng là vectơ',w:'Cộng độ lớn động lượng của đạn và súng thay vì xét chiều.',f:'Chọn chiều dương rồi cộng đại số: p_đạn dương thì p_súng âm.'},
  {t:'Nhầm động lượng với động năng',w:'Dùng ½mv² thay cho mv.',f:'p = mv (vectơ), W_đ = ½mv² (vô hướng). Hai đại lượng khác nhau.'},
  {t:'Nghĩ động lượng từng vật bảo toàn',w:'Đạn mất động lượng nên cho là định luật sai.',f:'Chỉ tổng động lượng của hệ kín bảo toàn: vật này mất thì vật kia nhận.'},
  {t:'Quên đổi gam sang kilôgam',w:'Dùng 20 (g) thay cho 0,02 kg.',f:'Đổi về kg trước khi tính.'}],
 MORE:'<p><b>Phản lực.</b> Tên lửa, mực ống bơm nước, ống nước xịt đều chuyển động nhờ đẩy một lượng vật chất theo hướng ngược lại.</p><p><b>Dạng khác của định luật II.</b> Hợp lực bằng tốc độ biến thiên động lượng: F = Δp/Δt.</p>'};
})();
