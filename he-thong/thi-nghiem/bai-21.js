/* PHẦN MÃ của Bài 21. Lực hướng tâm và gia tốc hướng tâm: phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm 3 nhiệm vụ.
   Không phải nội dung chữ: chữ nằm ở noi-dung/bai-21.js. Sửa file này cần biết lập trình. */
(function(){
var K=window.K,F=K.F,C=K.C;
function fc(s){return s.m*s.v*s.v/s.r}
window.LESSON_TN={id:"VL10-21",
 lab:{sliders:[{k:"m",label:"Khối lượng m (kg)",min:1,max:5,step:1,val:2,fmt:function(x){return F(x,0)+' kg'}},{k:"v",label:"Tốc độ v (m/s)",min:1,max:20,step:1,val:5,fmt:function(x){return F(x,0)+' m/s'}},{k:"r",label:"Bán kính r (m)",min:1,max:20,step:1,val:5,fmt:function(x){return F(x,0)+' m'}}],svg:function(s){
   var f=fc(s),R=40+s.r*7,cx=320,cy=215,o=K.panel(6,6,628,388)+K.circle(cx,cy,R,'none',C.line,2.5)+K.circle(cx,cy,4,'#4F46E5');
   var px=cx+R,py=cy;
   o+=K.line(cx,cy,px,py,C.mute,1.5,'5 4')+K.circle(px,py,10+s.m*2,C.pink,'#4F46E5',2)+K.arrow(px,py,px,py-Math.min(90,s.v*4.5),C.v,4.5)+K.arrow(px-12-s.m*2,py,px-12-s.m*2-Math.min(150,f*1.2+10),py,C.a,5);
   o+=K.T(px+14,py-Math.min(90,s.v*4.5),'v = '+F(s.v,0)+' m/s',{anchor:'start',fs:12,fill:C.v,w:1})+K.T(px-40,py+34,'F_ht = '+F(f,1)+' N',{fs:13,fill:C.a,w:1});
   o+=K.T(36,44,'F_ht = m·v²/r = '+F(f,1)+' N',{anchor:'start',fs:17,fill:C.a,w:1})+K.T(36,70,'a_ht = v²/r = '+F(s.v*s.v/s.r,2)+' m/s²',{anchor:'start',fs:14,w:1});
   return K.svg(o);},out:function(s){return K.out([['a_ht = v²/r',F(s.v*s.v/s.r,2)+' m/s²'],['F_ht = m·a_ht',F(fc(s),1)+' N'],['Nếu v gấp đôi → F',F(fc({m:s.m,v:2*s.v,r:s.r}),1)+' N'],['Nếu r gấp đôi → F',F(fc({m:s.m,v:s.v,r:2*s.r}),1)+' N']])}},
 retest:function(){return K.rt(function(){
   var m=K.pick([1,2,4]),v=K.pick([2,4,6]),R=K.pick([1,2,4]),f=m*v*v/R;
   return {t:'Vật '+m+' kg chuyển động tròn đều với tốc độ '+v+' m/s trên quỹ đạo bán kính '+R+' m. Lực hướng tâm là bao nhiêu?',
    good:F(f,1)+' N',bad:[F(m*v/R,1)+' N',F(m*v*v*R,1)+' N',F(m*v*v/R/2,1)+' N'],tr:[-1,-1,-1],
    h:'F = m·v²/r.',e:'F = '+m+'·'+v+'²/'+R+' = '+F(f,1)+' N.'}})},
 MS_OK:[function(s){return s.m===2&&s.v===10&&s.r===10},
  function(s){return s.m===1&&s.r===2&&K.eq(fc(s),8)},
  function(s){return s.v===5&&K.eq(fc(s),50)}]};
})();
