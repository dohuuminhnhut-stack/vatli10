/* PHẦN MÃ của Bài 22. Biến dạng của vật rắn. Đặc tính của lò xo: phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm 3 nhiệm vụ.
   Không phải nội dung chữ: chữ nằm ở noi-dung/bai-22.js. Sửa file này cần biết lập trình. */
(function(){
var K=window.K,F=K.F,C=K.C,LIM=12;
function dl(s){return s.m/s.k}
window.LESSON_TN={id:"VL10-22",
 lab:{sliders:[{k:"m",label:"Khối lượng treo m (g)",min:100,max:1000,step:100,val:300,fmt:function(x){return F(x,0)+' g'}},{k:"k",label:"Độ cứng k (N/m)",min:20,max:100,step:10,val:50,fmt:function(x){return F(x,0)+' N/m'}}],svg:function(s){
   var d0=dl(s),over=d0>LIM,d=Math.min(d0,LIM+2),len=60+d*9,o=K.panel(6,6,628,388),x=200,y0=60;
   o+=K.line(x-60,y0,x+60,y0,C.ground,6);
   var n=14,pts='';for(var i=0;i<=n;i++){var yy=y0+len*i/n,xx=x+(i%2?14:-14)*(i>0&&i<n?1:0);pts+=(i?' L ':'M ')+xx+' '+yy}
   o+='<path d="'+pts+'" fill="none" stroke="'+C.obj+'" stroke-width="4" stroke-linejoin="round"/>';
   var bs=26+s.m*.02;o+=K.rect(x-bs/2,y0+len,bs,bs,C.pink,'#4F46E5',5)+K.T(x,y0+len+bs/2+5,F(s.m,0)+' g',{fs:11,fill:'#fff',w:0});
   o+=K.line(x+80,y0+60+LIM*9,x+130,y0+60+LIM*9,C.bad,2,'6 4')+K.T(x+136,y0+64+LIM*9,'giới hạn Δl = 12 cm',{anchor:'start',fs:12,fill:C.bad,w:1});
   o+=K.arrow(x+90,y0+60,x+90,y0+60+d*9,C.ok,4)+K.T(x+104,y0+60+d*9/2,over?'Δl > 12 cm (ngoài mô hình)':'Δl = '+F(d,1)+' cm',{anchor:'start',fs:13,fill:C.ok,w:1});
   o+=K.T(330,60,over?'VƯỢT giới hạn: không về như cũ':'Còn đàn hồi: bỏ vật, lò xo về như cũ',{anchor:'start',fs:13,fill:over?C.bad:C.ok,w:1});
   o+=K.T(330,90,over?'Quá ngưỡng 12 cm: không dùng F = k·Δl':'Lực đàn hồi F = k·Δl = '+F(s.k*d/100,2)+' N',{anchor:'start',fs:14,w:1})+K.T(330,114,'Trọng lượng P = m·g = '+F(s.m/100,2)+' N',{anchor:'start',fs:14,w:1});
   return K.svg(o);},out:function(s){var d=dl(s),o=d>LIM;return K.out([['Độ giãn Δl = m·g/k',o?'vượt ngưỡng mô hình (> 12 cm)':F(d,2)+' cm'],['Lực đàn hồi k·Δl',o?'không áp dụng được':F(s.k*d/100,2)+' N'],['Trọng lượng m·g',F(s.m/100,2)+' N'],['Trạng thái',d>LIM?'vượt giới hạn':'còn đàn hồi']])}},
 retest:function(){return K.rt(function(){
   var p=K.pick([[100,50],[200,40],[300,100],[500,50]]),mg=p[0],k=p[1],d=mg/k;
   return {t:'Lò xo độ cứng '+k+' N/m treo vật '+mg+' g (g = 10 m/s²). Độ giãn của lò xo là bao nhiêu?',
    good:F(d,0)+' cm',bad:[F(d/100,2)+' cm',F(d*10,0)+' cm',F(d+10,0)+' cm'],tr:[-1,-1,-1],
    h:'Δl = m·g/k. Đổi gam sang kg và kết quả sang cm.',e:'Δl = '+(mg/1000)+'·10/'+k+' = '+F(mg/1000*10/k,3)+' m = '+F(d,0)+' cm.'}})},
 MS_OK:[function(s){return s.m===500&&s.k===100},
  function(s){return K.eq(dl(s),4)},
  function(s){return dl(s)>LIM}]};
})();
