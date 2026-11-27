const D='C:/Users/llorr/.aside/u/0/sessions/2026-11-28_x7fYy5RlsJNSGn7x/artifacts/china-v2/';const rd=async(f,d)=>{try{return JSON.parse(await fs.readFile(D+f,'utf8'))}catch(e){return d}};
const items=await rd('items.json',[]);const st=await rd('state.json',{done:[],queue:null});
const seed=['AI短剧','AI电影','AI动画','AI漫剧','家庭伦理剧','银发短剧','微短剧 亲情','感人故事','反转剧情','逆袭短剧','复仇 短剧','重逢 短剧','AI历史还原','历史还原','文明 谜团','财经故事','人工智能投资','AI创业','ETF 投资','投资大师','AI自动化 赚钱','萌宠剧情','猫咪 动画','儿童 英语 故事','3D动画 奇幻','爱情 奇幻 动画','老人 亲情 短剧','婆媳 家庭剧','AI 古装 短剧','AI 悬疑','考古 未解之谜','股票 入门 故事','巴菲特','AI 副业','电子书 AI','宠物 治愈 故事'];
if(!st.queue){st.queue=[];for(const k of seed)for(const o of ['click','pubdate'])for(const p of [1,2,3])st.queue.push({k,o,p})}
const have=new Set(items.map(i=>i.bvid));const t0=Date.now();let added=0;
while(st.queue.length&&Date.now()-t0<85000){const q=st.queue[0];
 try{const r=await fetch('https://api.bilibili.com/x/web-interface/search/type?search_type=video&order='+q.o+'&page='+q.p+'&keyword='+encodeURIComponent(q.k),{headers:{'user-agent':'Mozilla/5.0',referer:'https://www.bilibili.com/'}});const x=await r.text();if(x[0]!='{'){st.err='html/412 '+new Date().toISOString();break}const j=JSON.parse(x);if(j.code!==0){st.err='code '+j.code;break}
 for(const v of j.data?.result||[]){if(have.has(v.bvid))continue;have.add(v.bvid);added++;items.push({bvid:v.bvid,title:v.title.replace(/<[^>]+>/g,''),kw:q.k,platform:'bilibili',author:v.author,play:+v.play,like:+v.like,danmaku:+v.danmaku,review:+v.review,fav:+v.favorites,dur:v.duration,pub:new Date(v.pubdate*1000).toISOString().slice(0,10),pic:'https:'+String(v.pic).replace(/^https?:/,''),url:'https://www.bilibili.com/video/'+v.bvid,seen:new Date().toISOString().slice(0,10),tags:v.tag||''})}
 st.queue.shift();st.done.push(q.k+'/'+q.o+'/'+q.p)}catch(e){st.err=String(e);break}
 await sleep(900)}
await fs.writeFile(D+'items.json',JSON.stringify(items));await fs.writeFile(D+'state.json',JSON.stringify(st));
const yt=await rd('yt.json',{});
await fs.writeFile(D+'data.js','window.ITEMS='+JSON.stringify(items.map(i=>({...i,yt:yt[i.bvid]||null})))+';window.PROGRESS='+JSON.stringify({total:items.length,queueLeft:st.queue.length,err:st.err||null,updated:new Date().toISOString()})+';');
console.log('items',items.length,'added',added,'queueLeft',st.queue.length,st.err||'');
