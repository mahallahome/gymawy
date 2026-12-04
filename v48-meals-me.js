/* v48-meals-me.js — Middle East dishes. Values per 100 g (cooked/ready), approximate. */
(function(){
  'use strict';
  if(typeof F==='undefined'||typeof S==='undefined'||typeof add!=='function')return;
  var A=[
    // Levant
    ['me_tabbouleh','تبولة',90,2,12,4],
    ['me_fattoush','فتوش (خبز محمص خفيف)',95,2.5,12,4.5],
    ['me_shishtawook','شيش طاووق مشوي',165,26,2,6],
    ['me_kibbeh_bk','كبة مشوية',205,13,17,10],
    ['me_mujaddara','مجدرة (عدس وأرز)',140,6,24,2.5],
    ['me_maqluba','مقلوبة دجاج',160,10,20,4.5],
    ['me_musakhan','مسخن دجاج',200,15,17,9],
    ['me_shakriyeh','شاكرية (لحمة باللبن)',165,11,10,9],
    ['me_labneh_za','لبنة بالزعتر',160,8,5,12],
    ['me_manakish_za','مناقيش زعتر',270,7,40,9],
    ['me_shawarma_ch','شاورما فراخ (لحم فقط)',175,24,2,8],
    ['me_hummus_beirut','حمص بيروتي',166,8,14,10],
    ['me_muhammara','محمرة',250,4,14,21],
    ['me_fasolia_ar','فاصوليا بالزيت (لبنانية)',95,3.5,12,4],
    ['me_warak_enab','ورق عنب بالزيت',170,3,22,8],
    // Gulf / Arabian
    ['me_kabsa','كبسة دجاج',175,12,22,4.5],
    ['me_mandi','مندي لحم',200,15,22,6],
    ['me_machboos','مجبوس روبيان',150,9,22,3],
    ['me_harees','هريس',140,8,18,4],
    ['me_jareesh','جريش',130,5,22,2.5],
    ['me_saleeg','مرقوق/سليق',145,8,19,4],
    ['me_balaleet','بلاليط',260,5,38,10],
    ['me_thareed','ثريد لحم وخضار',130,8,14,5],
    ['me_samak_hamour','سمك هامور مشوي',120,23,0,3],
    ['me_dates_ajwa','تمر عجوة',280,2.5,72,0.4],
    ['me_laban_ayran','عيران/لبن رائب',40,3,4,1.5],
    // Turkey / Iran / Iraq
    ['me_adana','كباب أضنة',245,17,2,19],
    ['me_iskender','اسكندر كباب (خفيف)',185,14,12,9],
    ['me_lahmacun','لحم بعجين تركي',230,10,30,8],
    ['me_menemen','مينمن (بيض بالفلفل والطماطم)',105,7,5,6.5],
    ['me_imam_bayildi','إمام بايلدي (باذنجان)',110,2,9,7.5],
    ['me_dolma','دولمة فلفل بالأرز',135,3,20,4.5],
    ['me_pilav','أرز تركي بالشعيرية',170,3.5,31,3.5],
    ['me_koobideh','كباب كوبيده',250,18,2,19],
    ['me_tahchin','تاه تشين',190,8,24,7],
    ['me_fesenjan','فسنجان',190,11,12,11],
    ['me_dolma_iraq','دولمة عراقية',160,6,19,7],
    ['me_masgouf','سمك مسكوف مشوي',150,21,0,7],
    ['me_tashreeb','تشريب باميا',140,9,15,5],
    ['me_shorbat_adas','شوربة عدس شامية',70,4,11,1.2],
    // Maghreb / misc
    ['me_tagine_ch','طاجن دجاج بالخضار',125,13,7,5],
    ['me_couscous','كسكسي بالخضار',115,4,22,1.5],
    ['me_harira','حريرة',75,4,11,1.5],
    ['me_shakshuka_ar','شكشوكة مغربية',115,7,6,7],
    // sweets / snacks lighter
    ['me_halawa_sesame','حلاوة طحينية',510,12,50,30],
    ['me_umm_ali_lt','أم علي خفيفة',190,5,26,7],
    ['me_pistachio_kn','كنافة بالمكسرات (قطعة صغيرة)',330,5,40,17],
    ['me_labneh_ball','كرات لبنة',180,9,3,15]
  ];
  A.forEach(function(a){ if(!F[a[0]]) add(a[0],a[1],a[2],a[3],a[4],a[5]); });
  function push(m,type,keys){ keys.forEach(function(k){ if(F[k]&&S[m][type].indexOf(k)<0) S[m][type].push(k); }); }
  push('b','P',['me_menemen','me_labneh_za','me_labneh_ball','me_shakshuka_ar','me_laban_ayran']);
  push('b','C',['me_manakish_za','me_fattoush','me_dates_ajwa']);
  push('l','P',['me_shishtawook','me_kibbeh_bk','me_shawarma_ch','me_kabsa','me_mandi','me_machboos','me_maqluba','me_musakhan','me_shakriyeh','me_samak_hamour','me_masgouf','me_adana','me_koobideh','me_fesenjan','me_tagine_ch','me_tashreeb','me_thareed','me_iskender']);
  push('l','C',['me_mujaddara','me_pilav','me_couscous','me_harees','me_jareesh','me_saleeg','me_tahchin','me_warak_enab','me_dolma','me_dolma_iraq','me_imam_bayildi']);
  push('d','P',['me_shishtawook','me_shawarma_ch','me_samak_hamour','me_menemen','me_tagine_ch','me_shorbat_adas','me_harira','me_labneh_za']);
  push('d','C',['me_tabbouleh','me_fattoush','me_hummus_beirut','me_fasolia_ar','me_mujaddara','me_muhammara','me_shorbat_adas']);
  push('s','P',['me_laban_ayran','me_labneh_ball']);
  push('s','C',['me_dates_ajwa','me_umm_ali_lt','me_hummus_beirut']);
})();
