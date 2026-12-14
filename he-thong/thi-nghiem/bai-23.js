/* PHẦN MÃ của Bài 23. Định luật Hooke: phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm 3 nhiệm vụ.
   Không phải nội dung chữ: chữ nằm ở noi-dung/bai-23.js. Sửa file này cần biết lập trình. */
(function(){
var K=window.K,F=K.F,C=K.C;
function dl(s){return s.F/s.k*100}
window.LESSON_TN={id:"VL10-23",
 lab:{sliders:[{k:"k",label:"Độ cứng k (N/m)",min:50,max:500,step:50,val:100,fmt:function(x){return F(x,0)+' N/m'}},{k:"F",label:"Lực kéo F (N)",min:0,max:20,step:1,val:4,fmt:function(x){return F(x,0)+' N'}}],svg:function(s){
   var d=dl(s),P=K.plot({L:70,T:40,R:610,B:350,x:[0,40],y:[0,20],xl:'Δl (cm)',yl:'F (N)',nx:8,ny:5}),o=K.panel(6,6,628,388)+P.svg;
   var xe=Math.min(40,20*100/s.k);
   o+=K.line(P.X(0),P.Y(0),P.X(xe),P.Y(xe*s.k/100),C.v,4.5)+K.circle(P.X(Math.min(d,40)),P.Y(s.F),7,C.pink,'#4F46E5',2);
   o+=K.line(P.X(Math.min(d,40)),P.Y(s.F),P.X(Math.min(d,40)),P.Y(0),C.mute,1.5,'5 4')+K.line(P.X(0),P.Y(s.F),P.X(Math.min(d,40)),P.Y(s.F),C.mute,1.5,'5 4');
   o+=K.T(P.X(Math.min(d,40))+10,P.Y(s.F)-10,'Δl = '+F(d,1)+' cm',{anchor:'start',fs:13,fill:C.pink,w:1})+K.T(90,66,'k = '+F(s.k,0)+' N/m: giãn 1 m cần '+F(s.k,0)+' N, giãn 1 cm cần '+F(s.k/100,2)+' N',{anchor:'start',fs:13,fill:C.v,w:1});
   return K.svg(o);},out:function(s){return K.out([['Δl = F/k',F(dl(s),2)+' cm'],['k: cần bao nhiêu N để giãn 1 m',F(s.k,0)+' N'],['Tương đương, mỗi 1 cm cần',F(s.k/100,2)+' N'],['Nếu k gấp đôi → Δl',F(dl(s)/2,2)+' cm']])}},
 retest:function(){return K.rt(function(){
   var k=K.pick([50,100,200,400]),d=K.pick([2,5,10]),f=k*d/100;
   return {t:'Lò xo độ cứng '+k+' N/m bị kéo giãn '+d+' cm (trong giới hạn đàn hồi). Lực đàn hồi có độ lớn bao nhiêu?',
    good:F(f,1)+' N',bad:[F(k*d,0)+' N',F(k/d,1)+' N',F(f*10,1)+' N'],tr:[0,-1,-1],
    h:'F = k·Δl, đổi cm sang m.',e:'F = '+k+'·'+F(d/100,2)+' = '+F(f,1)+' N.'}})},
 MS_OK:[function(s){return s.k===200&&s.F===10},
  function(s){return s.F===5&&K.eq(dl(s),2.5)},
  function(s){return s.F===10&&K.eq(dl(s),10)}]};
})();
