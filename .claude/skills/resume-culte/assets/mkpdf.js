const {chromium}=require('playwright');
(async()=>{
const b=await chromium.launch();
const p=await b.newPage();
await p.goto('file://'+process.argv[2],{waitUntil:'networkidle'});
await p.evaluate(()=>document.fonts.ready);
console.log(await p.evaluate(()=>[document.fonts.check('600 20px "Cormorant Garamond"'),document.fonts.check('16px Inter')]));
await p.addStyleTag({content:'@page{size:A4;margin:0}.wm img{height:900px}.hero,.conclusion{-webkit-print-color-adjust:exact;print-color-adjust:exact}section.point{padding-block:24px}.head,.key,.ask,.say,ul.give{break-inside:avoid}.head{break-after:avoid}.hero{margin:0 10mm;border-radius:10px;padding-top:36px;padding-bottom:44px}.conclusion{margin:24px 10mm 0;border-radius:10px;break-inside:avoid;padding-block:48px}main{padding-top:36px;padding-bottom:0}.conclusion{padding-block:34px!important;margin-top:8px!important}.follow{margin-top:22px;padding:20px}footer{padding-block:12px 0}footer{break-inside:avoid}body{-webkit-print-color-adjust:exact;print-color-adjust:exact}'});
await p.emulateMedia({colorScheme:'light'});
await p.pdf({path:process.argv[3],format:'A4',printBackground:true,margin:{top:'12mm',bottom:'12mm',left:'0',right:'0'}});
await b.close();})();
