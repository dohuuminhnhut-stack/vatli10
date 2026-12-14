/* PHẦN MÃ của Bài 20. Động học của chuyển động tròn: phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm 3 nhiệm vụ.
   Không phải nội dung chữ: chữ nằm ở noi-dung/bai-20.js. Sửa file này cần biết lập trình. */
(function(){
var K=window.K,F=K.F,C=K.C,PI=Math.PI;
function r(s){var w=2*PI/s.T;return {w:w,v:w*s.r,a:w*w*s.r,f:1/s.T,ang:(s.t/s.T*360)%360}}
window.LESSON_TN={id:"VL10-20",
 lab:{anim:true,sliders:[{k:"r",label:"Bán kính r (m)",min:1,max:5,step:1,val:3,fmt:function(x){return F(x,0)+' m'}},{k:"T",label:"Chu kì T (s)",min:1,max:10,step:1,val:5,fmt:function(x){return F(x,0)+' s'}},{k:"t",label:"Thời gian t (s)",min:0,max:10,step:0.5,val:1,fmt:function(x){return F(x,1)+' s'}}],svg:function(s,ta){
   if(ta==null)ta=s.t;var q=r(s),ang=(ta/s.T)*2*PI,cx=320,cy=210,R=s.r*32,px=cx+R*Math.cos(ang),py=cy-R*Math.sin(ang);
   var o=K.panel(6,6,628,388)+K.circle(cx,cy,R,'none',C.line,2.5)+K.circle(cx,cy,4,'#4F46E5');
   o+=K.line(cx,cy,px,py,C.mute,1.5,'5 4')+K.circle(px,py,10,C.pink,'#4F46E5',2);
   var tx=-Math.sin(ang),ty=-Math.cos(ang);
   o+=K.arrow(px,py,px+tx*50,py+ty*50,C.v,4.5)+K.arrow(px,py,px+(cx-px)/R*40,py+(cy-py)/R*40,C.a,4.5);
   o+=K.T(px+tx*50+(tx>=0?8:-8),py+ty*50,'v',{fill:C.v,w:1,fs:13,anchor:tx>=0?'start':'end'})+K.T(px+(cx-px)/R*40,py+(cy-py)/R*40-8,'a_ht',{fill:C.a,w:1,fs:13});
   o+=K.T(36,40,'v = '+F(q.v,2)+' m/s',{anchor:'start',fs:15,fill:C.v,w:1})+K.T(36,64,'a_ht = '+F(q.a,2)+' m/s²',{anchor:'start',fs:15,fill:C.a,w:1})+K.T(36,88,'Đã quay '+F((ta/s.T*360)%360,0)+'°',{anchor:'start',fs:13,fill:C.mute});
   return K.svg(o);},out:function(s){var q=r(s);return K.out([['ω = 2π/T',F(q.w,2)+' rad/s'],['Tốc độ dài v = ωr',F(q.v,2)+' m/s'],['Gia tốc hướng tâm ω²r',F(q.a,2)+' m/s²'],['Tần số f = 1/T',F(q.f,2)+' Hz']])}},
 retest:function(){return K.rt(function(){
   var R=K.pick([1,2,5]),T=K.pick([2,4,10]),v=2*PI*R/T;
   return {t:'Vật chuyển động tròn đều bán kính '+R+' m, chu kì '+T+' s. Tốc độ dài của vật là bao nhiêu? (lấy π = 3,14)',
    good:F(2*3.14*R/T,2)+' m/s',bad:[F(R/T,2)+' m/s',F(2*3.14*R*T,2)+' m/s',F(3.14*R/T,2)+' m/s'],tr:[-1,-1,-1],
    h:'v = 2πr/T.',e:'v = 2·3,14·'+R+'/'+T+' = '+F(2*3.14*R/T,2)+' m/s.'}})},
 MS_OK:[function(s){return s.r===1&&s.T===2},
  function(s){return s.r===5&&s.T===10&&s.t===2.5},
  function(s){return s.r===5&&s.T===2}]};
})();
