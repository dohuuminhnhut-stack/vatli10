(function(){
var K=window.K,F=K.F,C=K.C;
function fc(s){return s.m*s.v*s.v/s.r}
window.LESSON={id:'VL10-21',total:10,MINTH:9,chapter:'Chương 6 · Chuyển động tròn',
 title:'Bài 21. Lực hướng tâm và gia tốc hướng tâm',
 intro:'Vật chuyển động tròn đều cần một lực hướng vào tâm: F = m·v²/r. Lực này là hợp lực do các lực thật (căng dây, ma sát, hấp dẫn) tạo ra, không phải một lực mới. Các câu hỏi so sánh F khi đổi v hoặc r đều giữ nguyên các đại lượng còn lại.',
 END:'Lực hướng tâm không phải thêm một lực. Nó là tên gọi của hợp lực hướng vào tâm.',
 Q:[
  {t:'Vật 2 kg chuyển động tròn đều với v = 10 m/s trên quỹ đạo bán kính 10 m. Lực hướng tâm là:',
   o:['20 N','200 N','2 N','100 N'],c:0,tr:[-1,-1,-1,-1],
   h:'F = m·v²/r.',
   e:'F = 2·100/10 = 20 N.'},
  {t:'Xe đi qua khúc cua tròn nằm ngang. Lực nào đóng vai trò lực hướng tâm?',
   o:['lực ma sát nghỉ giữa bánh xe và mặt đường','lực kéo của động cơ','trọng lực','phản lực của mặt đường'],c:0,tr:[-1,-1,-1,-1],
   h:'Lực hướng tâm nằm ngang, hướng vào tâm cua. Lực nào nằm ngang và hướng vào tâm?',
   e:'Trọng lực và phản lực thẳng đứng cân bằng nhau; chỉ ma sát nghỉ nằm ngang hướng vào tâm.'},
  {t:'Giữ nguyên m và r. Tốc độ v tăng gấp đôi thì lực hướng tâm cần thiết:',
   o:['tăng gấp 4 lần','tăng gấp 2 lần','giảm một nửa','không đổi'],c:0,tr:[-1,2,-1,-1],
   h:'F tỉ lệ với v².',
   e:'F = mv²/r, v gấp đôi thì F gấp bốn. Vì vậy vào cua nhanh rất dễ trượt.',
   r:{t:'Vì sao?',o:['Vì lực hướng tâm tỉ lệ với bình phương tốc độ','Vì lực tỉ lệ với tốc độ','Vì khối lượng tăng','Vì bán kính tăng'],c:0}},
  {t:'Quả cầu quay tròn đều ở đầu dây trên mặt bàn ngang nhẵn (nhìn từ trên xuống), trọng lực và phản lực cân bằng nhau. Dây đứt. Quả cầu sẽ:',
   o:['bay theo phương tiếp tuyến của quỹ đạo tại điểm đứt','bay thẳng ra xa tâm theo phương bán kính','rơi thẳng xuống','dừng lại ngay'],c:0,tr:[-1,1,-1,-1],
   h:'Hết lực hướng tâm, vật giữ nguyên vận tốc tức thời (định luật I).',
   e:'Không còn lực hướng tâm thì vật chuyển động thẳng đều theo hướng vận tốc tức thời, tức tiếp tuyến.',
   r:{t:'Vì sao?',o:['Vì vật giữ nguyên vận tốc lúc đó khi không còn lực','Vì lực li tâm đẩy ra','Vì dây đẩy vật','Vì trọng lực'],c:0}}],
 retest:function(){return K.rt(function(){
   var m=K.pick([1,2,4]),v=K.pick([2,4,6]),R=K.pick([1,2,4]),f=m*v*v/R;
   return {t:'Vật '+m+' kg chuyển động tròn đều với tốc độ '+v+' m/s trên quỹ đạo bán kính '+R+' m. Lực hướng tâm là bao nhiêu?',
    good:F(f,1)+' N',bad:[F(m*v/R,1)+' N',F(m*v*v*R,1)+' N',F(m*v*v/R/2,1)+' N'],tr:[-1,-1,-1],
    h:'F = m·v²/r.',e:'F = '+m+'·'+v+'²/'+R+' = '+F(f,1)+' N.'}})},
 lab:{sliders:[
   {k:'m',label:'Khối lượng m (kg)',min:1,max:5,step:1,val:2,fmt:function(x){return F(x,0)+' kg'}},
   {k:'v',label:'Tốc độ v (m/s)',min:1,max:20,step:1,val:5,fmt:function(x){return F(x,0)+' m/s'}},
   {k:'r',label:'Bán kính r (m)',min:1,max:20,step:1,val:5,fmt:function(x){return F(x,0)+' m'}}],
  svg:function(s){
   var f=fc(s),R=40+s.r*7,cx=320,cy=215,o=K.panel(6,6,628,388)+K.circle(cx,cy,R,'none',C.line,2.5)+K.circle(cx,cy,4,'#4F46E5');
   var px=cx+R,py=cy;
   o+=K.line(cx,cy,px,py,C.mute,1.5,'5 4')+K.circle(px,py,10+s.m*2,C.pink,'#4F46E5',2)+K.arrow(px,py,px,py-Math.min(90,s.v*4.5),C.v,4.5)+K.arrow(px-12-s.m*2,py,px-12-s.m*2-Math.min(150,f*1.2+10),py,C.a,5);
   o+=K.T(px+14,py-Math.min(90,s.v*4.5),'v = '+F(s.v,0)+' m/s',{anchor:'start',fs:12,fill:C.v,w:1})+K.T(px-40,py+34,'F_ht = '+F(f,1)+' N',{fs:13,fill:C.a,w:1});
   o+=K.T(36,44,'F_ht = m·v²/r = '+F(f,1)+' N',{anchor:'start',fs:17,fill:C.a,w:1})+K.T(36,70,'a_ht = v²/r = '+F(s.v*s.v/s.r,2)+' m/s²',{anchor:'start',fs:14,w:1});
   return K.svg(o);},
  out:function(s){return K.out([['a_ht = v²/r',F(s.v*s.v/s.r,2)+' m/s²'],['F_ht = m·a_ht',F(fc(s),1)+' N'],['Nếu v gấp đôi → F',F(fc({m:s.m,v:2*s.v,r:s.r}),1)+' N'],['Nếu r gấp đôi → F',F(fc({m:s.m,v:s.v,r:2*s.r}),1)+' N']])}},
 MS:[
  {t:'Đặt m = 2 kg, v = 10 m/s, r = 10 m và đọc lực hướng tâm.',h:'F = mv²/r.',
   ok:function(s){return s.m===2&&s.v===10&&s.r===10},d:'F = 2·100/10 = 20 N.',k:'F = m·v²/r.'},
  {t:'Với m = 1 kg, r = 2 m, chọn v để lực hướng tâm đúng 8 N.',h:'v² = F·r/m = 16.',
   ok:function(s){return s.m===1&&s.r===2&&K.eq(fc(s),8)},d:'v = 4 m/s: F = 16/2 = 8 N.',k:'Muốn tăng F gấp bốn chỉ cần tăng gấp đôi v.'},
  {t:'Chọn m, v, r sao cho lực hướng tâm đúng 50 N với v = 5 m/s.',h:'m·25/r = 50 nên m = 2r.',
   ok:function(s){return s.v===5&&K.eq(fc(s),50)},d:'Ví dụ m = 2, r = 1: F = 2·25/1 = 50 N.',k:'F tỉ lệ nghịch với r: vòng càng gấp, cần lực càng lớn.'}],
 TF:[
  {t:'Về lực hướng tâm:',s:[
   {t:'Lực hướng tâm là hợp lực của các lực tác dụng lên vật theo phương bán kính.',v:true,e:'Đúng.'},
   {t:'Lực hướng tâm là một loại lực mới, thêm vào các lực khác.',v:false,e:'Sai: nó là hợp lực.'},
   {t:'Lực hướng tâm luôn hướng vào tâm quỹ đạo.',v:true,e:'Đúng.'},
   {t:'Lực li tâm là lực có thật tác dụng lên vật chuyển động tròn đều.',v:false,e:'Sai: không có lực li tâm trong hệ quy chiếu quán tính.'}]},
  {t:'Về F = mv²/r:',s:[
   {t:'v gấp đôi thì F gấp bốn.',v:true,e:'Đúng.'},
   {t:'r gấp đôi thì F giảm một nửa.',v:true,e:'Đúng (m, v giữ nguyên).'},
   {t:'Vệ tinh chuyển động tròn quanh Trái Đất có lực hướng tâm là lực hấp dẫn.',v:true,e:'Đúng.'},
   {t:'Khi dây đứt, vật bay ra theo bán kính.',v:false,e:'Sai: bay theo tiếp tuyến.'}]}],
 TRAPS:[
  {t:'Thêm một "lực hướng tâm" vào hình vẽ lực',w:'Vẽ cả lực căng và lực hướng tâm.',f:'Lực hướng tâm là tên gọi của hợp lực, không vẽ thêm.'},
  {t:'Tin vào lực li tâm',w:'Cho rằng có lực đẩy vật ra ngoài.',f:'Vật chỉ có xu hướng giữ vận tốc (quán tính).'},
  {t:'Nhầm v² thành v',w:'Tốc độ gấp đôi thì lực gấp đôi.',f:'Lực tăng gấp bốn.'},
  {t:'Dây đứt thì bay ra theo bán kính',w:'Vật văng thẳng ra xa tâm.',f:'Vận tốc ngay khi dây đứt có phương tiếp tuyến. Nếu không còn lực nào khác theo phương ngang (mặt bàn nhẵn) thì vật chuyển động thẳng đều theo tiếp tuyến.'}],
 MORE:'<p><b>Đường cong nghiêng.</b> Cua được làm nghiêng để thành phần phản lực cũng góp vào lực hướng tâm, xe ít phụ thuộc vào ma sát.</p><p><b>Vệ tinh.</b> Lực hấp dẫn đóng vai trò lực hướng tâm: GMm/r² = mv²/r.</p>'};
})();
