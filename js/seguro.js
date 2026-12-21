/* Copia reducida: se edita en centromando/nucleo/seguro.js */
(function(){const M={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},esc=s=>String(s??"").replace(/[&<>"']/g,c=>M[c]);function Crudo(h){this.h=String(h)}Crudo.prototype.toString=function(){
return this.h};const val=v=>v instanceof Crudo?v.h:Array.isArray(v)?v.map(val).join(""):esc(v);function html(partes){let o=partes[0];for(let i=1;i<partes.length;i++)o+=val(arguments[i])+partes[i];return new Crudo(
o)}html.crudo=h=>new Crudo(h??"");const url=u=>{const t=String(u??"").trim();return/^(https?:|mailto:|tel:|data:image\/(png|jpe?g|webp|gif);|[./#?]|[\w-]+(\/|\.html))/i.test(t)&&!/^\/\//.test(t)?t:"#"},
P="•",correo=c=>{const m=/^([^@\s]+)@([^@\s]+)$/.exec(String(c||"").trim());return m?m[1][0]+P.repeat(3)+"@"+m[2]:""},tel=t=>{const d=String(t||"").replace(/\D/g,"");if(d.length<6)return d?P.repeat(
d.length):"";const cl=/^569\d{8}$/.test(d)||/^9\d{8}$/.test(d),fin=d.slice(-2);return cl?"+56 9 "+P.repeat(4)+fin:(String(t).trim()[0]==="+"?"+":"")+P.repeat(Math.max(4,d.length-2))+fin},rut=r=>{if(!/^\s*[\d.]*?(\d{1,3})\.?(\d{3})?\s*-\s*([\dkK])\s*$/.
exec(String(r||"")))return"";const c=String(r).replace(/[^\dkK]/g,"");return"••.•••."+c.slice(-4,-1)+"-"+c.slice(-1).toUpperCase()},texto=s=>String(s??"").replace(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g,
correo).replace(/\b\d{1,2}\.?\d{3}\.?\d{3}-[\dkK]\b/g,rut).replace(/(\+?56\s?)?9[\s-]?\d{4}[\s-]?\d{4}\b/g,tel);window.CFX_ESC=esc,window.CFX_HTML=html,window.CFX_URL=url,window.CFX_TAPAR={correo,tel,
rut,texto};const telCL=v=>{let n=String(v||"").replace(/\D/g,"");return n.length===8&&(n="9"+n),n.length===9&&(n="56"+n),/^569\d{8}$/.test(n)?n:null},dvRut=cuerpo=>{let s=0,m=2;for(let i=String(cuerpo).
length-1;i>=0;i--)s+=+String(cuerpo)[i]*m,m=m===7?2:m+1;const r=11-s%11;return r===11?"0":r===10?"K":String(r)},rutCL=v=>{const t=String(v||"").toUpperCase().replace(/[^0-9K]/g,"");if(t.length<2)return null;
const c=t.slice(0,-1),d=t.slice(-1);return!/^\d{6,8}$/.test(c)||dvRut(c)!==d?null:c.replace(/\B(?=(\d{3})+(?!\d))/g,".")+"-"+d};window.CFX_CL={tel:telCL,rut:rutCL,dv:dvRut,telVer:n=>n?"+56 9 "+n.slice(
3,7)+" "+n.slice(7):""}})();
