/* PHẦN MÃ của Bài 10. Ba định luật Newton về chuyển động: phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm 3 nhiệm vụ.
   Không phải nội dung chữ: chữ nằm ở noi-dung/bai-10.js. Sửa file này cần biết lập trình. */
(function(){
var K=window.K,F=K.F,C=K.C,V0=2;
function kin(s,t){var a=(s.F-s.fms)/s.m,v,x;if(a>=0){v=V0+a*t;x=V0*t+.5*a*t*t}else{var ts=V0/(-a);if(t<=ts){v=V0+a*t;x=V0*t+.5*a*t*t}else{v=0;x=V0*ts+.5*a*ts*ts}}return {a:a,v:v,x:x}}
window.LESSON_TN={id:"VL10-10",
 lab:{anim:true,sliders:[{k:"F",label:"Lực kéo F (N)",min:0,max:20,step:1,val:8,fmt:function(x){return F(x,0)+' N'}},{k:"m",label:"Khối lượng m (kg)",min:1,max:10,step:1,val:2,fmt:function(x){return F(x,0)+' kg'}},{k:"fms",label:"Lực ma sát (N)",min:0,max:10,step:1,val:2,fmt:function(x){return F(x,0)+' N'}},{k:"t",label:"Thời gian t (s)",min:0,max:10,step:0.5,val:3,fmt:function(x){return F(x,1)+' s'}}],svg:function(s,ta){
   if(ta==null)ta=s.t;var o=K.panel(6,6,628,150)+K.panel(6,164,628,230),kk=kin(s,ta),i,hi=1;
   for(i=0;i<=20;i++)hi=Math.max(hi,kin(s,10*i/20).x);if(hi<20)hi=20;
   var px=function(x){return 60+x/hi*520};
   o+=K.line(30,100,612,100,C.ground,3);
   var cx=px(kk.x);o+=K.rect(cx-22,70,44,28,C.obj,'#4F46E5',5)+K.T(cx,89,s.m+' kg',{fs:11,fill:'#2a1b00',w:0}).replace('stroke-width:3.5px','stroke-width:0px');
   o+=K.arrow(cx+22,84,cx+22+s.F*5,84,C.pink,4)+K.arrow(cx-22,92,cx-22-s.fms*5,92,C.a,4);
   o+=K.T(cx+22+s.F*5/2,64,'F = '+F(s.F,0)+' N',{fs:12,fill:C.pink,w:1})+K.T(cx-22-s.fms*5/2,122,'F_ms = '+F(s.fms,0)+' N',{fs:12,fill:C.a,w:1});
   o+=K.T(34,26,'Xe bắt đầu với v₀ = 2 m/s',{anchor:'start',fs:12,fill:C.mute});
   var vmax=Math.max(4,V0+Math.max(0,kk.a)*10+1),P=K.plot({L:62,T:186,R:612,B:370,x:[0,10],y:[0,Math.ceil(vmax)],xl:'t (s)',yl:'v (m/s)',nx:10});o+=P.svg;
   var pts=[],q;for(i=0;i<=20;i++){q=ta*i/20;pts.push([q,kin(s,q).v])}
   o+=K.path(pts,P.X,P.Y,C.v,4.5)+K.circle(P.X(ta),P.Y(kk.v),6.5,C.v,'#4F46E5',2);
   return K.svg(o);},out:function(s){var k=kin(s,s.t),Fh=s.F-s.fms;return K.out([['Hợp lực F − F_ms',F(Fh,0)+' N'],['a = hợp lực / m',F((s.F-s.fms)/s.m,2)+' m/s²'],['Vận tốc tại t',F(k.v,1)+' m/s'],['Chuyển động',Fh===0?'thẳng đều':(Fh>0?'nhanh dần':'chậm dần')]])}},
 retest:function(){return K.rt(function(){
   var m=K.pick([2,4,5]),a=K.pick([2,3]),f=K.pick([2,4,6]),Fk=m*a+f;
   return {t:'Vật khối lượng '+m+' kg chịu lực kéo '+Fk+' N và lực ma sát '+f+' N cùng phương, ngược chiều nhau. Gia tốc của vật là bao nhiêu?',
    good:F(a,1)+' m/s²',bad:[F(Fk/m,1)+' m/s²',F((Fk+f)/m,1)+' m/s²',F((Fk-f)*m,0)+' m/s²'],tr:[3,3,-1],
    h:'Tính hợp lực rồi chia cho khối lượng: a = (F − F_ms)/m.',e:'a = ('+Fk+' − '+f+')/'+m+' = '+F(a,1)+' m/s².'}})},
 MS_OK:[function(s){return s.fms===0&&s.m===5&&s.F===10},
  function(s){return s.F>0&&s.F===s.fms},
  function(s){return s.F===12&&s.fms===0&&s.m===4}]};
})();
