/* PHẦN MÃ của Bài 17. Động năng, thế năng. Định luật bảo toàn cơ năng: phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm 3 nhiệm vụ.
   Không phải nội dung chữ: chữ nằm ở noi-dung/bai-17.js. Sửa file này cần biết lập trình. */
(function(){
var K=window.K,F=K.F,C=K.C,G=10;
function e(s){var h=Math.min(s.h,s.h0);return {h:h,wt:s.m*G*h,wd:s.m*G*(s.h0-h),w:s.m*G*s.h0,v:Math.sqrt(2*G*(s.h0-h))}}
window.LESSON_TN={id:"VL10-17",
 lab:{sliders:[{k:"m",label:"Khối lượng m (kg)",min:1,max:10,step:1,val:3,fmt:function(x){return F(x,0)+' kg'}},{k:"h0",label:"Độ cao thả h_0 (m)",min:5,max:40,step:5,val:15,fmt:function(x){return F(x,0)+' m'}},{k:"h",label:"Độ cao hiện tại h (m)",min:0,max:40,step:5,val:10,fmt:function(x){return F(x,0)+' m'}}],svg:function(s){
   var q=e(s),o=K.panel(6,6,628,388),gy=360,k=7,bx=90;
   o+=K.line(40,gy,200,gy,C.ground,4)+K.line(bx,gy-s.h0*k,bx,gy,C.line,2,'4 5')+K.T(bx+8,gy-s.h0*k,'h₀ = '+F(s.h0,0)+' m',{anchor:'start',fs:12,fill:C.mute});
   o+=K.circle(bx,gy-q.h*k-10,10,C.pink,'#4F46E5',2)+K.arrow(bx,gy-q.h*k,bx,gy-q.h*k+Math.min(60,q.v*1.5),C.a,4);
   var sc=300/Math.max(1,s.m*G*40),bw=function(v){return Math.max(0,v*sc)};
   o+=K.T(250,70,'Thế năng W_t = '+F(q.wt,0)+' J',{anchor:'start',fs:14,fill:C.v,w:1})+K.rect(250,78,bw(q.wt),26,C.v,null,5);
   o+=K.T(250,140,'Động năng W_đ = '+F(q.wd,0)+' J',{anchor:'start',fs:14,fill:C.a,w:1})+K.rect(250,148,bw(q.wd),26,C.a,null,5);
   o+=K.T(250,210,'Cơ năng W = W_t + W_đ = '+F(q.w,0)+' J',{anchor:'start',fs:14,w:1})+K.rect(250,218,bw(q.wt),26,C.v,null,0)+K.rect(250+bw(q.wt),218,bw(q.wd),26,C.a,null,0);
   o+=K.T(250,290,'Tốc độ v = √(2g(h₀ − h)) = '+F(q.v,1)+' m/s',{anchor:'start',fs:14,w:1});
   o+=K.T(250,330,'Cơ năng không đổi khi h thay đổi.',{anchor:'start',fs:12,fill:C.mute});
   return K.svg(o);},out:function(s){var q=e(s);return K.out([['W_t = mgh',F(q.wt,0)+' J'],['W_đ = mg(h₀ − h)',F(q.wd,0)+' J'],['Cơ năng W',F(q.w,0)+' J'],['Tốc độ v',F(q.v,1)+' m/s']])}},
 retest:function(){return K.rt(function(){
   var h=K.pick([5,20,45,80]),v=Math.sqrt(2*G*h);
   return {t:'Thả vật rơi tự do từ độ cao '+h+' m (g = 10 m/s², bỏ qua sức cản). Tốc độ khi chạm đất là bao nhiêu?',
    good:F(v,0)+' m/s',bad:[F(G*h,0)+' m/s',F(Math.sqrt(G*h),1)+' m/s',F(2*G*h,0)+' m/s'],tr:[-1,-1,-1],
    h:'m·g·h = ½·m·v² nên v = √(2gh).',e:'v = √(2·10·'+h+') = √'+(2*G*h)+' = '+F(v,0)+' m/s.'}})},
 MS_OK:[function(s){return s.m===2&&s.h0===10&&s.h===5},
  function(s){return s.h0===20&&s.h===0},
  function(s){return s.h>0&&K.eq(s.h*4,s.h0*3)}]};
})();
