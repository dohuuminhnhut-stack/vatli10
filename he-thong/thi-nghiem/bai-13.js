/* PHẦN MÃ của Bài 13. Tổng hợp lực – Phân tích lực: phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm 3 nhiệm vụ.
   Không phải nội dung chữ: chữ nằm ở noi-dung/bai-13.js. Sửa file này cần biết lập trình. */
(function(){
var K=window.K,F=K.F,C=K.C;
function res(s){var a=s.al*Math.PI/180;return Math.sqrt(s.F1*s.F1+s.F2*s.F2+2*s.F1*s.F2*Math.cos(a))}
window.LESSON_TN={id:"VL10-13",
 lab:{sliders:[{k:"F1",label:"Lực F_1 (N)",min:1,max:10,step:1,val:5,fmt:function(x){return F(x,0)+' N'}},{k:"F2",label:"Lực F_2 (N)",min:1,max:10,step:1,val:5,fmt:function(x){return F(x,0)+' N'}},{k:"al",label:"Góc giữa hai lực α",min:0,max:180,step:10,val:60,fmt:function(x){return F(x,0)+'°'}}],svg:function(s){
   var o=K.panel(6,6,628,388),O=[200,300],k=24,a=s.al*Math.PI/180;
   var p1=[O[0]+s.F1*k,O[1]],p2=[O[0]+s.F2*k*Math.cos(a),O[1]-s.F2*k*Math.sin(a)],pr=[p1[0]+p2[0]-O[0],p1[1]+p2[1]-O[1]];
   o+=K.line(p1[0],p1[1],pr[0],pr[1],C.mute,1.5,'5 5')+K.line(p2[0],p2[1],pr[0],pr[1],C.mute,1.5,'5 5');
   o+=K.arrow(O[0],O[1],p1[0],p1[1],C.v)+K.arrow(O[0],O[1],p2[0],p2[1],C.a)+K.arrow(O[0],O[1],pr[0],pr[1],C.pink,5)+K.circle(O[0],O[1],5,'#4F46E5');
   o+=K.T(p1[0]+10,p1[1]+18,'F₁',{fill:C.v,w:1,anchor:'start'})+K.T(p2[0]-6,p2[1]-8,'F₂',{fill:C.a,w:1})+K.T(pr[0]+12,pr[1]-8,'F = '+F(res(s),2)+' N',{fill:C.pink,w:1,anchor:'start'});
   o+=K.T(36,40,'Quy tắc hình bình hành: F là đường chéo xuất phát từ điểm đặt O',{anchor:'start',fs:12,fill:C.mute})+K.T(36,60,'F lớn nhất khi α = 0°, nhỏ nhất khi α = 180°.',{anchor:'start',fs:12,fill:C.mute});
   return K.svg(o);},out:function(s){var f=res(s);return K.out([['F = √(F₁² + F₂² + 2F₁F₂cosα)',F(f,2)+' N'],['F lớn nhất',F(s.F1+s.F2,1)+' N'],['F nhỏ nhất',F(Math.abs(s.F1-s.F2),1)+' N'],['F₁ + F₂',F(s.F1+s.F2,1)+' N']])}},
 retest:function(){return K.rt(function(){
   var p=K.pick([[3,4,90,5],[6,8,90,10],[5,12,90,13],[10,10,120,10],[4,4,120,4]]),a=p[0],b=p[1],al=p[2],f=p[3];
   return {t:'Hai lực '+a+' N và '+b+' N đồng quy, hợp nhau góc '+al+'°. Độ lớn hợp lực là bao nhiêu?',
    good:F(f,0)+' N',bad:[F(a+b,0)+' N',F(Math.abs(a-b),0)+' N',F(a*b/(a+b),1)+' N'],tr:[0,-1,-1],
    h:al===90?'Hai lực vuông góc: dùng Pythagore.':'Dùng F² = F₁² + F₂² + 2F₁F₂cosα.',e:'F = '+F(f,0)+' N.'}})},
 MS_OK:[function(s){return s.F1===3&&s.F2===4&&s.al===90},
  function(s){return s.F1===3&&s.F2===4&&s.al===180},
  function(s){return s.F1===10&&s.F2===10&&s.al===120}]};
})();
