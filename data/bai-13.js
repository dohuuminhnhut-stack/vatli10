(function(){
var K=window.K,F=K.F,C=K.C;
function res(s){var a=s.al*Math.PI/180;return Math.sqrt(s.F1*s.F1+s.F2*s.F2+2*s.F1*s.F2*Math.cos(a))}
window.LESSON={id:'VL10-13',total:10,MINTH:9,chapter:'Chương 3 · Động lực học',
 title:'Bài 13. Tổng hợp lực – Phân tích lực',
 intro:'Hai lực đồng quy được thay bằng một hợp lực theo quy tắc hình bình hành. Em sẽ đổi độ lớn và góc giữa hai lực để xem hợp lực biến đổi. α là góc giữa hai lực; trên mặt phẳng nghiêng, α là góc nghiêng so với phương ngang.',
 END:'Hợp lực không phải là phép cộng số: nó phụ thuộc cả độ lớn lẫn góc giữa các lực.',
 Q:[
  {t:'Hai lực 3 N và 4 N cùng tác dụng lên một chất điểm, hợp với nhau góc 90°. Độ lớn hợp lực là:',
   o:['5 N','7 N','1 N','3,5 N'],c:0,tr:[-1,0,-1,-1],
   h:'Hai lực vuông góc: hợp lực là đường chéo của hình chữ nhật.',
   e:'F = √(3² + 4²) = 5 N. Cộng số học 3 + 4 = 7 chỉ đúng khi hai lực cùng phương, cùng chiều.'},
  {t:'Hai lực có độ lớn 6 N và 8 N. Hợp lực của chúng KHÔNG thể có độ lớn:',
   o:['2 N','5 N','10 N','15 N'],c:3,tr:[-1,-1,-1,1],
   h:'Hợp lực nhỏ nhất khi hai lực ngược chiều, lớn nhất khi cùng chiều.',
   e:'|F₁ − F₂| ≤ F ≤ F₁ + F₂, tức 2 N ≤ F ≤ 14 N. Chỉ có 15 N nằm ngoài khoảng này.'},
  {t:'Vật 10 kg đặt trên mặt phẳng nghiêng góc 30° (g = 10 m/s²). Thành phần trọng lực dọc theo mặt phẳng nghiêng là:',
   o:['50 N','86,6 N','100 N','17 N'],c:0,tr:[-1,2,0,-1],
   h:'Thành phần song song với mặt phẳng nghiêng là P·sinα, thành phần vuông góc là P·cosα.',
   e:'P = 100 N, thành phần song song = P·sin30° = 50 N. Nhầm sin với cos cho 86,6 N.',
   r:{t:'Vì sao?',o:['Vì thành phần dọc mặt nghiêng là P·sinα','Vì thành phần dọc mặt nghiêng là P·cosα','Vì trọng lực chỉ có một thành phần','Vì góc nghiêng không ảnh hưởng'],c:0}},
  {t:'Hai lực 5 N và 5 N hợp với nhau góc 120°. Hợp lực có độ lớn:',
   o:['5 N','10 N','0 N','8,7 N'],c:0,tr:[-1,0,-1,-1],
   h:'Hai lực bằng nhau hợp nhau 120° tạo hình thoi gồm hai tam giác đều.',
   e:'F = √(25 + 25 + 2·25·cos120°) = √25 = 5 N. Hợp lực bằng đúng mỗi lực thành phần.',
   r:{t:'Vì sao?',o:['Vì hai lực bằng nhau hợp nhau 120° cho hợp lực bằng mỗi lực','Vì hai lực triệt tiêu','Vì cộng độ lớn','Vì góc không quan trọng'],c:0}}],
 retest:function(){return K.rt(function(){
   var p=K.pick([[3,4,90,5],[6,8,90,10],[5,12,90,13],[10,10,120,10],[4,4,120,4]]),a=p[0],b=p[1],al=p[2],f=p[3];
   return {t:'Hai lực '+a+' N và '+b+' N đồng quy, hợp nhau góc '+al+'°. Độ lớn hợp lực là bao nhiêu?',
    good:F(f,0)+' N',bad:[F(a+b,0)+' N',F(Math.abs(a-b),0)+' N',F(a*b/(a+b),1)+' N'],tr:[0,-1,-1],
    h:al===90?'Hai lực vuông góc: dùng Pythagore.':'Dùng F² = F₁² + F₂² + 2F₁F₂cosα.',e:'F = '+F(f,0)+' N.'}})},
 lab:{sliders:[
   {k:'F1',label:'Lực F_1 (N)',min:1,max:10,step:1,val:5,fmt:function(x){return F(x,0)+' N'}},
   {k:'F2',label:'Lực F_2 (N)',min:1,max:10,step:1,val:5,fmt:function(x){return F(x,0)+' N'}},
   {k:'al',label:'Góc giữa hai lực α',min:0,max:180,step:10,val:60,fmt:function(x){return F(x,0)+'°'}}],
  svg:function(s){
   var o=K.panel(6,6,628,388),O=[200,300],k=24,a=s.al*Math.PI/180;
   var p1=[O[0]+s.F1*k,O[1]],p2=[O[0]+s.F2*k*Math.cos(a),O[1]-s.F2*k*Math.sin(a)],pr=[p1[0]+p2[0]-O[0],p1[1]+p2[1]-O[1]];
   o+=K.line(p1[0],p1[1],pr[0],pr[1],C.mute,1.5,'5 5')+K.line(p2[0],p2[1],pr[0],pr[1],C.mute,1.5,'5 5');
   o+=K.arrow(O[0],O[1],p1[0],p1[1],C.v)+K.arrow(O[0],O[1],p2[0],p2[1],C.a)+K.arrow(O[0],O[1],pr[0],pr[1],C.pink,5)+K.circle(O[0],O[1],5,'#4F46E5');
   o+=K.T(p1[0]+10,p1[1]+18,'F₁',{fill:C.v,w:1,anchor:'start'})+K.T(p2[0]-6,p2[1]-8,'F₂',{fill:C.a,w:1})+K.T(pr[0]+12,pr[1]-8,'F = '+F(res(s),2)+' N',{fill:C.pink,w:1,anchor:'start'});
   o+=K.T(36,40,'Quy tắc hình bình hành: F là đường chéo xuất phát từ điểm đặt O',{anchor:'start',fs:12,fill:C.mute})+K.T(36,60,'F lớn nhất khi α = 0°, nhỏ nhất khi α = 180°.',{anchor:'start',fs:12,fill:C.mute});
   return K.svg(o);},
  out:function(s){var f=res(s);return K.out([['F = √(F₁² + F₂² + 2F₁F₂cosα)',F(f,2)+' N'],['F lớn nhất',F(s.F1+s.F2,1)+' N'],['F nhỏ nhất',F(Math.abs(s.F1-s.F2),1)+' N'],['F₁ + F₂',F(s.F1+s.F2,1)+' N']])}},
 MS:[
  {t:'Đặt F_1 = 3 N, F_2 = 4 N, α = 90° và đọc hợp lực.',h:'Hai lực vuông góc.',
   ok:function(s){return s.F1===3&&s.F2===4&&s.al===90},d:'F = √(9 + 16) = 5 N, nhỏ hơn 3 + 4 = 7 N.',k:'Hai lực vuông góc: F = √(F₁² + F₂²).'},
  {t:'Với F_1 = 3 N và F_2 = 4 N, làm cho hợp lực nhỏ nhất có thể.',h:'Hợp lực nhỏ nhất khi hai lực ngược chiều.',
   ok:function(s){return s.F1===3&&s.F2===4&&s.al===180},d:'α = 180°: F = |4 − 3| = 1 N.',k:'Hai lực ngược chiều thì hợp lực bằng hiệu độ lớn.'},
  {t:'Đặt hai lực bằng nhau F_1 = F_2 = 10 N sao cho hợp lực cũng bằng 10 N.',h:'Cần cosα = −1/2.',
   ok:function(s){return s.F1===10&&s.F2===10&&s.al===120},d:'α = 120°: F = √(100 + 100 − 100) = 10 N.',k:'Hai lực bằng nhau hợp nhau 120° thì hợp lực bằng mỗi lực.'}],
 TF:[
  {t:'Về tổng hợp lực:',s:[
   {t:'Hợp lực của hai lực đồng quy xác định bằng quy tắc hình bình hành.',v:true,e:'Đúng.'},
   {t:'Hợp lực luôn lớn hơn từng lực thành phần.',v:false,e:'Sai: có thể nhỏ hơn, thậm chí bằng 0.'},
   {t:'Hai lực cùng phương, cùng chiều có F = F₁ + F₂.',v:true,e:'Đúng.'},
   {t:'Hai lực vuông góc có F = F₁ + F₂.',v:false,e:'Sai: F = √(F₁² + F₂²).'}]},
  {t:'Về phân tích lực:',s:[
   {t:'Phân tích lực là thay một lực bằng các lực thành phần có tác dụng tương đương.',v:true,e:'Đúng.'},
   {t:'Có thể phân tích một lực theo hai phương bất kì không song song.',v:true,e:'Đúng.'},
   {t:'Thành phần của trọng lực dọc mặt phẳng nghiêng là P·cosα.',v:false,e:'Sai: là P·sinα.'},
   {t:'Hai lực 3 N và 4 N có thể cho hợp lực 8 N.',v:false,e:'Sai: hợp lực nằm trong khoảng 1 N đến 7 N.'}]}],
 TRAPS:[
  {t:'Cộng độ lớn các lực bất kể góc',w:'3 N + 4 N = 7 N dù hai lực vuông góc.',f:'Hợp lực là phép cộng vectơ: phải xét góc.'},
  {t:'Quên giới hạn của hợp lực',w:'Cho rằng hai lực 6 N và 8 N có thể cho hợp lực 15 N.',f:'|F₁ − F₂| ≤ F ≤ F₁ + F₂, tức 2 N đến 14 N.'},
  {t:'Nhầm sin và cos khi phân tích lực',w:'Lấy thành phần dọc mặt nghiêng là P·cosα.',f:'Dọc mặt nghiêng là P·sinα, vuông góc là P·cosα (α là góc nghiêng).'},
  {t:'Cho rằng hợp lực luôn lớn hơn lực thành phần',w:'Hợp lực chắc chắn "to hơn" các lực ghép lại.',f:'Hai lực ngược chiều có hợp lực nhỏ hơn cả hai.'}],
 MORE:'<p><b>Hợp lực của nhiều lực.</b> Ghép từng cặp một hoặc dùng phương pháp tọa độ: cộng các thành phần theo từng trục.</p><p><b>Cân bằng của chất điểm.</b> Hợp lực bằng 0. Ba lực đồng quy cân bằng thì lực này bằng và ngược với hợp lực của hai lực kia.</p>'};
})();
