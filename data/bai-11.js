(function(){
var K=window.K,F=K.F,C=K.C,G=10;
function st(s){var N=s.m*G,fmax=s.mu*N,slide=s.F>fmax+1e-9,fms=slide?fmax:s.F,a=slide?(s.F-fmax)/s.m:0;return {N:N,fmax:fmax,slide:slide,fms:fms,a:a}}
window.LESSON={id:'VL10-11',total:10,MINTH:9,chapter:'Chương 3 · Động lực học',
 title:'Bài 11. Một số lực trong thực tiễn',
 intro:'Trọng lực, lực ma sát, lực căng dây và lực đẩy Archimedes. Em sẽ kéo một khối gỗ trên sàn để xem ma sát thay đổi thế nào (lấy g = 10 m/s²). Mặt bàn ngang, lực kéo ngang, vật ban đầu đứng yên; trong mô hình này μ nghỉ bằng μ trượt.',
 END:'Ma sát nghỉ tự điều chỉnh theo lực kéo cho đến một giới hạn; chỉ khi vượt giới hạn vật mới trượt.',
 Q:[
  {t:'Vật 2 kg đứng yên trên mặt bàn ngang (g = 10 m/s²). Độ lớn phản lực của mặt bàn lên vật là:',
   o:['20 N','2 N','0','200 N'],c:0,tr:[-1,0,-1,-1],
   h:'Vật đứng yên theo phương thẳng đứng nên N cân bằng với trọng lượng P = m·g.',
   e:'N = P = mg = 2·10 = 20 N. Nhầm khối lượng (kg) với trọng lượng (N) cho 2.'},
  {t:'Vật 5 kg trên sàn ngang, hệ số ma sát 0,4. Kéo bằng lực ngang 15 N, vật vẫn đứng yên. Lực ma sát tác dụng lên vật là:',
   o:['15 N','20 N','0','5 N'],c:0,tr:[-1,1,-1,-1],
   h:'Vật đứng yên thì hợp lực ngang bằng 0. Ma sát nghỉ cân bằng với lực kéo.',
   e:'Lực ma sát nghỉ cực đại là μN = 0,4·50 = 20 N. Lực kéo 15 N chưa vượt nên ma sát nghỉ bằng 15 N. Con số 20 N chỉ là giới hạn, không phải giá trị lúc này.'},
  {t:'Vật có thể tích 2 lít chìm hoàn toàn trong nước (ρ = 1000 kg/m³, g = 10 m/s²). Lực đẩy Archimedes là:',
   o:['20 N','2000 N','200 N','0,2 N'],c:0,tr:[-1,-1,-1,-1],
   h:'F_A = ρ·V·g. Đổi 2 lít sang m³ trước (1 lít = 0,001 m³).',
   e:'F_A = 1000 · 0,002 · 10 = 20 N. Quên đổi lít sang m³ cho kết quả lớn gấp 1000 lần.',
   r:{t:'Vì sao?',o:['Vì lực đẩy bằng trọng lượng phần chất lỏng bị vật chiếm chỗ','Vì lực đẩy bằng trọng lượng của vật','Vì lực đẩy không phụ thuộc thể tích','Vì nước luôn đẩy 10 N'],c:0}},
  {t:'Hai vật cùng thể tích cùng chìm hoàn toàn trong nước, vật A nặng gấp ba vật B. Lực đẩy Archimedes lên A so với B:',
   o:['bằng nhau','gấp ba lần','bằng một phần ba','không xác định'],c:0,tr:[-1,3,3,-1],
   h:'F_A = ρ·V·g chứa đại lượng nào của vật chìm?',
   e:'F_A chỉ phụ thuộc khối lượng riêng chất lỏng, thể tích phần chìm và g, không phụ thuộc khối lượng của vật. Hai vật cùng V nên F_A bằng nhau.',
   r:{t:'Vì sao?',o:['Vì F_A phụ thuộc thể tích phần chìm, không phụ thuộc khối lượng vật','Vì vật nặng bị đẩy mạnh hơn','Vì cả hai chìm nên F_A bằng 0','Vì F_A phụ thuộc màu vật'],c:0}}],
 retest:function(){return K.rt(function(){
   var m=K.pick([2,4,5,10]),mu=K.pick([.2,.3,.5]),f=mu*m*G;
   return {t:'Vật '+m+' kg trượt trên sàn ngang, hệ số ma sát trượt '+F(mu,1)+' (g = 10 m/s²). Độ lớn lực ma sát trượt là bao nhiêu?',
    good:F(f,1)+' N',bad:[F(mu*m,2)+' N',F(m*G,0)+' N',F(G/mu,1)+' N'],tr:[0,0,-1],
    h:'F_ms = μ·N, với N = m·g trên mặt phẳng ngang.',e:'F_ms = '+F(mu,1)+' · '+m+' · 10 = '+F(f,1)+' N.'}})},
 lab:{sliders:[
   {k:'m',label:'Khối lượng m (kg)',min:1,max:10,step:1,val:5,fmt:function(x){return F(x,0)+' kg'}},
   {k:'mu',label:'Hệ số ma sát μ',min:.1,max:.8,step:.1,val:.3,fmt:function(x){return F(x,1)}},
   {k:'F',label:'Lực kéo ngang F (N)',min:0,max:80,step:5,val:10,fmt:function(x){return F(x,0)+' N'}}],
  svg:function(s){
   var r=st(s),o=K.panel(6,6,628,388),cx=290,gy=260,w=70+s.m*3;
   o+=K.line(30,gy,610,gy,C.ground,4);
   o+=K.rect(cx-w/2,gy-w,w,w,C.obj,'#4F46E5',6)+K.T(cx,gy-w/2+5,s.m+' kg',{fill:'#2a1b00'}).replace('stroke-width:3.5px','stroke-width:0px');
   o+=K.arrow(cx+w/2,gy-w/2,cx+w/2+s.F*2.5,gy-w/2,C.pink,5)+K.arrow(cx-w/2,gy-12,cx-w/2-r.fms*2.5,gy-12,C.a,5);
   o+=K.arrow(cx,gy-w,cx,gy-w-r.N*1.2,C.v,4)+K.arrow(cx,gy-w/2,cx,gy-w/2+r.N*1.2,C.ok,4);
   o+=K.T(cx+w/2+s.F*1.25,gy-w/2-14,'F = '+F(s.F,0)+' N',{fill:C.pink,w:1,fs:12})+K.T(cx-w/2-r.fms*1.25,gy-30,'F_ms = '+F(r.fms,1)+' N',{fill:C.a,w:1,fs:12})+K.T(cx+10,gy-w-r.N*1.2-8,'N = '+F(r.N,0)+' N',{fill:C.v,w:1,fs:12,anchor:'start'})+K.T(cx+10,gy-w/2+r.N*1.2+16,'P = '+F(r.N,0)+' N',{fill:C.ok,w:1,fs:12,anchor:'start'});
   o+=K.T(30,40,r.slide?'Vật TRƯỢT với a = '+F(r.a,2)+' m/s²':'Vật ĐỨNG YÊN (ma sát nghỉ = lực kéo)',{anchor:'start',fs:16,w:1,fill:r.slide?C.ok:C.acc});
   o+=K.T(30,64,'Ma sát cực đại μN = '+F(r.fmax,1)+' N',{anchor:'start',fs:13,fill:C.mute});
   return K.svg(o);},
  out:function(s){var r=st(s);return K.out([['P = N = m·g',F(r.N,0)+' N'],['Ma sát cực đại μN',F(r.fmax,1)+' N'],['Lực ma sát hiện tại',F(r.fms,1)+' N'],['Gia tốc',F(r.a,2)+' m/s²']])}},
 MS:[
  {t:'Với m = 5 kg và μ = 0,4, đặt lực kéo 15 N sao cho vật vẫn đứng yên. Lực ma sát lúc đó là bao nhiêu?',h:'μN = 0,4·50 = 20 N. Lực kéo phải nhỏ hơn giới hạn này.',
   ok:function(s){return s.m===5&&K.eq(s.mu,.4)&&s.F===15},d:'F = 15 N < 20 N nên vật không trượt, ma sát nghỉ bằng 15 N.',k:'Ma sát nghỉ bằng lực kéo cho đến giới hạn μN.'},
  {t:'Với m = 5 kg và μ = 0,4, kéo bằng 30 N. Quan sát gia tốc.',h:'F = 30 > μN = 20: vật trượt, a = (F − μN)/m.',
   ok:function(s){return s.m===5&&K.eq(s.mu,.4)&&s.F===30},d:'a = (30 − 20)/5 = 2 m/s².',k:'Khi trượt, ma sát bằng μN và a = (F − μN)/m.'},
  {t:'Chọn m và μ sao cho lực ma sát trượt đúng 10 N, rồi đặt lực kéo lớn hơn 10 N để vật trượt.',h:'μ·m·g = 10 nên μ·m = 1. Ví dụ m = 5, μ = 0,2.',
   ok:function(s){return K.eq(s.mu*s.m*G,10)&&s.F>10},d:'Ví dụ m = 5 kg, μ = 0,2: F_ms = 0,2·5·10 = 10 N.',k:'Ma sát trượt F_ms = μN không phụ thuộc diện tích tiếp xúc hay vận tốc, chỉ phụ thuộc μ và N.'}],
 TF:[
  {t:'Về trọng lực, ma sát, lực căng, lực đẩy Archimedes:',s:[
   {t:'Trọng lực có độ lớn P = m·g.',v:true,e:'Đúng.'},
   {t:'Độ lớn lực ma sát trượt tỉ lệ với áp lực N.',v:true,e:'Đúng: F_ms = μN.'},
   {t:'Lực căng dây luôn bằng trọng lượng của vật treo.',v:false,e:'Sai: chỉ bằng khi vật cân bằng.'},
   {t:'Lực đẩy Archimedes phụ thuộc khối lượng riêng của vật chìm.',v:false,e:'Sai: phụ thuộc khối lượng riêng chất lỏng và thể tích phần chìm.'}]},
  {t:'Về ma sát và lực đẩy:',s:[
   {t:'Khi lực kéo chưa đủ để vật trượt, ma sát nghỉ bằng lực kéo.',v:true,e:'Đúng.'},
   {t:'Ma sát nghỉ cực đại thường không nhỏ hơn ma sát trượt.',v:true,e:'Đúng.'},
   {t:'Vật nặng 20 N luôn có áp lực lên mọi mặt phẳng bằng 20 N.',v:false,e:'Sai: trên mặt phẳng nghiêng N nhỏ hơn P.'},
   {t:'Tăng thể tích phần chìm gấp đôi thì lực đẩy Archimedes gấp đôi.',v:true,e:'Đúng: F_A = ρVg.'}]}],
 TRAPS:[
  {t:'Nhầm kilôgam với niutơn',w:'Vật 2 kg nên "trọng lượng 2 N".',f:'P = m·g = 20 N. Khối lượng đo bằng kg, trọng lượng bằng N.'},
  {t:'Cho rằng ma sát nghỉ luôn bằng μN',w:'Tính ma sát nghỉ 20 N trong khi kéo mới 15 N.',f:'μN là giới hạn trên. Chưa trượt thì ma sát nghỉ bằng lực kéo.'},
  {t:'Nghĩ ma sát chỉ có hại',w:'Coi ma sát là lực cản cần loại bỏ.',f:'Không có ma sát nghỉ thì xe không tăng tốc được, người không đi được.'},
  {t:'Nghĩ lực đẩy Archimedes phụ thuộc trọng lượng vật',w:'Vật nặng gấp ba thì bị đẩy mạnh gấp ba.',f:'F_A = ρVg chỉ phụ thuộc chất lỏng và thể tích phần chìm.'}],
 MORE:'<p><b>Vật nổi, vật chìm.</b> Vật nổi khi lực đẩy Archimedes có thể cân bằng với trọng lượng, tức khối lượng riêng nhỏ hơn chất lỏng.</p><p><b>Lực căng dây.</b> Dây nhẹ, không giãn truyền lực căng bằng nhau dọc dây; hướng dọc dây, từ vật về phía dây.</p>'};
})();
