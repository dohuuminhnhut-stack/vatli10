(function(){
var K=window.K,F=K.F,C=K.C;
window.LESSON={id:'VL10-03',total:10,MINTH:9,chapter:'Chương 1 · Mở đầu',
 title:'Bài 3. Đơn vị và sai số trong Vật lí',
 intro:'Mọi phép đo đều có sai số. Em sẽ thấy sai số tuyệt đối khác sai số tương đối ra sao và sai số lan sang phép tính như thế nào.',
 END:'Độ chính xác của một phép đo nằm ở sai số tương đối, không phải ở con số sai số trông to hay nhỏ.',
 Q:[
  {t:'Đơn vị nào sau đây KHÔNG phải là đơn vị cơ bản của hệ SI?',
   o:['kilôgam (kg)','mét (m)','niutơn (N)','giây (s)'],c:2,tr:[-1,-1,-1,-1],
   h:'Đơn vị cơ bản của cơ học gồm độ dài, khối lượng, thời gian. Niutơn được suy ra từ chúng.',
   e:'Niutơn là đơn vị dẫn xuất: 1 N = 1 kg·m/s². Các đơn vị cơ bản là m, kg, s (và A, K, mol, cd).'},
  {t:'Đo chiều dài bàn được 80,2 cm với sai số 0,4 cm. Đo chiều dài bút được 10,0 cm với sai số 0,2 cm. Phép đo nào chính xác hơn?',
   o:['Phép đo bút vì sai số tuyệt đối nhỏ hơn','Phép đo bàn vì sai số tương đối nhỏ hơn','Hai phép đo chính xác như nhau','Không thể so sánh'],c:1,tr:[1,-1,-1,-1],
   h:'Tính sai số tương đối δ = Δ/giá trị cho cả hai phép đo.',
   e:'Bàn: 0,4/80,2 ≈ 0,5%. Bút: 0,2/10,0 = 2%. Sai số tương đối của bàn nhỏ hơn nên phép đo bàn chính xác hơn.'},
  {t:'Diện tích S = a·b, trong đó a đo với sai số tương đối 1% và b với sai số tương đối 2%. Sai số tương đối của S là:',
   o:['3%','2%','1%','0,02%'],c:0,tr:[-1,3,-1,2],
   h:'Với tích hoặc thương, các sai số tương đối cộng lại.',
   e:'δS = δa + δb = 1% + 2% = 3%. Nhân hai sai số (0,02%) hay chỉ lấy sai số lớn hơn (2%) đều sai.',
   r:{t:'Vì sao?',o:['Vì với tích, sai số tương đối của kết quả bằng tổng các sai số tương đối','Vì phép nhân luôn làm sai số nhỏ đi','Vì sai số lấy theo đại lượng lớn hơn','Vì sai số chỉ phụ thuộc dụng cụ'],c:0}},
  {t:'Kết quả đo g = 9,78 ± 0,06 m/s². Cách hiểu đúng là:',
   o:['g nằm trong khoảng từ 9,72 đến 9,84 m/s²','g chính xác bằng 9,78 m/s²','g nằm trong khoảng từ 9,78 đến 9,84 m/s²','g chắc chắn bằng 9,84 m/s²'],c:0,tr:[-1,3,-1,3],
   h:'Dấu ± nghĩa là cộng và trừ sai số quanh giá trị trung bình.',
   e:'9,78 − 0,06 = 9,72 và 9,78 + 0,06 = 9,84. Giá trị trung bình chỉ là ước lượng tốt nhất chứ không phải giá trị thật tuyệt đối.',
   r:{t:'Vì sao?',o:['Vì sai số được cộng và trừ quanh giá trị trung bình','Vì giá trị đo luôn là giá trị thật','Vì sai số luôn dương','Vì chỉ cần lấy số lớn hơn'],c:0}}],
 retest:function(){return K.rt(function(){
   var p=K.pick([[50,0.5],[20,0.4],[80,0.4],[40,1],[25,0.5]]),a=p[0],d=p[1],del=d/a*100;
   return {t:'Đo một chiều dài được '+F(a,0)+' cm với sai số tuyệt đối '+F(d,1)+' cm. Sai số tương đối của phép đo là bao nhiêu?',
    good:F(del,1)+' %',bad:[F(d,1)+' %',F(a/d,1)+' %',F(del/100,3)+' %'],tr:[-1,-1,-1],
    h:'δ = (sai số tuyệt đối / giá trị đo) × 100%.',e:'δ = '+F(d,1)+'/'+F(a,0)+' × 100% = '+F(del,1)+'%.'}})},
 lab:{sliders:[
   {k:'a',label:'Chiều dài a (cm)',min:10,max:50,step:1,val:30,fmt:function(x){return F(x,0)+' cm'}},
   {k:'da',label:'Sai số Δa (cm)',min:.1,max:2,step:.1,val:.5,fmt:function(x){return '± '+F(x,1)+' cm'}},
   {k:'b',label:'Chiều rộng b (cm)',min:10,max:50,step:1,val:20,fmt:function(x){return F(x,0)+' cm'}},
   {k:'db',label:'Sai số Δb (cm)',min:.1,max:2,step:.1,val:.5,fmt:function(x){return '± '+F(x,1)+' cm'}}],
  svg:function(s){
   var k=6,x0=30,y0=30,o=K.panel(6,6,628,388);
   o+=K.rect(x0,y0,(s.a+s.da)*k,(s.b+s.db)*k,'none',C.acc,0).replace('fill="none"','fill="none" stroke-dasharray="6 4"');
   o+=K.rect(x0,y0,(s.a-s.da)*k,(s.b-s.db)*k,'none',C.acc,0).replace('fill="none"','fill="none" stroke-dasharray="6 4"');
   o+=K.rect(x0,y0,s.a*k,s.b*k,'rgba(94,200,255,.22)',C.v,0);
   o+=K.T(x0+s.a*k/2,y0+s.b*k/2,'S = a·b',{fs:15,w:1})+K.T(x0+s.a*k/2,y0-8,'a = '+F(s.a,0)+' ± '+F(s.da,1)+' cm',{fill:C.v,w:1})+K.T(x0-6,y0+s.b*k/2,'b',{anchor:'end',fill:C.v,w:1});
   var da=s.da/s.a*100,db=s.db/s.b*100;
   o+=K.T(400,60,'Sai số tương đối',{anchor:'start',fs:14,w:1})+K.T(400,86,'δa = '+F(da,1)+' %',{anchor:'start',fill:C.v})+K.T(400,108,'δb = '+F(db,1)+' %',{anchor:'start',fill:C.v})+K.T(400,134,'δS = δa + δb = '+F(da+db,1)+' %',{anchor:'start',fill:C.acc,w:1});
   o+=K.T(400,180,'S = '+F(s.a*s.b,0)+' ± '+F(s.a*s.b*(da+db)/100,0)+' cm²',{anchor:'start',fs:15,w:1});
   o+=K.T(400,240,'Đường nét đứt vàng: giới hạn',{anchor:'start',fs:12,fill:C.mute})+K.T(400,258,'nhỏ nhất và lớn nhất của hình.',{anchor:'start',fs:12,fill:C.mute});
   return K.svg(o);},
  out:function(s){var da=s.da/s.a*100,db=s.db/s.b*100;return K.out([['δa = Δa/a',F(da,1)+' %'],['δb = Δb/b',F(db,1)+' %'],['δS = δa + δb',F(da+db,1)+' %'],['S',F(s.a*s.b,0)+' ± '+F(s.a*s.b*(da+db)/100,0)+' cm²']])}},
 MS:[
  {t:'Đặt a và Δa sao cho sai số tương đối của a đúng bằng 2%.',h:'δa = Δa/a. 2% nghĩa là Δa bằng 0,02 lần a. Thử a = 50.',
   ok:function(s){return K.eq(s.da/s.a*100,2)},d:'Ví dụ a = 50 cm, Δa = 1 cm: δa = 1/50 = 2%.',k:'Sai số tương đối δ = Δ/giá trị, thường tính theo %.'},
  {t:'Làm cho sai số tương đối của diện tích S đúng bằng 3%.',h:'δS = δa + δb. Ví dụ 2% + 1%.',
   ok:function(s){return K.eq(s.da/s.a*100+s.db/s.b*100,3)},d:'Với tích, δS = δa + δb. Ví dụ a = 10, Δa = 0,2 (2%) và b = 20, Δb = 0,2 (1%) cho δS = 3%.',k:'Tích hoặc thương: cộng các sai số tương đối.'},
  {t:'Tìm cặp sao cho Δa lớn hơn Δb nhưng sai số tương đối của a lại nhỏ hơn của b.',h:'Chọn a lớn để chia ra tỉ lệ nhỏ, b nhỏ để tỉ lệ lớn.',
   ok:function(s){return s.da>s.db+1e-9&&s.da/s.a<s.db/s.b-1e-9},d:'Ví dụ a = 40, Δa = 1 (2,5%) và b = 10, Δb = 0,5 (5%): sai số tuyệt đối của a lớn hơn nhưng nó vẫn chính xác hơn.',k:'So độ chính xác bằng sai số tương đối, không bằng sai số tuyệt đối.'}],
 TF:[
  {t:'Về đơn vị trong hệ SI:',s:[
   {t:'Hệ SI có 7 đơn vị cơ bản.',v:true,e:'Đúng: m, kg, s, A, K, mol, cd.'},
   {t:'Niutơn (N) là đơn vị cơ bản của hệ SI.',v:false,e:'Sai: N là đơn vị dẫn xuất, 1 N = 1 kg·m/s².'},
   {t:'Đơn vị vận tốc trong SI là m/s.',v:true,e:'Đúng.'},
   {t:'Có thể cộng 5 m với 3 s vì đều là số.',v:false,e:'Sai: hai đại lượng khác thứ nguyên không cộng được.'}]},
  {t:'Về sai số của phép đo:',s:[
   {t:'Sai số hệ thống làm kết quả lệch có hướng, ví dụ do dụng cụ chưa chỉnh về số 0.',v:true,e:'Đúng.'},
   {t:'Đo nhiều lần rồi lấy trung bình giúp giảm ảnh hưởng của sai số ngẫu nhiên.',v:true,e:'Đúng.'},
   {t:'Sai số tương đối của một tích bằng tích các sai số tương đối.',v:false,e:'Sai: bằng tổng các sai số tương đối.'},
   {t:'Hai phép đo có cùng sai số tuyệt đối thì chính xác như nhau.',v:false,e:'Sai: còn phụ thuộc giá trị đo. Phải so sai số tương đối.'}]}],
 TRAPS:[
  {t:'Nhầm đơn vị cơ bản và đơn vị dẫn xuất',w:'Thấy N, J, W quen thuộc nên cho đó là đơn vị cơ bản.',f:'Đơn vị cơ bản của cơ học chỉ có m, kg, s. N, J, W đều suy ra từ chúng.'},
  {t:'So độ chính xác bằng sai số tuyệt đối',w:'"Sai số 0,2 cm nhỏ hơn 0,4 cm nên chính xác hơn".',f:'Chia cho giá trị đo để có sai số tương đối rồi mới so.'},
  {t:'Nhân thay vì cộng sai số tương đối',w:'Gặp tích a·b thì nhân hai sai số tương đối với nhau.',f:'Với tích hoặc thương: δ = δa + δb.'},
  {t:'Coi giá trị trung bình là giá trị thật',w:'Đọc 9,78 ± 0,06 thành "g đúng bằng 9,78".',f:'Giá trị thật nằm trong khoảng 9,72 đến 9,84, không biết chính xác ở đâu.'}],
 MORE:'<p><b>Sai số dụng cụ.</b> Thước chia đến 1 mm thường lấy sai số dụng cụ là nửa độ chia nhỏ nhất (0,5 mm) hoặc một độ chia, tùy quy ước.</p><p><b>Chữ số có nghĩa.</b> Không ghi nhiều chữ số hơn độ chính xác của phép đo cho phép.</p>'};
})();
