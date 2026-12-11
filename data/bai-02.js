(function(){
var K=window.K,F=K.F,C=K.C;
/* mức dòng điện tham khảo qua cơ thể người (xoay chiều, mA) */
function zone(i){return i<1?['dưới ngưỡng cảm nhận',C.ok]:i<10?['cảm giác tê, giật nhẹ',C.acc]:i<30?['co cơ, khó rời tay',C.a]:['rất nguy hiểm, có thể ngừng thở',C.bad]}
window.LESSON={id:'VL10-02',total:10,MINTH:9,chapter:'Chương 1 · Mở đầu',
 title:'Bài 2. Vấn đề an toàn trong vật lí',
 intro:'Phòng thí nghiệm và đời sống đều có rủi ro. Em sẽ tính dòng điện qua cơ thể để thấy vì sao điện áp và độ ẩm của da quan trọng. Các hoạt động điện trong bài chỉ là mô phỏng, không bao giờ thử trên người thật.',
 END:'An toàn không phải là sợ hãi, mà là biết rủi ro nằm ở đâu và chặn nó trước khi xảy ra.',
 Q:[
  {t:'Trước khi làm thí nghiệm, việc nên làm đầu tiên là:',
   o:['Bắt tay vào làm ngay cho kịp giờ','Đọc hướng dẫn, nhận biết rủi ro và biện pháp an toàn','Hỏi bạn cùng bàn xem có nguy hiểm không rồi tự quyết','Tắt hết đèn để dễ quan sát'],c:1,tr:[0,-1,3,-1],
   h:'Biết rủi ro nằm ở đâu thì mới biết phải chặn nó như thế nào.',
   e:'An toàn bắt đầu từ việc đọc quy định, nhận biết nguy cơ (điện, nhiệt, hóa chất, vật sắc nhọn...) và chuẩn bị biện pháp phòng tránh trước khi làm.'},
  {t:'Biển cảnh báo hình tia sét trong tam giác vàng cho biết nơi có:',
   o:['nguy cơ điện giật','nguy cơ cháy','chất độc','tia laser'],c:0,tr:[-1,-1,-1,-1],
   h:'Hình tia sét thường gắn với điện áp cao.',
   e:'Tia sét trong tam giác cảnh báo nguy hiểm về điện. Biển cháy là ngọn lửa, chất độc là đầu lâu xương chéo.'},
  {t:'Điện áp 12 V đặt lên người có điện trở 4000 Ω (da ẩm). Dòng điện qua người là bao nhiêu?',
   o:['3 mA','48 mA','333 mA','0,3 mA'],c:0,tr:[-1,2,2,-1],
   h:'I = U/R. Đổi đơn vị đúng: 12/4000 ra ampe, rồi đổi sang mA.',
   e:'I = 12/4000 = 0,003 A = 3 mA. Nhân thay vì chia cho ra 48 000, và quên đổi A sang mA là lỗi thường gặp.',
   r:{t:'Vì sao dòng này vẫn cần cẩn thận dù nhỏ?',o:['Vì dòng điện qua người phụ thuộc cả U lẫn R, mà da ướt có R rất nhỏ','Vì điện áp 12 V luôn gây tử vong','Vì dòng điện nào cũng như nhau','Vì điện trở người bằng không'],c:0}},
  {t:'Phát biểu nào đúng khi nói về dòng điện qua cơ thể người?',
   o:['Cùng một điện áp, da ướt nguy hiểm hơn da khô','Chỉ có điện áp trên 1000 V mới nguy hiểm','Dòng điện nhỏ hơn 1 A thì chắc chắn an toàn','Điện trở của người luôn là một hằng số'],c:0,tr:[-1,1,1,-1],
   h:'Da ướt có điện trở lớn hay nhỏ? Điện áp không đổi thì I thay đổi thế nào?',
   e:'I = U/R. Da ướt có R nhỏ hơn nên cùng U sẽ có I lớn hơn. Dòng điện chỉ vài chục mA đã có thể rất nguy hiểm, không cần đến 1 A hay 1000 V.',
   r:{t:'Vì sao?',o:['Vì R nhỏ hơn thì I = U/R lớn hơn','Vì da ướt làm tăng điện áp','Vì nước dẫn nhiệt tốt','Vì da ướt làm người nặng hơn'],c:0}}],
 retest:function(){return K.rt(function(){
   var U=K.pick([6,12,24,36,48]),R=K.pick([2000,3000,4000,6000]),I=U/R*1000;
   return {t:'Điện áp '+U+' V đặt lên người có điện trở '+R+' Ω. Dòng điện qua người là bao nhiêu?',
    good:F(I,1)+' mA',bad:[F(U*R/1000,1)+' mA',F(I*10,1)+' mA',F(R/U,1)+' mA'],tr:[2,2,2],
    h:'I = U/R, đổi A sang mA bằng cách nhân 1000.',e:'I = '+U+'/'+R+' = '+F(I/1000,4)+' A = '+F(I,1)+' mA.'}})},
 lab:{sliders:[
   {k:'U',label:'Điện áp U (V)',min:0,max:220,step:2,val:12,fmt:function(x){return F(x,0)+' V'}},
   {k:'R',label:'Điện trở cơ thể R (kΩ)',min:1,max:100,step:1,val:10,fmt:function(x){return F(x,0)+' kΩ'}}],
  svg:function(s){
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
   return K.svg(o);},
  out:function(s){var I=s.U/(s.R*1000)*1000,z=zone(I);return K.out([['I = U/R',F(I,1)+' mA'],['Điện áp',F(s.U,0)+' V'],['Điện trở',F(s.R,0)+' kΩ'],['Mức độ',z[0]]])}},
 MS:[
  {t:'Trong mô phỏng, đặt U = 12 V và R = 100 kΩ (da khô). Chỉ thao tác trên mô phỏng.',h:'Kéo U về 12 V và R lên 100 kΩ.',
   ok:function(s){return K.eq(s.U,12)&&K.eq(s.R,100)},d:'I = 12/100 000 = 0,12 mA, dưới ngưỡng cảm nhận.',k:'I = U/R: điện áp thấp và điện trở lớn thì dòng điện nhỏ.'},
  {t:'Đặt điện áp lưới 220 V lên người có da ướt, điện trở 2 kΩ.',h:'U = 220 V, R = 2 kΩ. Nhìn mức độ nguy hiểm.',
   ok:function(s){return K.eq(s.U,220)&&K.eq(s.R,2)},d:'I = 220/2000 = 0,11 A = 110 mA, rất nguy hiểm.',k:'Da ướt làm điện trở giảm mạnh, cùng một điện áp nhưng dòng điện lớn hơn nhiều.'},
  {t:'Tìm một cặp (U, R) cho dòng điện nằm trong vùng "co cơ, khó rời tay" (từ 10 mA đến dưới 30 mA).',h:'I = U/R. Chọn R = 10 kΩ thì U khoảng bao nhiêu để I thuộc khoảng 10–30 mA?',
   ok:function(s){var I=s.U/(s.R*1000)*1000;return I>=10&&I<30},d:'Trong mô hình, dòng điện ở mức này có thể gây co cơ và làm người bị điện giật khó buông tay. Mức độ nguy hiểm còn phụ thuộc đường đi của dòng điện, thời gian và loại dòng điện.',k:'Ngưỡng nguy hiểm tính theo dòng điện (mA), nên điện trở cơ thể quan trọng không kém điện áp.'}],
 TF:[
  {t:'Về an toàn trong phòng thí nghiệm:',s:[
   {t:'Phải đọc hướng dẫn và nội quy trước khi làm thí nghiệm.',v:true,e:'Đúng.'},
   {t:'Có thể dùng thiết bị điện khi tay ướt nếu làm cẩn thận.',v:false,e:'Sai: tay ướt làm điện trở giảm, dòng điện qua người lớn hơn.'},
   {t:'Biển tia sét trong tam giác vàng cảnh báo nguy cơ điện.',v:true,e:'Đúng.'},
   {t:'Chỉ cần quan sát khi thầy cô làm, không cần mặc đồ bảo hộ.',v:false,e:'Sai: dụng cụ bảo hộ (kính, găng, áo choàng) dùng theo yêu cầu của thí nghiệm.'}]},
  {t:'Về dòng điện qua cơ thể (I = U/R):',s:[
   {t:'Cùng điện áp, điện trở người càng nhỏ thì dòng điện càng lớn.',v:true,e:'Đúng: I tỉ lệ nghịch với R.'},
   {t:'Điện áp 12 V đặt lên điện trở 4 kΩ cho dòng 48 mA.',v:false,e:'Sai: 12/4000 = 3 mA.'},
   {t:'Dòng điện vài chục mA qua người đã có thể rất nguy hiểm.',v:true,e:'Đúng: trên khoảng 30 mA có thể gây co cơ hô hấp.'},
   {t:'Chỉ cần điện áp thấp hơn 1000 V là hoàn toàn an toàn.',v:false,e:'Sai: nguy hiểm phụ thuộc dòng điện, mà dòng phụ thuộc cả U và R.'}]}],
 TRAPS:[
  {t:'Bắt tay làm ngay rồi mới đọc hướng dẫn',w:'Vội vàng bật nguồn khi chưa biết dụng cụ dùng ra sao.',f:'Đọc hướng dẫn, kiểm tra dụng cụ, rồi mới bật nguồn.'},
  {t:'Tin rằng điện áp thấp là luôn an toàn',w:'Nghĩ chỉ có điện áp rất cao mới nguy hiểm.',f:'Dòng điện mới gây hại. Da ướt hay vết thương làm điện trở giảm, điện áp thấp vẫn có thể gây dòng nguy hiểm.'},
  {t:'Lỗi đổi đơn vị khi tính dòng điện',w:'12 V chia 4000 Ω ra 0,003 nhưng ghi là 3 A, hoặc nhân thay vì chia.',f:'I = U/R, kết quả ra ampe, nhân 1000 để thành mA.'},
  {t:'Chủ quan vì "đã làm nhiều lần rồi"',w:'Bỏ bước kiểm tra vì cho rằng quen tay.',f:'Rủi ro không giảm theo thói quen. Luôn kiểm tra dây, thiết bị và ngắt điện trước khi chạm vào mạch.'}],
 MORE:'<p><b>Mốc dòng điện ở đây chỉ để tham khảo.</b> Ngưỡng thực tế còn phụ thuộc đường đi của dòng, thời gian và từng người.</p><p><b>Ba lớp bảo vệ.</b> Nhận biết rủi ro, giảm rủi ro (dụng cụ bảo hộ, nối đất, cầu dao) và có kế hoạch ứng phó khi sự cố xảy ra.</p>'};
})();
