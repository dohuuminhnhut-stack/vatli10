(function(){
var K=window.K,F=K.F,C=K.C,W=100;
function vec(s){var th=s.th*Math.PI/180,vx=s.vn+s.vb*Math.cos(th),vy=s.vb*Math.sin(th);return {vx:vx,vy:vy,v:Math.sqrt(vx*vx+vy*vy),x12:s.vb*Math.cos(th),y12:vy}}
window.LESSON={id:'VL10-05',total:10,MINTH:9,chapter:'Chương 2 · Động học',
 title:'Bài 5. Chuyển động tổng hợp',
 intro:'Thuyền sang sông vừa tự chạy vừa bị dòng nước cuốn đi. Em sẽ cộng các vận tốc theo hướng để biết thuyền thật sự đi đâu. Sông rộng 100 m, hướng θ đo từ chiều dòng chảy.',
 END:'Muốn đến đúng điểm đối diện, phải hướng chếch ngược dòng cho phần vận tốc dọc bờ triệt tiêu dòng nước.',
 Q:[
  {t:'Thuyền chạy 3 m/s so với nước, hướng vuông góc với dòng chảy. Nước chảy 4 m/s so với bờ. Tốc độ của thuyền so với bờ là:',
   o:['5 m/s','7 m/s','1 m/s','4 m/s'],c:0,tr:[-1,0,-1,0],
   h:'Hai vận tốc vuông góc nhau thì cộng theo hình bình hành, độ lớn tính bằng định lí Pythagore.',
   e:'v₁₃ = √(3² + 4²) = 5 m/s. Cộng số học 3 + 4 = 7 chỉ đúng khi hai vận tốc cùng phương, cùng chiều.'},
  {t:'Sông rộng 200 m. Thuyền hướng vuông góc với bờ với tốc độ 4 m/s so với nước, nước chảy 3 m/s. Thời gian thuyền sang bờ bên kia là:',
   o:['50 s','40 s','67 s','29 s'],c:0,tr:[-1,1,1,0],
   h:'Thời gian sang sông chỉ do thành phần vận tốc vuông góc với bờ quyết định.',
   e:'Thành phần vuông góc bờ là 4 m/s nên t = 200/4 = 50 s. Dòng nước chỉ làm thuyền trôi dọc bờ, không đổi thời gian sang sông.'},
  {t:'Muốn thuyền đi đúng vuông góc với bờ để tới điểm đối diện, người lái phải:',
   o:['hướng mũi thuyền vuông góc với bờ','hướng chếch ngược dòng để vận tốc dọc bờ triệt tiêu','hướng chếch xuôi dòng','hướng thẳng ngược dòng'],c:1,tr:[2,-1,-1,-1],
   h:'Dòng nước kéo thuyền dọc bờ. Cần một thành phần vận tốc dọc bờ ngược lại để cân bằng.',
   e:'Thành phần dọc bờ của vận tốc thuyền so với nước phải bằng và ngược với vận tốc dòng nước. Khi đó v₁₃ vuông góc bờ.',
   r:{t:'Vì sao?',o:['Vì thành phần dọc bờ của v₁₃ phải bằng 0','Vì dòng nước đứng yên','Vì thuyền không chịu ảnh hưởng của nước','Vì tổng vận tốc luôn bằng 0'],c:0}},
  {t:'Thuyền chạy xuôi dòng với vận tốc 5 m/s so với nước, nước chảy 2 m/s so với bờ. Người đứng trên bờ thấy thuyền chạy với tốc độ:',
   o:['7 m/s','3 m/s','5 m/s','10 m/s'],c:0,tr:[-1,1,1,-1],
   h:'v₁₃ = v₁₂ + v₂₃. Cùng phương, cùng chiều thì cộng độ lớn.',
   e:'Thuyền (1), nước (2), bờ (3): v₁₃ = v₁₂ + v₂₃ = 5 + 2 = 7 m/s. Đáp án 5 m/s là bỏ qua dòng nước, 3 m/s là trừ nhầm.',
   r:{t:'Vì sao?',o:['Vì cùng phương, cùng chiều nên vận tốc cộng nhau','Vì nước luôn làm chậm thuyền','Vì vận tốc so với bờ luôn bằng vận tốc so với nước','Vì phải nhân hai vận tốc'],c:0}}],
 retest:function(){return K.rt(function(){
   var p=K.pick([[3,4],[6,8],[9,12],[5,12]]),a=p[0],b=p[1],v=Math.sqrt(a*a+b*b);
   return {t:'Ca nô chạy '+a+' km/h so với nước, hướng vuông góc với dòng chảy. Nước chảy '+b+' km/h so với bờ. Tốc độ của ca nô so với bờ là bao nhiêu?',
    good:F(v,0)+' km/h',bad:[F(a+b,0)+' km/h',F(Math.abs(b-a),0)+' km/h',F(Math.max(a,b),0)+' km/h'],tr:[0,-1,-1],
    h:'Hai vận tốc vuông góc: dùng định lí Pythagore.',e:'v = √('+a+'² + '+b+'²) = '+F(v,0)+' km/h.'}})},
 lab:{sliders:[
   {k:'vb',label:'Tốc độ thuyền so với nước v_12 (m/s)',min:1,max:6,step:1,val:3,fmt:function(x){return F(x,0)+' m/s'}},
   {k:'vn',label:'Tốc độ dòng nước v_23 (m/s)',min:0,max:4,step:1,val:2,fmt:function(x){return F(x,0)+' m/s'}},
   {k:'th',label:'Hướng mũi thuyền (so với chiều dòng chảy)',min:0,max:180,step:5,val:60,fmt:function(x){return F(x,0)+'°'}}],
  svg:function(s){
   var o=K.panel(6,6,628,388),S=[120,330],k=30,v=vec(s);
   o+=K.rect(30,86,580,244,'rgba(94,200,255,.10)',C.line,0)+K.T(320,76,'Bờ bên kia',{fs:12,fill:C.mute})+K.T(320,352,'Bờ xuất phát (sông rộng 100 m)',{fs:12,fill:C.mute});
   for(var i=0;i<4;i++)o+=K.arrow(430,130+i*52,500,130+i*52,'rgba(94,200,255,.35)',2);
   o+=K.T(520,126,'dòng nước',{fs:11,anchor:'start',fill:C.mute});
   if(v.vy>1e-9){var dy=244,dx=v.vx/v.vy*dy,ex=S[0]+dx,ey=S[1]-dy;if(ex>620){var f=(620-S[0])/dx;ex=620;ey=S[1]-dy*f}else if(ex<30){var f2=(30-S[0])/dx;ex=30;ey=S[1]-dy*f2}
    o+=K.line(S[0],S[1],ex,ey,'#4F46E5',2,'6 5')+K.circle(ex,ey,5,'#4F46E5');}
   o+=K.arrow(S[0],S[1],S[0]+v.x12*k,S[1]-v.y12*k,C.v)+K.arrow(S[0],S[1],S[0]+s.vn*k,S[1],C.a)+K.arrow(S[0],S[1],S[0]+v.vx*k,S[1]-v.vy*k,C.pink,5);
   o+=K.circle(S[0],S[1],5,'#4F46E5');
   o+=K.T(40,110,'v₁₂ (thuyền so với nước)',{anchor:'start',fs:12,fill:C.v,w:1})+K.T(40,128,'v₂₃ (nước so với bờ)',{anchor:'start',fs:12,fill:C.a,w:1})+K.T(40,146,'v₁₃ = v₁₂ + v₂₃ (thuyền so với bờ)',{anchor:'start',fs:12,fill:C.pink,w:1});
   return K.svg(o);},
  out:function(s){var v=vec(s);var t=v.vy>1e-9?W/v.vy:null;return K.out([['v₁₃ (so với bờ)',F(v.v,2)+' m/s'],['Thời gian sang sông',t?F(t,1)+' s':'không sang được'],['Trôi dọc bờ',t?F(v.vx*t,1)+' m':'—'],['Thành phần dọc bờ của v₁₃',F(v.vx,2)+' m/s']])}},
 MS:[
  {t:'Thuyền chạy 3 m/s so với nước, hướng vuông góc với dòng chảy, nước chảy 4 m/s. Đặt đúng các giá trị và đọc v₁₃.',h:'Đặt v_12 = 3, v_23 = 4, hướng = 90° (vuông góc với dòng).',
   ok:function(s){return s.vb===3&&s.vn===4&&s.th===90},d:'v₁₃ = √(3² + 4²) = 5 m/s.',k:'Hai vận tốc vuông góc thì độ lớn tổng hợp tính bằng Pythagore, không cộng số học.'},
  {t:'Làm cho thuyền đi đúng vuông góc với bờ (không bị trôi dọc bờ). Nước phải chảy (v_23 > 0).',h:'Thành phần dọc bờ của v₁₃ bằng 0: v_23 + v_12·cosθ = 0. Hướng phải lớn hơn 90°.',
   ok:function(s){var v=vec(s);return s.vn>0&&Math.abs(v.vx)<1e-6&&v.vy>0.5},d:'Ví dụ v_12 = 4, v_23 = 2, hướng 120°: 2 + 4·cos120° = 0, thuyền đi thẳng sang bờ đối diện.',k:'Muốn tới điểm đối diện, hướng chếch ngược dòng sao cho cosθ = −v_23/v_12 (cần v_12 > v_23).'},
  {t:'Với v_12 = 5 m/s, nước chảy 3 m/s và thuyền hướng vuông góc bờ, thuyền trôi bao nhiêu mét? Đặt tham số rồi chốt khi độ trôi bằng 60 m.',h:'Thời gian sang sông là 100/v_12 giây. Trôi = v_23 × thời gian.',
   ok:function(s){var v=vec(s);return v.vy>0&&Math.abs(v.vx*W/v.vy-60)<1e-6},d:'t = 100/5 = 20 s, trôi = 3 × 20 = 60 m.',k:'Thời gian sang sông phụ thuộc thành phần vận tốc vuông góc bờ; dòng nước chỉ quyết định độ trôi.'}],
 TF:[
  {t:'Về tính tương đối của chuyển động và cộng vận tốc:',s:[
   {t:'Vận tốc của một vật phụ thuộc vào hệ quy chiếu được chọn.',v:true,e:'Đúng.'},
   {t:'Cùng phương, cùng chiều thì v₁₃ = v₁₂ + v₂₃ về độ lớn.',v:true,e:'Đúng.'},
   {t:'Hai vận tốc vuông góc luôn cho độ lớn tổng hợp bằng tổng hai độ lớn.',v:false,e:'Sai: phải dùng Pythagore.'},
   {t:'Thuyền hướng vuông góc bờ sẽ sang sông lâu hơn nếu dòng nước chảy mạnh hơn.',v:false,e:'Sai: thời gian chỉ phụ thuộc v_12 vuông góc bờ.'}]},
  {t:'Thuyền sang sông (v_12 = 3 m/s, v_23 = 4 m/s):',s:[
   {t:'Hướng mũi thuyền vuông góc với bờ thì thuyền bị trôi xuôi dòng.',v:true,e:'Đúng.'},
   {t:'Muốn đi vuông góc với bờ phải hướng chếch ngược dòng.',v:true,e:'Đúng.'},
   {t:'Khi hướng vuông góc dòng chảy, v₁₃ = 7 m/s.',v:false,e:'Sai: v₁₃ = 5 m/s.'},
   {t:'Với v_12 < v_23 thì không thể đi vuông góc bờ.',v:true,e:'Đúng: cần cosθ = −v_23/v_12, vô lí nếu v_23 > v_12.'}]}],
 TRAPS:[
  {t:'Cộng số học hai vận tốc vuông góc',w:'3 m/s và 4 m/s vuông góc nhau mà ghi 7 m/s.',f:'Vận tốc là vectơ: vuông góc thì dùng Pythagore, ra 5 m/s.'},
  {t:'Dùng sai hệ quy chiếu',w:'Dùng v₁₃ để tính thời gian sang sông, hoặc nhầm v₁₂ với v₁₃.',f:'Viết rõ vật nào so với vật nào. Thời gian sang sông dùng thành phần vuông góc bờ.'},
  {t:'Tưởng hướng vuông góc bờ là tới điểm đối diện',w:'Thuyền hướng thẳng sang bờ kia nhưng bị dòng nước cuốn xuôi.',f:'Phải chếch ngược dòng một góc sao cho thành phần dọc bờ bằng 0.'},
  {t:'Nghĩ dòng nước làm sang sông lâu hơn',w:'Dòng chảy mạnh nên cho rằng mất nhiều thời gian hơn.',f:'Khi hướng vuông góc bờ, t = bề rộng / v_12, không phụ thuộc dòng nước.'}],
 MORE:'<p><b>Công thức tổng quát.</b> v₁₃ = v₁₂ + v₂₃ là phép cộng vectơ. Với hai vận tốc hợp nhau một góc α, độ lớn là √(v₁² + v₂² + 2v₁v₂cosα).</p><p><b>Máy bay và gió.</b> Cùng nguyên tắc: hướng bay so với không khí cộng với vận tốc gió cho hướng bay thật so với mặt đất.</p>'};
})();
