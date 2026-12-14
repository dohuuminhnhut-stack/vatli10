/* PHẦN MÃ của Bài 9. Chuyển động ném: phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm 3 nhiệm vụ.
   Không phải nội dung chữ: chữ nằm ở noi-dung/bai-09.js. Sửa file này cần biết lập trình. */
(function(){
var K=window.K,F=K.F,C=K.C,G=10;
function tf(s){return Math.sqrt(2*s.h/G)}
window.LESSON_TN={id:"VL10-09",
 lab:{anim:true,sliders:[{k:"v0",label:"Vận tốc ném v_0 (m/s)",min:5,max:30,step:5,val:10,fmt:function(x){return F(x,0)+' m/s'}},{k:"h",label:"Độ cao ném h (m)",min:5,max:45,step:5,val:20,fmt:function(x){return F(x,0)+' m'}},{k:"t",label:"Thời gian t (s)",min:0,max:6,step:0.5,val:1,fmt:function(x){return F(x,1)+' s'}}],svg:function(s,ta){
   if(ta==null)ta=s.t;var T0=tf(s),tt=Math.min(ta,T0),k=5.6,gy=360,ox=40,o=K.panel(6,6,628,388);
   o+=K.line(20,gy,620,gy,C.ground,3)+K.rect(20,gy-s.h*k,26,s.h*k,'#C7D2FE',C.line,0);
   for(var m=0;m<=100;m+=20)o+=K.T(ox+m*k,gy+16,m+' m',{fs:10,fill:C.mute});
   var pts=[];for(var i=0;i<=40;i++){var q=T0*i/40;pts.push([ox+s.v0*q*k,gy-s.h*k+.5*G*q*q*k])}
   o+='<polyline fill="none" stroke="'+C.mute+'" stroke-width="1.5" stroke-dasharray="5 5" points="'+pts.map(function(p){return p[0]+','+p[1]}).join(' ')+'"/>';
   for(var j=0;j*0.5<=tt+1e-9;j++){var q2=j*.5;o+=K.circle(ox+s.v0*q2*k,gy-s.h*k+.5*G*q2*q2*k,3,'#4F46E5')}
   var x=ox+s.v0*tt*k,y=gy-s.h*k+.5*G*tt*tt*k,vy=G*tt;
   o+=K.circle(x,y,8,C.pink,'#4F46E5',2)+K.arrow(x,y,x+s.v0*3,y,C.v)+K.arrow(x,y,x,y+vy*3,C.a)+K.arrow(x,y,x+s.v0*3,y+vy*3,'#4F46E5',3);
   o+=K.line(ox+s.v0*T0*k,gy,ox+s.v0*T0*k,gy-8,C.ok,3)+K.T(Math.min(600,ox+s.v0*T0*k),gy-14,'L = '+F(s.v0*T0,1)+' m',{fill:C.ok,w:1,fs:12});
   o+=K.T(300,30,'v_x (xanh), v_y (cam), v (trắng)',{fs:11,fill:C.mute});
   return K.svg(o);},out:function(s){var T0=tf(s),tt=Math.min(s.t,T0),vy=G*tt;return K.out([['Thời gian bay √(2h/g)',F(T0,2)+' s'],['Tầm xa L = v₀·t_bay',F(s.v0*T0,1)+' m'],['Tại t: v_y = g·t',F(vy,1)+' m/s'],['Tại t: v = √(v₀² + v_y²)',F(Math.sqrt(s.v0*s.v0+vy*vy),1)+' m/s']])}},
 retest:function(){return K.rt(function(){
   var p=K.pick([[20,2],[45,3],[80,4]]),h=p[0],t=p[1],v0=K.pick([10,15,20]),L=v0*t;
   return {t:'Ném ngang một vật từ độ cao '+h+' m với vận tốc '+v0+' m/s (g = 10 m/s²). Tầm xa của vật là bao nhiêu?',
    good:F(L,0)+' m',bad:[F(v0*t*t,0)+' m',F(v0*t/2,1)+' m',F(v0/t,1)+' m'],tr:[2,-1,-1],
    h:'Tính thời gian bay t = √(2h/g) rồi nhân với v₀.',e:'t = √(2·'+h+'/10) = '+t+' s, L = '+v0+'·'+t+' = '+L+' m.'}})},
 MS_OK:[function(s){return s.h===20&&K.eq(s.v0*tf(s),30)},
  function(s){return K.eq(tf(s),3)},
  function(s){return K.eq(s.v0*tf(s),60)}]};
})();
