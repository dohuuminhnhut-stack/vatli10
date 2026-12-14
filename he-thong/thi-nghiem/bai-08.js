/* PHẦN MÃ của Bài 8. Thực hành đo gia tốc rơi tự do: phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm 3 nhiệm vụ.
   Không phải nội dung chữ: chữ nằm ở noi-dung/bai-08.js. Sửa file này cần biết lập trình. */
(function(){
var K=window.K,F=K.F,C=K.C;
function g(s){return 2*s.h/(s.t*s.t)}
window.LESSON_TN={id:"VL10-08",
 lab:{sliders:[{k:"h",label:"Độ cao thả h (m)",min:0.2,max:2,step:0.1,val:1.5,fmt:function(x){return F(x,1)+' m'}},{k:"t",label:"Thời gian rơi đo được t (s)",min:0.2,max:0.7,step:0.01,val:0.4,fmt:function(x){return F(x,2)+' s'}}],svg:function(s){
   var o=K.panel(6,6,628,388);
   o+=K.rect(60,40,10,320,C.line,null,3);for(var i=0;i<=4;i++){var y=360-i*0.5*150;o+=K.line(60,y,80,y,C.mute,1.5)+K.T(92,y+4,F(i*0.5,1)+' m',{fs:11,anchor:'start',fill:C.mute})}
   var by=360-s.h*150;o+=K.circle(52,by,9,C.pink,'#4F46E5',2)+K.line(60,by,60,360,C.pink,1.5,'3 4');
   var P=K.plot({L:230,T:50,R:610,B:340,x:[0,.5],y:[0,2.1],xl:'t² (s²)',yl:'h (m)',nx:5,ny:7});o+=P.svg;
   o+=K.line(P.X(0),P.Y(0),P.X(2.1/4.9),P.Y(2.1),C.ok,2.5,'6 5')+K.T(P.X(2.1/4.9)-4,P.Y(2.1)+14,'g = 9,8',{anchor:'end',fs:12,fill:C.ok});
   var t2=s.t*s.t;o+=K.circle(P.X(Math.min(t2,.5)),P.Y(s.h),7,C.v,'#4F46E5',2)+K.line(P.X(0),P.Y(0),P.X(Math.min(t2,.5)),P.Y(s.h),C.v,2);
   return K.svg(o);},out:function(s){var gg=g(s);return K.out([['g đo = 2h/t²',F(gg,2)+' m/s²'],['Giá trị chuẩn',F(9.8,1)+' m/s²'],['Sai lệch',F((gg-9.8)/9.8*100,1)+' %'],['Hệ số góc h/t²',F(gg/2,2)+' m/s²']])}},
 retest:function(){return K.rt(function(){
   var p=K.pick([[.8,.4],[1.8,.6],[3.2,.8],[.2,.2]]),h=p[0],t=p[1],gg=2*h/(t*t);
   return {t:'Thả vật từ độ cao '+F(h,1)+' m, thời gian rơi đo được '+F(t,1)+' s. Gia tốc rơi tự do tính được là bao nhiêu?',
    good:F(gg,1)+' m/s²',bad:[F(h/(t*t),1)+' m/s²',F(2*h/t,1)+' m/s²',F(h/t,1)+' m/s²'],tr:[0,-1,-1],
    h:'h = ½gt² nên g = 2h/t².',e:'g = 2·'+F(h,1)+'/'+F(t,1)+'² = '+F(gg,1)+' m/s².'}})},
 MS_OK:[function(s){return Math.abs(g(s)-9.8)<0.3},
  function(s){return K.eq(s.h,1)&&g(s)<=9.8*0.85+1e-9},
  function(s){return K.eq(s.h,2)&&Math.abs(g(s)-9.8)<0.5}]};
})();
