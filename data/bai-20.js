(function(){
var K=window.K,F=K.F,C=K.C,PI=Math.PI;
function r(s){var w=2*PI/s.T;return {w:w,v:w*s.r,a:w*w*s.r,f:1/s.T,ang:(s.t/s.T*360)%360}}
window.LESSON={id:'VL10-20',total:10,MINTH:9,chapter:'Chương 6 · Chuyển động tròn',
 title:'Bài 20. Động học của chuyển động tròn',
 intro:'Vật chuyển động tròn đều có tốc độ không đổi nhưng hướng vận tốc luôn đổi, nên vẫn có gia tốc hướng vào tâm. Em sẽ chỉnh bán kính và chu kì. Góc quay đo từ vị trí ban đầu, đơn vị độ hoặc rad cho rõ từng chỗ.',
 END:'Tốc độ không đổi chưa chắc gia tốc bằng 0: hướng đổi cũng là một kiểu gia tốc.',
 Q:[
  {t:'Chu kì T = 4 s của chuyển động tròn đều có nghĩa là:',
   o:['vật đi hết một vòng trong 4 s','vật đi được 4 vòng trong 1 s','vật đi được 4 m trong 1 s','vật quay 4 rad trong 1 s'],c:0,tr:[-1,1,-1,-1],
   h:'Chu kì là thời gian đi hết một vòng.',
   e:'T là thời gian đi hết một vòng. Số vòng trong 1 s là tần số f = 1/T = 0,25 Hz.'},
  {t:'Vật chuyển động tròn đều bán kính 2 m, chu kì 4 s. Tốc độ góc ω bằng:',
   o:['π/2 rad/s','π rad/s','2π rad/s','0,25 rad/s'],c:0,tr:[-1,-1,-1,-1],
   h:'ω = 2π/T.',
   e:'ω = 2π/4 = π/2 ≈ 1,57 rad/s. Bán kính không ảnh hưởng đến ω.'},
  {t:'Trong chuyển động tròn đều, vectơ gia tốc:',
   o:['hướng vào tâm quỹ đạo, độ lớn không đổi','bằng 0 vì tốc độ không đổi','hướng theo tiếp tuyến','hướng ra xa tâm'],c:0,tr:[-1,0,-1,-1],
   h:'Hướng của vận tốc thay đổi liên tục. Thay đổi vận tốc nghĩa là có gia tốc.',
   e:'Tốc độ không đổi nhưng hướng vận tốc đổi nên có gia tốc hướng tâm a = v²/r = ω²r.',
   r:{t:'Vì sao?',o:['Vì hướng của vận tốc luôn thay đổi','Vì tốc độ thay đổi','Vì vật chịu lực cản','Vì bán kính thay đổi'],c:0}},
  {t:'Hai điểm trên cùng một đĩa quay đều. Điểm A ở xa tâm hơn điểm B. So sánh:',
   o:['cùng ω, nhưng v_A lớn hơn v_B','ω_A lớn hơn, v bằng nhau','cùng v, nhưng ω_A nhỏ hơn','cùng ω và cùng v'],c:0,tr:[-1,2,3,3],
   h:'v = ω·r. Hai điểm cùng đĩa thì quay cùng một góc trong cùng thời gian.',
   e:'Cùng đĩa thì ω bằng nhau, v = ωr nên điểm xa tâm có tốc độ dài lớn hơn.',
   r:{t:'Vì sao?',o:['Vì cùng góc quay trong cùng thời gian nhưng A đi quãng đường dài hơn','Vì A nặng hơn','Vì B quay chậm hơn','Vì đĩa không đều'],c:0}}],
 retest:function(){return K.rt(function(){
   var R=K.pick([1,2,5]),T=K.pick([2,4,10]),v=2*PI*R/T;
   return {t:'Vật chuyển động tròn đều bán kính '+R+' m, chu kì '+T+' s. Tốc độ dài của vật là bao nhiêu? (lấy π = 3,14)',
    good:F(2*3.14*R/T,2)+' m/s',bad:[F(R/T,2)+' m/s',F(2*3.14*R*T,2)+' m/s',F(3.14*R/T,2)+' m/s'],tr:[-1,-1,-1],
    h:'v = 2πr/T.',e:'v = 2·3,14·'+R+'/'+T+' = '+F(2*3.14*R/T,2)+' m/s.'}})},
 lab:{anim:true,sliders:[
   {k:'r',label:'Bán kính r (m)',min:1,max:5,step:1,val:3,fmt:function(x){return F(x,0)+' m'}},
   {k:'T',label:'Chu kì T (s)',min:1,max:10,step:1,val:5,fmt:function(x){return F(x,0)+' s'}},
   {k:'t',label:'Thời gian t (s)',min:0,max:10,step:.5,val:1,fmt:function(x){return F(x,1)+' s'}}],
  svg:function(s,ta){
   if(ta==null)ta=s.t;var q=r(s),ang=(ta/s.T)*2*PI,cx=320,cy=210,R=s.r*32,px=cx+R*Math.cos(ang),py=cy-R*Math.sin(ang);
   var o=K.panel(6,6,628,388)+K.circle(cx,cy,R,'none',C.line,2.5)+K.circle(cx,cy,4,'#4F46E5');
   o+=K.line(cx,cy,px,py,C.mute,1.5,'5 4')+K.circle(px,py,10,C.pink,'#4F46E5',2);
   var tx=-Math.sin(ang),ty=-Math.cos(ang);
   o+=K.arrow(px,py,px+tx*50,py+ty*50,C.v,4.5)+K.arrow(px,py,px+(cx-px)/R*40,py+(cy-py)/R*40,C.a,4.5);
   o+=K.T(px+tx*50+(tx>=0?8:-8),py+ty*50,'v',{fill:C.v,w:1,fs:13,anchor:tx>=0?'start':'end'})+K.T(px+(cx-px)/R*40,py+(cy-py)/R*40-8,'a_ht',{fill:C.a,w:1,fs:13});
   o+=K.T(36,40,'v = '+F(q.v,2)+' m/s',{anchor:'start',fs:15,fill:C.v,w:1})+K.T(36,64,'a_ht = '+F(q.a,2)+' m/s²',{anchor:'start',fs:15,fill:C.a,w:1})+K.T(36,88,'Đã quay '+F((ta/s.T*360)%360,0)+'°',{anchor:'start',fs:13,fill:C.mute});
   return K.svg(o);},
  out:function(s){var q=r(s);return K.out([['ω = 2π/T',F(q.w,2)+' rad/s'],['Tốc độ dài v = ωr',F(q.v,2)+' m/s'],['Gia tốc hướng tâm ω²r',F(q.a,2)+' m/s²'],['Tần số f = 1/T',F(q.f,2)+' Hz']])}},
 MS:[
  {t:'Đặt r = 1 m và chu kì T = 2 s để tốc độ góc đúng π rad/s.',h:'ω = 2π/T.',
   ok:function(s){return s.r===1&&s.T===2},d:'ω = 2π/2 = π ≈ 3,14 rad/s, v = ωr ≈ 3,14 m/s.',k:'ω = 2π/T.'},
  {t:'Đặt r = 5 m, T = 10 s và để t = 2,5 s: vật quay được 1/4 vòng (90°).',h:'t/T = 1/4.',
   ok:function(s){return s.r===5&&s.T===10&&s.t===2.5},d:'Góc = 360°·t/T = 90°.',k:'Góc quay tỉ lệ với thời gian, quay đủ vòng sau một chu kì.'},
  {t:'Giữ T = 2 s, chọn bán kính lớn nhất để thấy tốc độ dài lớn nhất. Đặt r = 5 m.',h:'v = ωr: r lớn thì v lớn khi ω cố định.',
   ok:function(s){return s.r===5&&s.T===2},d:'v = π·5 ≈ 15,7 m/s, a = ω²r ≈ 49,3 m/s².',k:'Cùng ω thì điểm xa tâm có v và a lớn hơn.'}],
 TF:[
  {t:'Về chuyển động tròn đều:',s:[
   {t:'Tốc độ dài không đổi.',v:true,e:'Đúng.'},
   {t:'Vận tốc (vectơ) không đổi.',v:false,e:'Sai: hướng đổi liên tục.'},
   {t:'Gia tốc hướng vào tâm và có độ lớn a = ω²r.',v:true,e:'Đúng.'},
   {t:'Vật có gia tốc bằng 0 vì tốc độ không đổi.',v:false,e:'Sai: vẫn có gia tốc hướng tâm.'}]},
  {t:'Về chu kì, tần số, tốc độ góc:',s:[
   {t:'f = 1/T.',v:true,e:'Đúng.'},
   {t:'ω = 2π/T.',v:true,e:'Đúng.'},
   {t:'v = ωr.',v:true,e:'Đúng.'},
   {t:'Tăng bán kính (giữ ω) thì tốc độ góc tăng theo.',v:false,e:'Sai: ω không đổi, v tăng.'}]}],
 TRAPS:[
  {t:'Nghĩ tốc độ không đổi thì không có gia tốc',w:'Chuyển động tròn đều ghi a = 0.',f:'Có gia tốc hướng tâm vì hướng vận tốc đổi.'},
  {t:'Nhầm độ dài cung với góc',w:'Dùng độ làm ω.',f:'ω đo bằng rad/s, 360° = 2π rad.'},
  {t:'Nhầm chu kì với tần số',w:'Lấy f = T.',f:'f = 1/T, đơn vị Hz.'},
  {t:'Cho rằng ω phụ thuộc bán kính',w:'Điểm xa tâm quay "nhanh" hơn.',f:'ω giống nhau, chỉ v khác nhau.'}],
 MORE:'<p><b>Radian.</b> 1 rad là góc ở tâm chắn cung có độ dài bằng bán kính.</p><p><b>Vệ tinh địa tĩnh.</b> Chu kì 24 h bằng chu kì tự quay của Trái Đất nên luôn nằm trên một điểm cố định.</p>'};
})();
