(function(){
var K=window.K,F=K.F,C=K.C,V0=2;
function kin(s,t){var a=(s.F-s.fms)/s.m,v,x;if(a>=0){v=V0+a*t;x=V0*t+.5*a*t*t}else{var ts=V0/(-a);if(t<=ts){v=V0+a*t;x=V0*t+.5*a*t*t}else{v=0;x=V0*ts+.5*a*ts*ts}}return {a:a,v:v,x:x}}
window.LESSON={id:'VL10-10',total:10,MINTH:9,chapter:'Chương 3 · Động lực học',
 title:'Bài 10. Ba định luật Newton về chuyển động',
 intro:'Lực không duy trì chuyển động mà làm đổi chuyển động. Em sẽ cho xe chạy với lực kéo và ma sát khác nhau để thấy a = hợp lực / m. Các định luật dùng trong hệ quy chiếu quán tính (gắn với mặt đất).',
 END:'Lực không giữ cho vật chuyển động. Lực chỉ cần thiết để làm vận tốc thay đổi.',
 Q:[
  {t:'Xe đang chạy thẳng đều trên đường ngang. Hợp lực tác dụng lên xe là:',
   o:['bằng 0','bằng lực kéo của động cơ','có phương chuyển động và khác 0','bằng trọng lượng của xe'],c:0,tr:[-1,0,0,-1],
   h:'Chuyển động thẳng đều có gia tốc không. Theo định luật II, gia tốc liên hệ với đại lượng nào?',
   e:'Vận tốc không đổi nên a = 0, do đó hợp lực bằng 0. Lực kéo của động cơ cân bằng với lực cản, không phải là hợp lực.'},
  {t:'Xe khối lượng 1000 kg chịu lực kéo 3000 N và lực cản 1000 N cùng phương. Gia tốc của xe là:',
   o:['2 m/s²','3 m/s²','4 m/s²','1 m/s²'],c:0,tr:[-1,3,3,-1],
   h:'Tính hợp lực (lực kéo trừ lực cản) rồi chia cho khối lượng.',
   e:'Hợp lực 3000 − 1000 = 2000 N, a = 2000/1000 = 2 m/s². Dùng 3000/1000 = 3 là bỏ qua lực cản.'},
  {t:'Quả bóng đập vào tường. Lực của bóng lên tường và lực của tường lên bóng:',
   o:['cùng độ lớn, ngược chiều, đặt vào hai vật khác nhau','triệt tiêu nhau nên bóng không chịu lực nào','tường tác dụng lên bóng lớn hơn vì tường cứng','bóng tác dụng lên tường lớn hơn vì bóng đang chuyển động'],c:0,tr:[-1,2,-1,-1],
   h:'Lực và phản lực đặt vào vật nào? Chúng có cộng được với nhau để triệt tiêu không?',
   e:'Định luật III: hai lực luôn cùng độ lớn, ngược chiều, nhưng đặt vào hai vật khác nhau nên không triệt tiêu nhau.',
   r:{t:'Vì sao hai lực này không triệt tiêu nhau?',o:['Vì chúng đặt vào hai vật khác nhau nên không thể cộng triệt tiêu','Vì tường đứng yên','Vì bóng nhẹ hơn tường','Vì lực chỉ tồn tại một chiều'],c:0}},
  {t:'Hai xe chịu cùng một lực kéo, bỏ qua ma sát và các lực cản. Xe A có khối lượng gấp đôi xe B. So sánh gia tốc:',
   o:['a_A bằng một nửa a_B','a_A gấp đôi a_B','a_A bằng a_B','không so sánh được'],c:0,tr:[-1,1,1,-1],
   h:'a = F/m. Cùng F, khối lượng lớn hơn thì gia tốc thế nào?',
   e:'a tỉ lệ nghịch với m. Khối lượng gấp đôi thì gia tốc giảm một nửa. Khối lượng đặc trưng cho mức quán tính của vật.',
   r:{t:'Vì sao?',o:['Vì a = F/m nên m lớn gấp đôi thì a giảm một nửa','Vì xe nặng được kéo mạnh hơn','Vì a không phụ thuộc m','Vì lực khác nhau'],c:0}}],
 retest:function(){return K.rt(function(){
   var m=K.pick([2,4,5]),a=K.pick([2,3]),f=K.pick([2,4,6]),Fk=m*a+f;
   return {t:'Vật khối lượng '+m+' kg chịu lực kéo '+Fk+' N và lực ma sát '+f+' N cùng phương, ngược chiều nhau. Gia tốc của vật là bao nhiêu?',
    good:F(a,1)+' m/s²',bad:[F(Fk/m,1)+' m/s²',F((Fk+f)/m,1)+' m/s²',F((Fk-f)*m,0)+' m/s²'],tr:[3,3,-1],
    h:'Tính hợp lực rồi chia cho khối lượng: a = (F − F_ms)/m.',e:'a = ('+Fk+' − '+f+')/'+m+' = '+F(a,1)+' m/s².'}})},
 lab:{anim:true,sliders:[
   {k:'F',label:'Lực kéo F (N)',min:0,max:20,step:1,val:8,fmt:function(x){return F(x,0)+' N'}},
   {k:'m',label:'Khối lượng m (kg)',min:1,max:10,step:1,val:2,fmt:function(x){return F(x,0)+' kg'}},
   {k:'fms',label:'Lực ma sát (N)',min:0,max:10,step:1,val:2,fmt:function(x){return F(x,0)+' N'}},
   {k:'t',label:'Thời gian t (s)',min:0,max:10,step:.5,val:3,fmt:function(x){return F(x,1)+' s'}}],
  svg:function(s,ta){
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
   return K.svg(o);},
  out:function(s){var k=kin(s,s.t),Fh=s.F-s.fms;return K.out([['Hợp lực F − F_ms',F(Fh,0)+' N'],['a = hợp lực / m',F((s.F-s.fms)/s.m,2)+' m/s²'],['Vận tốc tại t',F(k.v,1)+' m/s'],['Chuyển động',Fh===0?'thẳng đều':(Fh>0?'nhanh dần':'chậm dần')]])}},
 MS:[
  {t:'Không có ma sát. Vật nặng 5 kg. Chọn lực kéo để gia tốc đúng 2 m/s².',h:'F = m·a. Đặt F_ms = 0 và m = 5.',
   ok:function(s){return s.fms===0&&s.m===5&&s.F===10},d:'a = F/m = 10/5 = 2 m/s².',k:'Định luật II: a = hợp lực / khối lượng.'},
  {t:'Xe đang chạy 2 m/s. Cho xe chạy thẳng đều: giữ lực kéo khác 0 và đặt lực ma sát để hợp lực bằng 0.',h:'Hợp lực bằng 0 khi F bằng F_ms.',
   ok:function(s){return s.F>0&&s.F===s.fms},d:'F = F_ms nên a = 0, vận tốc giữ nguyên 2 m/s: chuyển động thẳng đều dù vẫn có lực kéo.',k:'Chuyển động thẳng đều cần hợp lực bằng 0, không cần hợp lực khác 0.'},
  {t:'Không có ma sát, lực kéo 12 N. Chọn khối lượng để gia tốc đúng 3 m/s².',h:'m = F/a.',
   ok:function(s){return s.F===12&&s.fms===0&&s.m===4},d:'m = 12/3 = 4 kg. Cùng lực, vật nặng hơn có gia tốc nhỏ hơn.',k:'Khối lượng càng lớn, vật càng "khó thay đổi vận tốc" (quán tính lớn).'}],
 TF:[
  {t:'Về định luật I và định luật II:',s:[
   {t:'Quán tính là tính chất giữ nguyên vận tốc của vật khi không có lực tác dụng.',v:true,e:'Đúng.'},
   {t:'Khối lượng là đại lượng đặc trưng cho mức quán tính của vật.',v:true,e:'Đúng.'},
   {t:'Vật chuyển động thẳng đều phải có lực tác dụng cùng chiều chuyển động.',v:false,e:'Sai: hợp lực bằng 0 là đủ.'},
   {t:'Khi hợp lực bằng 0, vật đứng yên hoặc chuyển động thẳng đều.',v:true,e:'Đúng.'}]},
  {t:'Về định luật II và III:',s:[
   {t:'Lực và phản lực đặt vào cùng một vật.',v:false,e:'Sai: đặt vào hai vật khác nhau.'},
   {t:'Lực và phản lực có cùng độ lớn và cùng bản chất.',v:true,e:'Đúng.'},
   {t:'a = F_hl/m, với F_hl là hợp lực tác dụng lên vật.',v:true,e:'Đúng.'},
   {t:'Cùng lực kéo, khối lượng gấp đôi thì gia tốc gấp đôi.',v:false,e:'Sai: gia tốc giảm một nửa.'}]}],
 TRAPS:[
  {t:'Nghĩ phải có lực thì vật mới chuyển động',w:'Thấy xe chạy đều nên cho rằng phải có hợp lực cùng chiều giữ cho nó chạy.',f:'Hợp lực bằng 0 vẫn chuyển động thẳng đều. Lực chỉ cần để thay đổi vận tốc.'},
  {t:'Nhầm khối lượng với trọng lượng',w:'Cho rằng khối lượng đặc trưng cho "sức nặng" chứ không phải quán tính.',f:'Khối lượng (kg) đặc trưng cho quán tính, trọng lượng (N) là lực hút của Trái Đất.'},
  {t:'Lực và phản lực triệt tiêu nhau',w:'Hai lực bằng nhau, ngược chiều nên cho là tổng bằng 0.',f:'Chúng đặt vào hai vật khác nhau, không cộng với nhau được.'},
  {t:'Dùng lực kéo thay cho hợp lực',w:'Tính a = lực kéo/m, bỏ qua lực ma sát.',f:'a = hợp lực/m: phải lấy lực kéo trừ lực cản trước.'}],
 MORE:'<p><b>Newton và Galileo.</b> Định luật I kế thừa ý của Galileo: bỏ ma sát đi thì vật cứ chuyển động đều mãi.</p><p><b>Đơn vị niutơn.</b> 1 N là lực làm vật 1 kg có gia tốc 1 m/s².</p>'};
})();
