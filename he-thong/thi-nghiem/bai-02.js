/* PHẦN MÃ của Bài 2. Vấn đề an toàn trong vật lí: phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm 3 nhiệm vụ.
   Không phải nội dung chữ: chữ nằm ở noi-dung/bai-02.js. Sửa file này cần biết lập trình. */
(function(){
var K=window.K,F=K.F,C=K.C;
/* mức dòng điện tham khảo qua cơ thể người (xoay chiều, mA) */
function zone(i){return i<1?['dưới ngưỡng cảm nhận',C.ok]:i<10?['cảm giác tê, giật nhẹ',C.acc]:i<30?['co cơ, khó rời tay',C.a]:['rất nguy hiểm, có thể ngừng thở',C.bad]}
window.LESSON_TN={id:"VL10-02",
 lab:{sliders:[{k:"U",label:"Điện áp U (V)",min:0,max:220,step:2,val:12,fmt:function(x){return F(x,0)+' V'}},{k:"R",label:"Điện trở cơ thể R (kΩ)",min:1,max:100,step:1,val:10,fmt:function(x){return F(x,0)+' kΩ'}}],svg:function(s){
   var I=s.U/(s.R*1000)*1000,z=zone(I),o=K.panel(6,6,628,388);
   // thang đo log
   var maxI=150,w=520,x0=60,y0=150;
   var xp=function(v){return x0+w*Math.min(1,Math.log(1+v*3)/Math.log(1+maxI*3))};
   o+=K.T(x0,40,'Dòng điện qua người (thang chia nhỏ ở vùng thấp)',{anchor:'start',fs:14,w:1});
   var zs=[[0,1,C.ok],[1,10,C.acc],[10,30,C.a],[30,maxI,C.bad]];
   zs.forEach(function(q){o+=K.rect(xp(q[0]),y0,xp(q[1])-xp(q[0]),34,q[2],null,0)});
   [0,1,10,30,100].forEach(function(v){o+=K.line(xp(v),y0,xp(v),y0+44,C.ink,1.2)+K.T(xp(v),y0+60,v+' mA',{fs:12,fill:C.mute})});
   o+=K.arrow(xp(Math.min(I,maxI)),y0-34,xp(Math.min(I,maxI)),y0-2,C.ink,4)+K.T(Math.max(80,Math.min(560,xp(Math.min(I,maxI)))),y0-42,'I = '+F(I,1)+' mA',{w:1});
   o+=K.T(x0,y0+100,'Mốc tham khảo: dưới 1 mA ít cảm nhận; 10 mA khó rời tay; trên 30 mA rất nguy hiểm.',{anchor:'start',fs:12,fill:C.mute});
   o+=K.T(x0,y0+150,'Tình trạng: '+z[0],{anchor:'start',fs:17,w:1,fill:z[1]});
   o+=K.T(x0,y0+200,'R nhỏ (da ướt, vết thương) ⇒ cùng U, dòng I lớn hơn.',{anchor:'start',fs:13,fill:C.mute});
   return K.svg(o);},out:function(s){var I=s.U/(s.R*1000)*1000,z=zone(I);return K.out([['I = U/R',F(I,1)+' mA'],['Điện áp',F(s.U,0)+' V'],['Điện trở',F(s.R,0)+' kΩ'],['Mức độ',z[0]]])}},
 retest:function(){return K.rt(function(){
   var U=K.pick([6,12,24,36,48]),R=K.pick([2000,3000,4000,6000]),I=U/R*1000;
   return {t:'Điện áp '+U+' V đặt lên người có điện trở '+R+' Ω. Dòng điện qua người là bao nhiêu?',
    good:F(I,1)+' mA',bad:[F(U*R/1000,1)+' mA',F(I*10,1)+' mA',F(R/U,1)+' mA'],tr:[2,2,2],
    h:'I = U/R, đổi A sang mA bằng cách nhân 1000.',e:'I = '+U+'/'+R+' = '+F(I/1000,4)+' A = '+F(I,1)+' mA.'}})},
 MS_OK:[function(s){return K.eq(s.U,12)&&K.eq(s.R,100)},
  function(s){return K.eq(s.U,220)&&K.eq(s.R,2)},
  function(s){var I=s.U/(s.R*1000)*1000;return I>=10&&I<30}]};
})();
