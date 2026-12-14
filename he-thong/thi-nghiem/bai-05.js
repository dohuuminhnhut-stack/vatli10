/* PHẦN MÃ của Bài 5. Chuyển động tổng hợp: phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm 3 nhiệm vụ.
   Không phải nội dung chữ: chữ nằm ở noi-dung/bai-05.js. Sửa file này cần biết lập trình. */
(function(){
var K=window.K,F=K.F,C=K.C,W=100;
function vec(s){var th=s.th*Math.PI/180,vx=s.vn+s.vb*Math.cos(th),vy=s.vb*Math.sin(th);return {vx:vx,vy:vy,v:Math.sqrt(vx*vx+vy*vy),x12:s.vb*Math.cos(th),y12:vy}}
window.LESSON_TN={id:"VL10-05",
 lab:{sliders:[{k:"vb",label:"Tốc độ thuyền so với nước v_12 (m/s)",min:1,max:6,step:1,val:3,fmt:function(x){return F(x,0)+' m/s'}},{k:"vn",label:"Tốc độ dòng nước v_23 (m/s)",min:0,max:4,step:1,val:2,fmt:function(x){return F(x,0)+' m/s'}},{k:"th",label:"Hướng mũi thuyền (so với chiều dòng chảy)",min:0,max:180,step:5,val:60,fmt:function(x){return F(x,0)+'°'}}],svg:function(s){
   var o=K.panel(6,6,628,388),S=[120,330],k=30,v=vec(s);
   o+=K.rect(30,86,580,244,'rgba(94,200,255,.10)',C.line,0)+K.T(320,76,'Bờ bên kia',{fs:12,fill:C.mute})+K.T(320,352,'Bờ xuất phát (sông rộng 100 m)',{fs:12,fill:C.mute});
   for(var i=0;i<4;i++)o+=K.arrow(430,130+i*52,500,130+i*52,'rgba(94,200,255,.35)',2);
   o+=K.T(520,126,'dòng nước',{fs:11,anchor:'start',fill:C.mute});
   if(v.vy>1e-9){var dy=244,dx=v.vx/v.vy*dy,ex=S[0]+dx,ey=S[1]-dy;if(ex>620){var f=(620-S[0])/dx;ex=620;ey=S[1]-dy*f}else if(ex<30){var f2=(30-S[0])/dx;ex=30;ey=S[1]-dy*f2}
    o+=K.line(S[0],S[1],ex,ey,'#4F46E5',2,'6 5')+K.circle(ex,ey,5,'#4F46E5');}
   o+=K.arrow(S[0],S[1],S[0]+v.x12*k,S[1]-v.y12*k,C.v)+K.arrow(S[0],S[1],S[0]+s.vn*k,S[1],C.a)+K.arrow(S[0],S[1],S[0]+v.vx*k,S[1]-v.vy*k,C.pink,5);
   o+=K.circle(S[0],S[1],5,'#4F46E5');
   o+=K.T(40,110,'v₁₂ (thuyền so với nước)',{anchor:'start',fs:12,fill:C.v,w:1})+K.T(40,128,'v₂₃ (nước so với bờ)',{anchor:'start',fs:12,fill:C.a,w:1})+K.T(40,146,'v₁₃ = v₁₂ + v₂₃ (thuyền so với bờ)',{anchor:'start',fs:12,fill:C.pink,w:1});
   return K.svg(o);},out:function(s){var v=vec(s);var t=v.vy>1e-9?W/v.vy:null;return K.out([['v₁₃ (so với bờ)',F(v.v,2)+' m/s'],['Thời gian sang sông',t?F(t,1)+' s':'không sang được'],['Trôi dọc bờ',t?F(v.vx*t,1)+' m':'—'],['Thành phần dọc bờ của v₁₃',F(v.vx,2)+' m/s']])}},
 retest:function(){return K.rt(function(){
   var p=K.pick([[3,4],[6,8],[9,12],[5,12]]),a=p[0],b=p[1],v=Math.sqrt(a*a+b*b);
   return {t:'Ca nô chạy '+a+' km/h so với nước, hướng vuông góc với dòng chảy. Nước chảy '+b+' km/h so với bờ. Tốc độ của ca nô so với bờ là bao nhiêu?',
    good:F(v,0)+' km/h',bad:[F(a+b,0)+' km/h',F(Math.abs(b-a),0)+' km/h',F(Math.max(a,b),0)+' km/h'],tr:[0,-1,-1],
    h:'Hai vận tốc vuông góc: dùng định lí Pythagore.',e:'v = √('+a+'² + '+b+'²) = '+F(v,0)+' km/h.'}})},
 MS_OK:[function(s){return s.vb===3&&s.vn===4&&s.th===90},
  function(s){var v=vec(s);return s.vn>0&&Math.abs(v.vx)<1e-6&&v.vy>0.5},
  function(s){var v=vec(s);return v.vy>0&&Math.abs(v.vx*W/v.vy-60)<1e-6}]};
})();
