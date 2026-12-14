/* PHẦN MÃ của Bài 12. Chuyển động của vật trong chất lưu: phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm 3 nhiệm vụ.
   Không phải nội dung chữ: chữ nằm ở noi-dung/bai-12.js. Sửa file này cần biết lập trình. */
(function(){
var K=window.K,F=K.F,C=K.C,G=10;
function vt(s){return Math.sqrt(s.m*G/s.k)}
function vel(s,t){var u=vt(s);return u*Math.tanh(G*t/u)}
window.LESSON_TN={id:"VL10-12",
 lab:{anim:true,sliders:[{k:"m",label:"Khối lượng m (kg)",min:1,max:10,step:1,val:2,fmt:function(x){return F(x,0)+' kg'}},{k:"k",label:"Hệ số cản k (kg/m)",min:0.05,max:1,step:0.05,val:0.5,fmt:function(x){return F(x,2)}},{k:"t",label:"Thời gian rơi t (s)",min:0,max:10,step:0.5,val:1,fmt:function(x){return F(x,1)+' s'}}],svg:function(s,ta){
   if(ta==null)ta=s.t;var u=vt(s),vmax=Math.max(10,Math.ceil(u*1.15/5)*5),P=K.plot({L:70,T:40,R:610,B:350,x:[0,10],y:[0,vmax],xl:'t (s)',yl:'v (m/s)',nx:10});
   var o=K.panel(6,6,628,388)+P.svg;
   o+=K.line(P.X(0),P.Y(u),P.X(10),P.Y(u),C.ok,2.5,'7 5')+K.T(P.X(10),P.Y(u)-8,'v_gh = '+F(u,1)+' m/s',{anchor:'end',fill:C.ok,w:1,fs:12});
   var pts=[],i,q;for(i=0;i<=40;i++){q=ta*i/40;pts.push([q,vel(s,q)])}
   o+=K.path(pts,P.X,P.Y,C.v,4.5)+K.circle(P.X(ta),P.Y(vel(s,ta)),6.5,C.v,'#4F46E5',2);
   o+=K.line(P.X(0),P.Y(0),P.X(Math.min(10,vmax/G)),P.Y(Math.min(vmax,10*G)),C.mute,1.5,'3 5')+K.T(P.X(vmax/G/2)+40,P.Y(vmax/2)+10,'rơi tự do v = g·t',{fs:11,fill:C.mute,anchor:'start'});
   return K.svg(o);},out:function(s){var u=vt(s),v=vel(s,s.t);return K.out([['v_gh = √(m·g/k)',F(u,2)+' m/s'],['v tại t',F(v,2)+' m/s'],['Gia tốc a = g(1 − v²/v_gh²)',F(G*(1-v*v/(u*u)),2)+' m/s²'],['Lực cản/trọng lực',F(v*v/(u*u)*100,0)+' %']])}},
 retest:function(){return K.rt(function(){
   var p=K.pick([[4,.1,20],[1,.1,10],[9,.1,30],[1,.4,5],[4,.4,10]]),m=p[0],k=p[1],v=p[2];
   return {t:'Vật khối lượng '+m+' kg rơi trong không khí, lực cản F_c = '+F(k,1)+'·v² (đơn vị SI), g = 10 m/s². Vận tốc giới hạn là bao nhiêu?',
    good:F(v,0)+' m/s',bad:[F(m*G/k,0)+' m/s',F(Math.sqrt(m/k),1)+' m/s',F(v/2,1)+' m/s'],tr:[2,3,-1],
    h:'Ở vận tốc giới hạn k·v² = m·g, nên v = √(mg/k).',e:'v = √('+m+'·10/'+F(k,1)+') = √'+F(m*G/k,0)+' = '+F(v,0)+' m/s.'}})},
 MS_OK:[function(s){return K.eq(vt(s),20)},
  function(s){return s.m===1&&K.eq(vt(s),10)},
  function(s){return s.t<=4&&vel(s,s.t)/vt(s)>=.95}]};
})();
