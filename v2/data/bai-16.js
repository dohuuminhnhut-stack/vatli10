(function(){
var K=window.K,F=K.F,C=K.C;
function r(s){var Pi=s.P*s.H/100;return {Pi:Pi,Ph:s.P-Pi,A:s.P*s.t,Ai:Pi*s.t,Ah:(s.P-Pi)*s.t}}
window.LESSON={id:'VL10-16',total:10,MINTH:9,chapter:'Chương 4 · Năng lượng, công, công suất',
 title:'Bài 16. Công suất. Hiệu suất',
 intro:'Công suất cho biết công thực hiện nhanh hay chậm. Hiệu suất cho biết bao nhiêu phần trăm năng lượng thật sự làm việc có ích. Công suất ở đây là công suất trung bình P = A/t; hiệu suất so hai công suất trong cùng khoảng thời gian.',
 END:'Công suất nói máy làm việc nhanh cỡ nào, hiệu suất nói máy làm việc có ích cỡ nào. Hai điều ấy khác nhau.',
 Q:[
  {t:'Một cần cẩu có công suất 500 W. Điều đó nghĩa là:',
   o:['mỗi giây cần cẩu thực hiện công 500 J','cần cẩu thực hiện công tổng cộng 500 J','cần cẩu tác dụng lực 500 N','cần cẩu hoạt động trong 500 giây'],c:0,tr:[-1,0,-1,-1],
   h:'P = A/t. W = J/s.',
   e:'1 W = 1 J/s. Công suất 500 W là mỗi giây thực hiện 500 J. Công (J) và công suất (W) là hai đại lượng khác nhau.'},
  {t:'Máy nâng một vật 200 kg lên cao 10 m trong 20 s (g = 10 m/s²). Công suất có ích của máy là:',
   o:['1000 W','100 W','400 W','20000 W'],c:0,tr:[-1,-1,-1,0],
   h:'Công có ích = trọng lượng × độ cao. Rồi chia cho thời gian.',
   e:'A = m·g·h = 200·10·10 = 20 000 J; P = A/t = 20 000/20 = 1000 W. Dừng ở 20 000 là mới tính công, chưa chia thời gian.'},
  {t:'Động cơ có công suất toàn phần 2000 W và công suất có ích 1500 W. Hiệu suất của động cơ là:',
   o:['75%','133%','25%','3500%'],c:0,tr:[-1,2,1,-1],
   h:'H = P_ích / P_tp.',
   e:'H = 1500/2000 = 0,75 = 75%. Lấy tỉ số ngược lại cho 133% (hiệu suất không thể lớn hơn 100%).',
   r:{t:'Vì sao?',o:['Vì hiệu suất là tỉ số công suất có ích trên công suất toàn phần','Vì hiệu suất là công suất toàn phần trên có ích','Vì hiệu suất bằng hiệu hai công suất','Vì hiệu suất không có đơn vị nên không tính'],c:0}},
  {t:'Hiệu suất của một máy thực tế:',
   o:['luôn nhỏ hơn 100%','có thể lớn hơn 100%','luôn bằng 100%','càng lớn nếu máy chạy nhanh hơn'],c:0,tr:[-1,1,1,-1],
   h:'Có hao phí năng lượng không?',
   e:'Luôn có hao phí (nhiệt, ma sát), nên công có ích nhỏ hơn công toàn phần. Hiệu suất nhỏ hơn 100%.'}],
 retest:function(){return K.rt(function(){
   var p=K.pick([[500,.8],[1000,.6],[2000,.75],[1200,.75]]),Pt=p[0],h=p[1],Pi=Pt*h;
   return {t:'Động cơ có công suất toàn phần '+Pt+' W, công suất có ích '+F(Pi,0)+' W. Hiệu suất của động cơ là bao nhiêu?',
    good:F(h*100,0)+' %',bad:[F(Pt/Pi*100,0)+' %',F((Pt-Pi)/Pt*100,0)+' %',F(Pi/(Pt-Pi)*100,0)+' %'],tr:[2,1,-1],
    h:'H = P_ích / P_tp × 100%.',e:'H = '+F(Pi,0)+'/'+Pt+' = '+F(h*100,0)+'%.'}})},
 lab:{sliders:[
   {k:'P',label:'Công suất toàn phần P_tp (W)',min:100,max:1000,step:100,val:300,fmt:function(x){return F(x,0)+' W'}},
   {k:'H',label:'Hiệu suất H (%)',min:10,max:100,step:10,val:50,fmt:function(x){return F(x,0)+' %'}},
   {k:'t',label:'Thời gian làm việc t (s)',min:1,max:10,step:1,val:2,fmt:function(x){return F(x,0)+' s'}}],
  svg:function(s){
   var q=r(s),o=K.panel(6,6,628,388),w=540,sc=w/1000;
   o+=K.T(34,40,'Công suất (W)',{anchor:'start',fs:14,w:1});
   o+=K.rect(40,52,s.P*sc,34,C.obj2,null,6)+K.T(46,76,'P_tp = '+F(s.P,0)+' W',{anchor:'start',fs:13,w:1});
   o+=K.rect(40,98,q.Pi*sc,34,C.ok,null,6)+K.T(46,122,'P_ích = '+F(q.Pi,0)+' W',{anchor:'start',fs:13,w:1})+K.rect(40+q.Pi*sc,98,q.Ph*sc,34,C.bad,null,6)+(q.Ph>0?K.T(46+q.Pi*sc,122,'P_hp = '+F(q.Ph,0)+' W',{anchor:'start',fs:13,w:1}):'');
   o+=K.T(34,184,'Công trong '+F(s.t,0)+' s (J)',{anchor:'start',fs:14,w:1});
   var sc2=w/10000;
   o+=K.rect(40,196,q.A*sc2,34,C.obj2,null,6)+K.T(46,220,'A_tp = '+F(q.A,0)+' J',{anchor:'start',fs:13,w:1});
   o+=K.rect(40,242,q.Ai*sc2,34,C.ok,null,6)+K.T(46,266,'A_ích = '+F(q.Ai,0)+' J',{anchor:'start',fs:13,w:1})+K.rect(40+q.Ai*sc2,242,q.Ah*sc2,34,C.bad,null,6)+(q.Ah>0?K.T(46+q.Ai*sc2,266,'hao phí '+F(q.Ah,0)+' J',{anchor:'start',fs:13,w:1}):'');
   o+=K.T(34,330,'Xanh lá: có ích. Đỏ: hao phí (thành nhiệt, ma sát...).',{anchor:'start',fs:12,fill:C.mute});
   return K.svg(o);},
  out:function(s){var q=r(s);return K.out([['P_ích = H·P_tp',F(q.Pi,0)+' W'],['P_hao phí',F(q.Ph,0)+' W'],['A_ích = P_ích·t',F(q.Ai,0)+' J'],['A_toàn phần = P_tp·t',F(q.A,0)+' J']])}},
 MS:[
  {t:'Động cơ P_tp = 500 W có hiệu suất 80%. Đặt đúng và đọc công suất có ích.',h:'P_ích = H·P_tp.',
   ok:function(s){return s.P===500&&s.H===80},d:'P_ích = 0,8·500 = 400 W.',k:'Hiệu suất H = P_ích/P_tp.'},
  {t:'Với P_tp = 500 W, đặt hiệu suất để công suất hao phí đúng 200 W.',h:'P_hp = P_tp − P_ích = 200 nên P_ích = 300.',
   ok:function(s){return s.P===500&&K.eq(r(s).Ph,200)},d:'P_ích = 300 W, H = 300/500 = 60%.',k:'Công suất hao phí = P_tp − P_ích.'},
  {t:'Động cơ 1000 W làm việc 5 s và sinh công có ích đúng 3000 J. Tìm hiệu suất.',h:'A_ích = P_ích·t = 3000 nên P_ích = 600 W.',
   ok:function(s){return s.P===1000&&s.t===5&&K.eq(r(s).Ai,3000)},d:'P_ích = 600 W, H = 60%.',k:'Công có ích = công suất có ích × thời gian.'}],
 TF:[
  {t:'Về công suất:',s:[
   {t:'Công suất bằng công chia cho thời gian thực hiện công.',v:true,e:'Đúng.'},
   {t:'1 W = 1 J/s.',v:true,e:'Đúng.'},
   {t:'Hai máy làm việc trong hai khoảng thời gian có thể khác nhau. Máy có công suất lớn hơn luôn thực hiện công lớn hơn.',v:false,e:'Sai: A = P·t còn phụ thuộc thời gian. Chỉ khi hai máy làm việc trong cùng một thời gian thì máy có công suất lớn hơn mới làm công lớn hơn.'},
   {t:'Hiệu suất của máy có thể lớn hơn 100%.',v:false,e:'Sai: luôn có hao phí.'}]},
  {t:'Về hiệu suất:',s:[
   {t:'H = P_ích/P_tp.',v:true,e:'Đúng.'},
   {t:'Máy có hiệu suất 80% thì hao phí 20% công suất toàn phần.',v:true,e:'Đúng.'},
   {t:'Giảm ma sát trong máy giúp tăng hiệu suất.',v:true,e:'Đúng: giảm hao phí.'},
   {t:'1 kW·h bằng 1000 J.',v:false,e:'Sai: 1 kW·h = 3,6·10⁶ J.'}]}],
 TRAPS:[
  {t:'Nhầm công với công suất',w:'Ghi công suất bằng J hoặc công bằng W.',f:'Công đơn vị J, công suất đơn vị W = J/s.'},
  {t:'Lấy hao phí làm hiệu suất',w:'Công suất toàn phần 2000 W, có ích 1500 W nên ghi hiệu suất 25%.',f:'Hiệu suất là phần có ích: H = 1500/2000 = 75%.'},
  {t:'Chia ngược tỉ số hiệu suất',w:'Lấy P_tp / P_ích ra 133%.',f:'Hiệu suất luôn ≤ 100%, nên tử số là công suất có ích.'},
  {t:'Quên đổi đơn vị',w:'Dùng kW hay phút chung với W và s.',f:'Đổi về W và s trước khi tính.'}],
 MORE:'<p><b>Kilôwatt-giờ.</b> 1 kW·h là công do công suất 1 kW thực hiện trong 1 giờ, bằng 3,6 triệu jun, là đơn vị tính tiền điện.</p><p><b>Nâng hiệu suất.</b> Bôi trơn, thiết kế khí động học, dùng vật liệu nhẹ đều làm giảm hao phí.</p>'};
})();
