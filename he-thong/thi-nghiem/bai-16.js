/* PHẦN MÃ của Bài 16. Công suất. Hiệu suất: phòng thí nghiệm, câu kiểm tra lại (đổi số), điều kiện chấm 3 nhiệm vụ.
   Không phải nội dung chữ: chữ nằm ở noi-dung/bai-16.js. Sửa file này cần biết lập trình. */
(function(){
var K=window.K,F=K.F,C=K.C;
function r(s){var Pi=s.P*s.H/100;return {Pi:Pi,Ph:s.P-Pi,A:s.P*s.t,Ai:Pi*s.t,Ah:(s.P-Pi)*s.t}}
window.LESSON_TN={id:"VL10-16",
 lab:{sliders:[{k:"P",label:"Công suất toàn phần P_tp (W)",min:100,max:1000,step:100,val:300,fmt:function(x){return F(x,0)+' W'}},{k:"H",label:"Hiệu suất H (%)",min:10,max:100,step:10,val:50,fmt:function(x){return F(x,0)+' %'}},{k:"t",label:"Thời gian làm việc t (s)",min:1,max:10,step:1,val:2,fmt:function(x){return F(x,0)+' s'}}],svg:function(s){
   var q=r(s),o=K.panel(6,6,628,388),w=540,sc=w/1000;
   o+=K.T(34,40,'Công suất (W)',{anchor:'start',fs:14,w:1});
   o+=K.rect(40,52,s.P*sc,34,C.obj2,null,6)+K.T(46,76,'P_tp = '+F(s.P,0)+' W',{anchor:'start',fs:13,w:1});
   o+=K.rect(40,98,q.Pi*sc,34,C.ok,null,6)+K.T(46,122,'P_ích = '+F(q.Pi,0)+' W',{anchor:'start',fs:13,w:1})+K.rect(40+q.Pi*sc,98,q.Ph*sc,34,C.bad,null,6)+(q.Ph>0?K.T(46+q.Pi*sc,122,'P_hp = '+F(q.Ph,0)+' W',{anchor:'start',fs:13,w:1}):'');
   o+=K.T(34,184,'Công trong '+F(s.t,0)+' s (J)',{anchor:'start',fs:14,w:1});
   var sc2=w/10000;
   o+=K.rect(40,196,q.A*sc2,34,C.obj2,null,6)+K.T(46,220,'A_tp = '+F(q.A,0)+' J',{anchor:'start',fs:13,w:1});
   o+=K.rect(40,242,q.Ai*sc2,34,C.ok,null,6)+K.T(46,266,'A_ích = '+F(q.Ai,0)+' J',{anchor:'start',fs:13,w:1})+K.rect(40+q.Ai*sc2,242,q.Ah*sc2,34,C.bad,null,6)+(q.Ah>0?K.T(46+q.Ai*sc2,266,'hao phí '+F(q.Ah,0)+' J',{anchor:'start',fs:13,w:1}):'');
   o+=K.T(34,330,'Xanh lá: có ích. Đỏ: hao phí (thành nhiệt, ma sát...).',{anchor:'start',fs:12,fill:C.mute});
   return K.svg(o);},out:function(s){var q=r(s);return K.out([['P_ích = H·P_tp',F(q.Pi,0)+' W'],['P_hao phí',F(q.Ph,0)+' W'],['A_ích = P_ích·t',F(q.Ai,0)+' J'],['A_toàn phần = P_tp·t',F(q.A,0)+' J']])}},
 retest:function(){return K.rt(function(){
   var p=K.pick([[500,.8],[1000,.6],[2000,.75],[1200,.75]]),Pt=p[0],h=p[1],Pi=Pt*h;
   return {t:'Động cơ có công suất toàn phần '+Pt+' W, công suất có ích '+F(Pi,0)+' W. Hiệu suất của động cơ là bao nhiêu?',
    good:F(h*100,0)+' %',bad:[F(Pt/Pi*100,0)+' %',F((Pt-Pi)/Pt*100,0)+' %',F(Pi/(Pt-Pi)*100,0)+' %'],tr:[2,1,-1],
    h:'H = P_ích / P_tp × 100%.',e:'H = '+F(Pi,0)+'/'+Pt+' = '+F(h*100,0)+'%.'}})},
 MS_OK:[function(s){return s.P===500&&s.H===80},
  function(s){return s.P===500&&K.eq(r(s).Ph,200)},
  function(s){return s.P===1000&&s.t===5&&K.eq(r(s).Ai,3000)}]};
})();
