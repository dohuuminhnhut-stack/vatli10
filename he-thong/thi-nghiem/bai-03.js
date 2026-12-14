/* PHẦN MÃ của Bài 3. Đơn vị và sai số trong Vật lí: phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm 3 nhiệm vụ.
   Không phải nội dung chữ: chữ nằm ở noi-dung/bai-03.js. Sửa file này cần biết lập trình. */
(function(){
var K=window.K,F=K.F,C=K.C;
window.LESSON_TN={id:"VL10-03",
 lab:{sliders:[{k:"a",label:"Chiều dài a (cm)",min:10,max:50,step:1,val:30,fmt:function(x){return F(x,0)+' cm'}},{k:"da",label:"Sai số Δa (cm)",min:0.1,max:2,step:0.1,val:0.5,fmt:function(x){return '± '+F(x,1)+' cm'}},{k:"b",label:"Chiều rộng b (cm)",min:10,max:50,step:1,val:20,fmt:function(x){return F(x,0)+' cm'}},{k:"db",label:"Sai số Δb (cm)",min:0.1,max:2,step:0.1,val:0.5,fmt:function(x){return '± '+F(x,1)+' cm'}}],svg:function(s){
   var k=6,x0=30,y0=30,o=K.panel(6,6,628,388);
   o+=K.rect(x0,y0,(s.a+s.da)*k,(s.b+s.db)*k,'none',C.acc,0).replace('fill="none"','fill="none" stroke-dasharray="6 4"');
   o+=K.rect(x0,y0,(s.a-s.da)*k,(s.b-s.db)*k,'none',C.acc,0).replace('fill="none"','fill="none" stroke-dasharray="6 4"');
   o+=K.rect(x0,y0,s.a*k,s.b*k,'rgba(94,200,255,.22)',C.v,0);
   o+=K.T(x0+s.a*k/2,y0+s.b*k/2,'S = a·b',{fs:15,w:1})+K.T(x0+s.a*k/2,y0-8,'a = '+F(s.a,0)+' ± '+F(s.da,1)+' cm',{fill:C.v,w:1})+K.T(x0-6,y0+s.b*k/2,'b',{anchor:'end',fill:C.v,w:1});
   var da=s.da/s.a*100,db=s.db/s.b*100;
   o+=K.T(400,60,'Sai số tương đối',{anchor:'start',fs:14,w:1})+K.T(400,86,'δa = '+F(da,1)+' %',{anchor:'start',fill:C.v})+K.T(400,108,'δb = '+F(db,1)+' %',{anchor:'start',fill:C.v})+K.T(400,134,'δS = δa + δb = '+F(da+db,1)+' %',{anchor:'start',fill:C.acc,w:1});
   o+=K.T(400,180,'S = '+F(s.a*s.b,0)+' ± '+F(s.a*s.b*(da+db)/100,0)+' cm²',{anchor:'start',fs:15,w:1});
   o+=K.T(400,240,'Đường nét đứt vàng: giới hạn',{anchor:'start',fs:12,fill:C.mute})+K.T(400,258,'nhỏ nhất và lớn nhất của hình.',{anchor:'start',fs:12,fill:C.mute});
   return K.svg(o);},out:function(s){var da=s.da/s.a*100,db=s.db/s.b*100;return K.out([['δa = Δa/a',F(da,1)+' %'],['δb = Δb/b',F(db,1)+' %'],['δS = δa + δb',F(da+db,1)+' %'],['S',F(s.a*s.b,0)+' ± '+F(s.a*s.b*(da+db)/100,0)+' cm²']])}},
 retest:function(){return K.rt(function(){
   var p=K.pick([[50,0.5],[20,0.4],[80,0.4],[40,1],[25,0.5]]),a=p[0],d=p[1],del=d/a*100;
   return {t:'Đo một chiều dài được '+F(a,0)+' cm với sai số tuyệt đối '+F(d,1)+' cm. Sai số tương đối của phép đo là bao nhiêu?',
    good:F(del,1)+' %',bad:[F(d,1)+' %',F(a/d,1)+' %',F(del/100,3)+' %'],tr:[-1,-1,-1],
    h:'δ = (sai số tuyệt đối / giá trị đo) × 100%.',e:'δ = '+F(d,1)+'/'+F(a,0)+' × 100% = '+F(del,1)+'%.'}})},
 MS_OK:[function(s){return K.eq(s.da/s.a*100,2)},
  function(s){return K.eq(s.da/s.a*100+s.db/s.b*100,3)},
  function(s){return s.da>s.db+1e-9&&s.da/s.a<s.db/s.b-1e-9}]};
})();
