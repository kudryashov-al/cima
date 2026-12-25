'use strict';
(() => {
  const src = document.currentScript?.src;
  if (!src) return;
  const lang = (document.documentElement.lang || 'ru').split('-')[0];
  const i18n = {
    ru: ['Как учиться','Библиотека','Все материалы','На этой странице','Занятие','Теория','Примеры с разбором','Самостоятельные задачи','Самопроверка','Источники','Управление слайдами','Продолжить: выполните задания по теме презентации.','К заданиям','Этика в бюджетировании','Дополнительные материалы','Если хотите углубить тему, откройте дополнительные материалы перед переходом дальше.','Карта F2','Начните с карты, затем перейдите к теории, примеру и самопроверке.','«Теория и практика» открывает отдельную страницу с материалами F2. Два занятия ниже встроены в эту страницу.','Предварительная самопроверка (по желанию)','К занятию о внутригрупповой прибыли в запасах','Задание. Проверьте ограничения каждого варианта, рассчитайте остаток после вложений и обоснуйте выбор.','Скрыть разбор','На русском','In English'],
    en: ['How to study','Library','All materials','On this page','Lesson','Theory','Worked examples','Independent practice','Self-check','Sources','Slide controls','Continue by completing the exercises on this topic.','Go to exercises','Ethics in budgeting','Further reading','For a closer look, see the optional reading before moving on.','F2 syllabus map','Start with the syllabus map, then move to theory, the worked example and the self-check.','“Theory and practice” opens a separate F2 resource page. The two lessons below are embedded on this page.','Optional entry diagnostic','Go to the lesson on intragroup profit in inventory','Task. Check the constraints for each option, calculate the balance after investment and justify your choice.','Hide solution','На русском','In English'],
    zh: ['学习指南','资料库','全部资料','本页目录','课程','理论','例题解析','独立练习','自测','参考资料','幻灯片控制','接下来完成本主题的练习。','前往练习','预算中的职业道德','拓展资料','如需深入学习，请在进入下一节前查看拓展资料。','F2考纲导览','先查看考纲导览，然后学习理论、阅读例题并完成自测。','“理论与实践”会打开独立的F2资料页；下方两课位于本页。','可选的课前自测','前往集团内部存货利润课程','任务：核查各方案是否满足约束，计算扣除投资后的余额，并说明选择理由。','隐藏解析','На русском','In English'],
    vi: ['Cách học','Thư viện','Tất cả tài liệu','Nội dung trang','Bài học','Lý thuyết','Ví dụ có lời giải','Bài tập tự luyện','Tự kiểm tra','Tài liệu tham khảo','Điều khiển trang chiếu','Tiếp theo, hãy làm các bài tập theo chủ đề này.','Đến phần bài tập','Đạo đức trong lập ngân sách','Tài liệu đọc thêm','Nếu muốn tìm hiểu sâu hơn, hãy xem tài liệu đọc thêm trước khi chuyển sang phần tiếp theo.','Đề cương F2','Bắt đầu với đề cương, sau đó học lý thuyết, xem ví dụ có lời giải và tự kiểm tra.','“Lý thuyết và thực hành” mở trang tài liệu F2 riêng. Hai bài học bên dưới được trình bày ngay trên trang này.','Bài kiểm tra đầu vào không bắt buộc','Đến bài học về lợi nhuận nội bộ trong hàng tồn kho','Yêu cầu: kiểm tra các ràng buộc của từng phương án, tính số dư sau đầu tư và giải thích lựa chọn.','Ẩn lời giải','На русском','In English'],
  };
  const t=i18n[lang] || i18n.ru;
  const slug=location.pathname.split('/').pop() || 'index.html';
  const el=(tag,cls,text)=>{
    const node=document.createElement(tag);
    if(cls) node.className=cls;
    if(text) node.textContent=text;
    return node;
  };
  const link=(href,label,cls)=>{
    const a=el('a',cls,label);
    a.href=href;
    return a;
  };
  const stylesheet=(name)=>{
    const href=new URL(name,src).href;
    const target=new URL(href);
    if([...document.querySelectorAll('link[rel="stylesheet"]')].some(x=>{
      const current=new URL(x.href);
      return current.origin===target.origin && current.pathname===target.pathname;
    })) return;
    const node=document.createElement('link');
    node.rel='stylesheet'; node.href=href; document.head.append(node);
  };
  const desktop=matchMedia('(min-width:930px) and (min-height:480px)');
  const assessmentPage=/^(?:trainer|cima-dec23-practice|cima-mock-.+|.+-pismennaya-trenirovka|mcs-loopline-[ab]|scs-northline-b|(?:mcs|ocs|scs)-written-(?:practice|review)(?:-b)?)\.html$/.test(slug);
  const toc=(entries)=>{
    const aside=el('aside','cima-page-toc');
    const outer=el('details');
    const nav=el('nav');
    outer.open=desktop.matches;
    desktop.addEventListener('change',e=>{outer.open=e.matches;});
    outer.append(el('summary',null,t[3]),nav);
    nav.setAttribute('aria-label',t[3]);
    const current=()=>{
      let hash=location.hash;
      try{ hash=decodeURIComponent(hash); }catch{}
      for(const a of nav.querySelectorAll('a')){
        if(hash===a.getAttribute('href')) a.setAttribute('aria-current','location');
        else a.removeAttribute('aria-current');
      }
    };
    entries.forEach(([href,label])=>nav.append(link(href,label)));
    nav.addEventListener('click', event=>{
      const a=event.target.closest('a[href^="#"]');
      if(!a || desktop.matches || event.button!==0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const target=document.getElementById(decodeURIComponent(a.hash.slice(1)));
      outer.open=false;
      if(target) requestAnimationFrame(()=>{
        if(!target.hasAttribute('tabindex')) target.setAttribute('tabindex','-1');
        target.focus({preventScroll:true});
        target.scrollIntoView({block:'start'});
      });
    });
    window.addEventListener('hashchange',current);
    current();
    aside.append(outer);
    return {aside,nav};
  };
  const layout=(content,aside)=>{
    const outer=el('div','cima-page-layout');
    content.before(outer);
    content.classList.add('cima-page-content');
    outer.append(aside,content);
  };

  function header(){
    let changed=false;
    for(const nav of document.querySelectorAll('.head .nav')){
      const old=nav.querySelector(':scope > details.level-nav');
      if(!old) continue;
      changed=true;
      old.classList.replace('level-nav','cima-menugroup');
      old.setAttribute('name','cima-menu');
      old.querySelector('.level-nav-panel')?.classList.replace('level-nav-panel','cima-menupanel');
      const direct=[...nav.querySelectorAll(':scope > a')];
      const route=direct.find(a=>a.getAttribute('href')?.endsWith('/start.html'));
      const trainer=direct.find(a=>a.getAttribute('href')?.endsWith('/trainer.html'));
      if(!route || !trainer) continue;
      route.textContent=t[0];
      trainer.classList.remove('nav-cta');
      const lib=el('details','cima-menugroup');
      lib.setAttribute('name','cima-menu');
      const panel=el('div','cima-menupanel');
      panel.append(link('./materials.html',t[2]));
      direct.filter(a=>a!==route && a!==trainer).forEach(a=>{
        if(a.href===location.origin+location.pathname) a.setAttribute('aria-current','page');
        panel.append(a);
      });
      lib.append(el('summary',null,t[1]),panel);
      nav.append(old,route,lib,trainer);
      for (const d of [old,lib]) d.addEventListener('toggle',()=>{
        if(d.open) for(const peer of [old,lib]) if(peer!==d && peer.open) peer.open=false;
      });
    }
    if(changed) stylesheet('cima-release-menu.css');
  }

  function alignEthicsMenu(){
    // Keep direct theory links in learning content; the global Library opens
    // the same ethics landing page in any language.
    for(const panel of document.querySelectorAll('.head .nav .cima-menupanel')){
      const links=[...panel.querySelectorAll(':scope > a')].filter(a=>
        ['./ethics.html','./ethics-theory.html'].includes(a.getAttribute('href')));
      if(!links.some(a=>a.getAttribute('href')==='./ethics-theory.html')) continue;
      const portal=links.find(a=>a.getAttribute('href')==='./ethics.html') || links[0];
      if(portal!==links[0]) links[0].before(portal);
      portal.setAttribute('href','./ethics.html');
      if(location.pathname.endsWith('/ethics.html')) portal.setAttribute('aria-current','page');
      else portal.removeAttribute('aria-current');
      for(const a of links) if(a!==portal) a.remove();
    }
  }

  function p1Routes(){
    const trail=document.querySelector('nav.crumbs');
    const joined=trail?.querySelector('li > a[href="./start.html"] + a[href="./#topics"]');
    if(joined){
      const previous=joined.parentElement;
      const separate=el('li'); separate.append(joined); previous.after(separate);
      trail.classList.add('cima-branched-crumbs');
    }
    document.querySelectorAll('.module-check .actions a[href="./start.html"]').forEach(a=>{
      a.setAttribute('href','./start.html#route-p1');
    });
    const reading=document.querySelector('.reading'), summary=reading?.querySelector('.module-check');
    if(!summary) return;
    const ethics=document.getElementById('budget-ethics');
    const further=document.getElementById('english-study');
    const menu=document.querySelector('.lesson-nav nav');
    if(ethics && menu){
      ethics.classList.remove('wrap');
      summary.before(ethics);
      menu.append(link('#budget-ethics',t[13]));
    }
    if(further && menu){
      further.querySelector('h2')?.classList.add('cima-extra-title');
      menu.append(link('#english-study',t[14]));
      const note=el('p','cima-more-materials');
      const more=link('#english-study',t[14]+':');
      note.append(more,document.createTextNode(' '+t[15]));
      summary.before(note);
    }
  }

  function f2(){
    const main=document.querySelector('main');
    if(slug==='cima-management.html'){
      const first=main?.querySelector('.level-papers article a[href="./cima-f2.html#worked-unit"]');
      const primary=first?.parentElement.querySelector('a[href="./cima-f2.html"]');
      if(first && primary){
        const actions=el('div','cima-card-actions');
        primary.before(actions);
        actions.append(primary,first);
      }
    }
    if(slug!=='cima-f2.html' || !main) return;
    const map=main.querySelector('.cima-module-detail > section');
    const lesson=main.querySelector('#worked-unit');
    const intro=main.querySelector('#practice');
    const subtitle=main.querySelector(':scope > .mat-promo > p:not(.mat-tag)');
    const sections=lesson?[...lesson.querySelectorAll(':scope > section')]:[];
    if(!map || sections.length<5) return;
    map.id='f2-map';
    const steps=[[map,t[16]],[sections[1],t[5]],[sections[3],t[6]],[sections[4],t[8]]];
    steps.slice(1).forEach(([part],i)=>{part.id=['f2-lesson-theory','f2-lesson-example','f2-lesson-check'][i];});
    const nav=el('nav','wrap cima-f2-route');
    nav.setAttribute('aria-label',t[0]+' F2');
    const list=el('ol');
    steps.forEach(([part,label])=>{
      const item=el('li'); item.append(link('#'+part.id,label)); list.append(item);
    });
    nav.append(el('p',null,t[17]),list);
    main.querySelector(':scope > .inner')?.after(nav);
    if(subtitle) subtitle.textContent=t[18];
    if(intro){
      const heading=intro.querySelector('h2');
      if(heading) {
        heading.textContent=t[19];
        const note=el('p');
        note.append(link('#worked-unit-2',t[20]));
        heading.after(note);
      }
    }
  }

  function e3(){
    if(slug!=='unit-e3.html') return;
    const worked=document.getElementById('worked');
    const first=worked?.querySelector('.mat-work');
    const answer=first?.querySelector('details');
    if(answer){
      if(first.querySelectorAll(':scope > p').length<2){
        answer.before(el('p','cima-worked-prompt',t[21]));
      }
      const jump=el('p','cima-more-materials');
      jump.append(link('#practice',t[7],'mat-btn'));
      worked.querySelector('h2')?.after(jump);
    }
  }

  function solutionLabels(){
    if(!/^(unit-e3|unit-p3|cima-p3)\.html$/.test(slug)) return;
    const labels=new Set(['Показать разбор','Открыть разбор','Show solution','Show the solution','Open solution','Open the solution','查看解析','展开解析','Xem lời giải','Mở lời giải']);
    document.querySelectorAll('main details > summary').forEach(summary=>{
      const closed=summary.textContent.trim();
      if (!labels.has(closed)) return;
      const shown=el('span','cima-solution-visible',closed);
      const hidden=el('span','cima-solution-hidden',t[22]);
      summary.replaceChildren(shown,hidden);
    });
  }

  function chapter(){
    const reader=document.querySelector('main > .reader-body');
    const old=[...(reader?.querySelectorAll(':scope > .reader-toc') || [])].find(x=>x.querySelector('h2:not([id])') || !x.hasAttribute('aria-labelledby') && !x.hasAttribute('aria-label'));
    if(!old) return;
    const entries=[...old.querySelectorAll('a[href^="#"]')].filter(a=>document.getElementById(a.hash.slice(1)))
      .map(a=>[a.getAttribute('href'),a.textContent.trim()]);
    if(entries.length<2) return;
    const {aside}=toc(entries);
    layout(reader,aside);
    old.remove();
  }

  function unit(){
    const content=document.querySelector('main > .mat-content:not([data-presentation])');
    const entries=[['theory',t[5]],['worked',t[6]],['practice',t[7]],['self-check',t[8]],['cima-exam-next',flow.examNext]]
      .filter(([id])=>content?.querySelector('#'+id)).map(([id,label])=>['#'+id,label]);
    if(entries.length>1) layout(content,toc(entries).aside);
  }

  function caseEvidence(){
    const main=document.querySelector('main');
    if(!main?.querySelector(':scope > #ru') || !main.querySelector(':scope > #en')) return;
    const blocks=[...main.children];
    const old=main.querySelector(':scope > nav a[href="#ru"]')?.parentElement;
    const source=main.querySelector(':scope > #en + h2');
    if(source && !source.id) source.id='case-sources';
    const entries=[['#ru',t[23]],['#en',t[24]]];
    if(source) entries.push(['#'+source.id,t[9]]);
    const {aside}=toc(entries);
    const content=el('div');
    main.append(content);
    for(const node of blocks) if(node!==old) content.append(node);
    old?.remove();
    layout(content,aside);
  }

  function deck(){
    const presentation=document.querySelector('main > .mat-content[data-presentation]');
    const top=presentation?.querySelector('.mat-deck-controls');
    const slides=presentation?[...presentation.querySelectorAll(':scope > .mat-slide')]:[];
    if(!top || !slides.length) return;
    top.id='deck-controls';
    const sources=presentation.querySelector(':scope > .mat-box');
    if(sources) sources.id='deck-sources';
    const resource=document.querySelector('.mat-hero .mat-actions a[href^="./unit-"]');
    const end=el('section','cima-deck-end');
    end.id='deck-next-step';
    const line=el('div','mat-actions');
    const entries=[['#deck-controls',t[10]]];
    if(resource){
      end.append(el('p',null,t[11]));
      line.append(link(resource.getAttribute('href').split('#')[0]+'#practice',t[12],'mat-link'));
      entries.push(['#deck-next-step',t[12]]);
    }
    if(sources) entries.push(['#deck-sources',t[9]]);
    end.append(line);
    slides[slides.length-1].after(end);
    // LMS deck has one native toolbar. Keep the original slide controls and end-of-deck study link.
    if(document.body.classList.contains("cima-lms-study"))return;
    const {aside,nav}=toc(entries);
    layout(presentation,aside);
    const originalSelect=top.querySelector('[data-jump]');
    const scrollActive=()=>{
      const active=slides.find(s=>!s.hidden);
      if(active) active.scrollIntoView({block:'start',behavior:'instant'});
    };
    if(originalSelect){
      const label=el('label');
      const text=originalSelect.parentElement.firstChild?.textContent?.trim() || t[10];
      const select=originalSelect.cloneNode(true);
      select.removeAttribute('data-jump');select.removeAttribute('id');
      label.append(document.createTextNode(text+' '),select);
      nav.prepend(label);
      select.addEventListener('change',()=>{
        originalSelect.value=select.value;
        originalSelect.dispatchEvent(new Event('change',{bubbles:true}));
        scrollActive();
      });
      const sync=()=>{select.value=originalSelect.value;select.disabled=originalSelect.disabled;};
      const status=top.querySelector('[data-status]');
      if(status) new MutationObserver(sync).observe(status,{subtree:true,childList:true,characterData:true});
      sync();
    }
    const mirrors=[];
    for(const key of ['prev','next']){
      const orig=top.querySelector('[data-'+key+']');
      if(!orig) continue;
      const button=el('button',orig.className,orig.textContent.trim());
      button.type='button';
      line.prepend(button);
      button.addEventListener('click',()=>{orig.click();scrollActive();});
      const sync=()=>{button.disabled=orig.disabled;};
      new MutationObserver(sync).observe(orig,{attributes:true,attributeFilter:['disabled']});
      sync(); mirrors.push(button);
    }
    if(mirrors.length===2) line.prepend(...mirrors);
  }

  // A subject is studied in three steps. Slides remain an optional revision resource.
  const flowCopy={
    ru:{steps:['1. Обзор','2. Учебная глава','3. Примеры и задачи','Презентация (дополнительно)'], hints:['Ознакомьтесь с программой предмета, затем изучите учебную главу.','После изучения главы перейдите к примерам с разбором.','Изучите пример с решением, выполните задания самостоятельно и проверьте себя.','Используйте презентацию для повторения. Затем выполните тренировочные задания.'], next:['Начать изучение главы','Далее: примеры с разбором','К примерам с разбором','К примерам с разбором'], theory:'Назад к учебной главе', self:'К самопроверке', independent:'Далее: решить самостоятельно', after:'Далее: самопроверка', home:'Главная', levels:['Операционный уровень','Управленческий уровень','Стратегический уровень'], subject:'Предмет: теория и практика', exam:'После изучения трех предметов', route:'Порядок обучения: выберите предмет, изучите главу, разберите примеры, решите задачи и проверьте себя. После трех предметов переходите к ситуационному экзамену.', optional:'Презентации служат для повторения и не заменяют учебные главы.', examNext:'Дополнительная подготовка к ситуационному экзамену'},
    en:{steps:['1. Overview','2. Study chapter','3. Examples and exercises','Slides (optional)'], hints:['Review the subject outline, then study the chapter.','After studying the chapter, move on to worked examples.','Study a worked example, solve exercises independently, and check your understanding.','Use the slides for revision, then complete the practice exercises.'], next:['Start studying the chapter','Next: worked examples','Go to worked examples','Go to worked examples'], theory:'Back to study chapter', self:'Go to self-check', independent:'Next: independent practice', after:'Next: self-check', home:'Home', levels:['Operational level','Management level','Strategic level'], subject:'Subject: theory and practice', exam:'After studying all three subjects', route:'Choose a subject, study the chapter, review worked examples, practise independently and check your understanding. After all three subjects, proceed to the case study exam.', optional:'Slides are optional revision materials, not a substitute for study chapters.', examNext:'Further case study preparation'},
    zh:{steps:['1. 科目概览','2. 学习章节','3. 例题与练习','幻灯片（选学）'], hints:['先浏览科目大纲，再学习章节。','学完章节后，进入例题解析。','先阅读例题解析，再独立完成练习并进行自测。','使用幻灯片复习，然后完成练习。'], next:['开始学习章节','下一步：例题解析','查看例题解析','查看例题解析'], theory:'返回学习章节', self:'前往自测', independent:'下一步：独立练习', after:'下一步：自测', home:'首页', levels:['运营级','管理级','战略级'], subject:'科目：理论与实践', exam:'学完三个科目后进行', route:'选择科目，学习章节，阅读例题解析，独立完成练习并进行自测。学完三个科目后，再准备案例分析考试。', optional:'幻灯片是选学的复习资料，不代替学习章节。', examNext:'案例分析考试拓展练习'},
    vi:{steps:['1. Tổng quan','2. Chương lý thuyết','3. Ví dụ và bài tập','Trang chiếu (tùy chọn)'], hints:['Xem đề cương môn học, sau đó học chương lý thuyết.','Sau khi học xong chương, chuyển sang ví dụ có lời giải.','Đọc ví dụ có lời giải, tự làm bài tập rồi kiểm tra kiến thức.','Dùng trang chiếu để ôn tập, sau đó hoàn thành bài tập thực hành.'], next:['Bắt đầu học chương','Tiếp theo: ví dụ có lời giải','Đến ví dụ có lời giải','Đến ví dụ có lời giải'], theory:'Quay lại chương lý thuyết', self:'Đến phần tự kiểm tra', independent:'Tiếp theo: tự làm bài tập', after:'Tiếp theo: tự kiểm tra', home:'Trang chủ', levels:['Cấp độ vận hành','Cấp độ quản lý','Cấp độ chiến lược'], subject:'Môn học: lý thuyết và thực hành', exam:'Sau khi học xong ba môn', route:'Chọn môn học, học chương lý thuyết, đọc ví dụ có lời giải, tự làm bài tập và tự kiểm tra. Sau khi học xong ba môn, chuyển sang kỳ thi tình huống.', optional:'Trang chiếu dùng để ôn tập và không thay thế chương lý thuyết.', examNext:'Luyện thêm cho kỳ thi tình huống'}
  };
  const flow=flowCopy[lang]||flowCopy.ru;
  function learningFlow(){
    const match=slug.match(/^(cima|theory|unit|course-deck)-(e[123]|p[123]|f[123]|ocs|mcs|scs)\.html$/);
    const nav=document.querySelector('.cima-module-formats');
    if(!match||!nav)return;
    const [,format,code]=match, stage=['cima','theory','unit','course-deck'].indexOf(format);
    const exam=/cs$/.test(code);
    const level=exam?['ocs','mcs','scs'].indexOf(code):Number(code[1])-1;
    const levelHref='./cima-'+['operational','management','strategic'][level]+'.html';
    const order=['cima','theory','unit','course-deck'];
    const items=order.map(prefix=>[...nav.querySelectorAll('a')].find(a=>a.getAttribute('href')?.includes(prefix+'-'+code+'.html')));
    if(items.some(a=>!a))return;
    items.forEach((a,i)=>{a.textContent=flow.steps[i];nav.append(a);});
    const box=el('div','cima-study-flow');
    const row=el('div','cima-study-flow-actions');
    const nextHref=stage===0?'./theory-'+code+'.html':stage===2?'#worked':'./unit-'+code+'.html#worked';
    box.append(el('p',null,flow.hints[stage]));
    row.append(link(nextHref,flow.next[stage],'cima-flow-primary'));
    const original=nav.parentElement.querySelector('.mat-actions:not(.cima-module-formats)');
    if(stage===0){
      // Keep the overview's supplementary links, but give the study chapter sole primary emphasis.
      for(const a of document.querySelectorAll('main .mat-promo .mat-btn, main > p.wrap .primary, main > nav.wrap .primary, main > .cima-module-detail .primary')){
        a.classList.remove('primary','mat-btn');a.classList.add('cima-flow-secondary');
      }
    }else if(stage===2){
      const practice=original?.querySelector('a[href="#practice"]');
      if(practice){practice.className='cima-flow-secondary';row.append(practice);}
      else row.append(link('#practice',t[7],'cima-flow-secondary'));
      row.append(link('#self-check',flow.self,'cima-flow-secondary'));
      row.append(link('./theory-'+code+'.html',flow.theory,'cima-flow-secondary'));
      const back=original&&[...original.querySelectorAll('a')].find(a=>a.getAttribute('href')===levelHref);
      if(back){back.className='cima-flow-secondary';row.append(back);}
      if(original&&!original.children.length)original.remove();
      else if(exam&&original){
        const end=el('section','cima-study-flow cima-flow-exam-next');
        end.id='cima-exam-next';
        end.append(el('h2',null,flow.examNext),original);
        document.querySelector('main > .mat-content')?.append(end);
      }
      for(const [id,to,label] of [['worked','practice',flow.independent],['practice','self-check',flow.after]]){
        const section=document.getElementById(id);
        if(section&&section.tagName==='SECTION'){
          const next=el('div','cima-study-continuation');
          next.append(link('#'+to,label,'cima-flow-primary'));section.append(next);
        }
      }
    }else if(stage===1){
      const next=document.querySelector('.reader-actions a[href^="./unit-"]');
      if(next){next.textContent=flow.next[1];next.className='cima-flow-primary';}
      else{const end=el('div','cima-study-continuation');end.append(link('./unit-'+code+'.html#worked',flow.next[1],'cima-flow-primary'));document.querySelector('main > .reader-body')?.append(end);}
    }else if(stage===3){
      row.append(link('./theory-'+code+'.html',flow.theory,'cima-flow-secondary'));
    }
    box.append(row);
    if(!document.body.classList.contains("cima-lms-study") || stage===2)nav.after(box);
    const crumb=document.querySelector('.mat-hero .mat-breadcrumb');
    if(crumb){
      crumb.replaceChildren(link('./',flow.home),document.createTextNode(' / '),link(levelHref,flow.levels[level]),document.createTextNode(' / '),link('./cima-'+code+'.html',code.toUpperCase()),document.createTextNode(' / '));
      const current=el('span',null,flow.steps[stage]);current.setAttribute('aria-current','page');crumb.append(current);
    }
    if(stage===0){
      const main=document.querySelector('main'), detail=main?.querySelector(':scope > .cima-module-detail');
      if(detail){
        const early=[...main.children].slice(1,[...main.children].indexOf(detail)).filter(n=>n.matches('.mat-promo,p.wrap,nav.wrap'));
        if(early.length)detail.after(...early);
      }
    }
  }
  function homeLevelRoute(){
    if(slug==='index.html'){
      const levels=document.querySelector('#levels');
      const introduction=levels?.querySelector('p.sectionIntro');
      if(introduction)introduction.append(document.createTextNode(' '+flow.route));
      const resume=document.querySelector('a[data-resume]'), detail=document.querySelector('.home-p1-details');
      if(resume&&detail){const row=el('div','cima-resume-optional');row.append(resume);detail.querySelector('summary')?.after(row);}
    }
    if(slug==='start.html'){
      const route=document.querySelector('.student-level-route');
      const p=route?.querySelector('p');
      if(p){p.textContent=flow.route; p.after(el('p','cima-route-note',flow.optional));}
    }
    if(/^cima-(operational|management|strategic)\.html$/.test(slug)){
      for(const label of document.querySelectorAll('.level-label')){
        const card=label.closest('article')||label.parentElement;
        const href=card.querySelector('a[href*="cima-"]')?.getAttribute('href')||'';
        if(/cima-(ocs|mcs|scs)\.html/.test(href))label.textContent=flow.exam;
        else if(/cima-[epf][123]\.html/.test(href))label.textContent=flow.subject;
      }
    }
  }

  // Case study preparation is not a subject quiz, and a short case is not a timed mock.
  const caseText={
    ru:{heading:'Подготовка к ситуационным экзаменам',intro:'После изучения трех предметов ознакомьтесь с форматом экзамена и изучите пример с разбором. Затем выполните короткие кейсы без таймера. Полный письменный вариант оставьте для проверки готовности.',overview:'Формат экзамена и учебная глава',example:'Пример с разбором',short:'Короткие кейсы без таймера',written:'Письменная тренировка (после коротких кейсов)',pre:'1. Предварительные материалы',start:'2. Начать письменную тренировку',variantA:'Вариант A',variantB:'Вариант B',extra:'Дополнительное письменное упражнение',ready:'Решите короткую задачу самостоятельно, затем откройте разбор. Когда сможете обосновать ответ, переходите к письменной тренировке.',first:'К первому кейсу',back:'К маршруту подготовки',bank:'К сборнику коротких кейсов',continue:'После коротких кейсов',options:'Варианты для письменной тренировки',read:'Сначала изучите материалы именно выбранного варианта. Затем откройте тренировку с тем же обозначением.',chapter:'Учебная глава',practice:'Примеры и задачи',slides:'Презентация (дополнительно)',library:'Выберите предмет, изучите учебную главу, затем разберите примеры и выполните задания. Презентации предназначены для повторения.'},
    en:{heading:'Case study exam preparation',intro:'After studying all three subjects, start with the exam format and a worked example. Then solve short untimed cases. Save a full written practice variant to check your readiness.',overview:'Exam format and study chapter',example:'Worked example',short:'Short untimed cases',written:'Written practice (after short cases)',pre:'1. Read pre-seen information',start:'2. Start written practice',variantA:'Variant A',variantB:'Variant B',extra:'Additional written exercise',ready:'Solve a short case yourself, then compare your answer with the worked solution. Once you can justify your answer, move to written practice.',first:'Go to the first case',back:'Back to preparation route',bank:'Back to short cases',continue:'After short cases',options:'Written practice variants',read:'First read the information for your chosen variant. Then open the written practice with the matching variant label.',chapter:'Study chapter',practice:'Examples and exercises',slides:'Slides (optional)',library:'Choose a subject, study the chapter, then review examples and complete exercises. Slides are for revision.'},
    zh:{heading:'案例分析考试准备',intro:'学完三个科目后，先了解考试形式并阅读例题解析，再完成不限时的短案例。完整笔试练习用于检验备考效果。',overview:'考试形式与学习章节',example:'例题解析',short:'不限时短案例',written:'笔试练习（短案例之后）',pre:'1. 阅读预读资料',start:'2. 开始笔试练习',variantA:'A 卷',variantB:'B 卷',extra:'拓展笔试练习',ready:'先独立完成短案例，再对照解析。能够说明答案的理由后，再进入笔试练习。',first:'进入第一个案例',back:'返回备考路线',bank:'返回短案例库',continue:'完成短案例后',options:'笔试练习版本',read:'先阅读所选版本的预读资料，再打开对应版本的笔试练习。',chapter:'学习章节',practice:'例题与练习',slides:'幻灯片（选学）',library:'选择科目，学习章节，再阅读例题并完成练习。幻灯片用于复习。'},
    vi:{heading:'Chuẩn bị cho kỳ thi tình huống',intro:'Sau khi học xong ba môn, hãy tìm hiểu hình thức thi và đọc ví dụ có lời giải. Tiếp đó, tự làm các tình huống ngắn không giới hạn thời gian. Dùng đề luyện viết đầy đủ để đánh giá mức độ sẵn sàng.',overview:'Hình thức thi và chương lý thuyết',example:'Ví dụ có lời giải',short:'Tình huống ngắn không giới hạn thời gian',written:'Luyện viết (sau tình huống ngắn)',pre:'1. Đọc tài liệu trước',start:'2. Bắt đầu luyện viết',variantA:'Đề A',variantB:'Đề B',extra:'Bài luyện viết bổ sung',ready:'Tự giải tình huống ngắn rồi đối chiếu lời giải. Khi có thể giải thích câu trả lời, hãy chuyển sang luyện viết.',first:'Đến tình huống đầu tiên',back:'Quay lại lộ trình chuẩn bị',bank:'Quay lại kho tình huống ngắn',continue:'Sau khi làm các tình huống ngắn',options:'Các đề luyện viết',read:'Đọc trước tài liệu của đề đã chọn, sau đó mở đúng đề luyện viết tương ứng.',chapter:'Chương lý thuyết',practice:'Ví dụ và bài tập',slides:'Trang chiếu (tùy chọn)',library:'Chọn môn học, học chương lý thuyết, đọc ví dụ rồi làm bài tập. Trang chiếu dùng để ôn tập.'}
  };
  const ct=caseText[lang]||caseText.ru;
  const caseCodes=['ocs','mcs','scs'];
  function variants(code){
    const base=lang==='ru';
    if(code==='ocs')return [{title:'OCS',href:base?'./ocs-pismennaya-trenirovka.html':'./ocs-written-practice.html'}];
    if(code==='mcs'){
      const a=lang==='en'?'./mcs-written-practice.html':'./mcs-loopline-a.html';
      const b=lang==='en'?'./mcs-written-practice-b.html':'./mcs-loopline-b.html';
      return [...(base?[{title:'РегионТех Сервис',href:'./mcs-pismennaya-trenirovka.html'}]:[]),{title:'LoopLine · '+ct.variantA,href:a},{title:'LoopLine · '+ct.variantB,href:b}];
    }
    return [{title:(base?'«Орбита Сервис»':'Orbita')+' · '+ct.variantA,pre:base?'./scs-predvaritelnye-materialy.html':'./scs-preseen.html',href:base?'./scs-pismennaya-trenirovka.html?mode=strict':'./scs-written-practice.html'},{title:(base?'«НордЛайн»':'Northline')+' · '+ct.variantB,pre:'./scs-northline-b-preseen.html',href:'./scs-northline-b.html'},{title:ct.extra,href:'./scs-ecosystem-exercise.html',extra:true}];
  }
  function variantLinks(code){
    const list=el('div','cima-case-variants');
    if(code==='scs')list.append(el('p','cima-case-note',ct.read));
    for(const v of variants(code)){
      const block=el('div','cima-case-variant');
      block.append(el('strong',null,v.title));
      if(v.pre)block.append(link(v.pre,ct.pre,'cima-flow-secondary'));
      block.append(link(v.href,v.pre?ct.start:(v.extra?ct.extra:ct.written),'cima-flow-secondary'));
      list.append(block);
    }
    return list;
  }
  function caseSteps(code,withWritten=true){
    const wrap=el('div','cima-case-steps');
    const ordered=el('ol');
    for(const [href,label] of [['./cima-'+code+'.html',ct.overview],['./unit-'+code+'.html#worked',ct.example],['./cima-cases-'+code+'.html',ct.short]]){
      const li=el('li');li.append(link(href,label));ordered.append(li);
    }
    wrap.append(ordered);
    if(withWritten){
      const details=el('details','cima-case-options');
      details.append(el('summary',null,'4. '+ct.written),variantLinks(code));
      if(lang==='ru')details.append(link('./cima-'+code+'.html#'+code+'-writing-title','Условия письменной тренировки','cima-flow-secondary'));
      wrap.append(details);
    }
    return wrap;
  }
  function caseRouting(){
    const main=document.querySelector('main');
    if(!main)return;
    if(slug==='materials.html'){
      const lead=main.querySelector('.mat-lead');
      if(lead)lead.textContent=ct.library;
      const stale=main.querySelector('.mat-hero a[href="../course-theory.html"]');
      if(stale&&stale.parentElement){const parent=stale.parentElement;parent.replaceChildren(link('./course-theory.html',ct.chapter));}
      for(const card of main.querySelectorAll('.mat-card')){
        const code=card.querySelector('.mat-tag')?.textContent.trim().toLowerCase();
        if(!/^(?:[epf][123]|[oms]cs)$/.test(code||''))continue;
        const head=card.querySelector('h3 a'), actions=card.querySelector('.mat-actions');
        if(!actions)continue;
        if(head)head.href='./theory-'+code+'.html';
        for(const [prefix,label] of [['theory',ct.chapter],['unit',ct.practice],['course-deck',ct.slides]]){
          let a=[...actions.querySelectorAll('a')].find(a=>a.getAttribute('href')?.includes(prefix+'-'+code+'.html'));
          if(!a)a=link('./'+prefix+'-'+code+'.html',label,'mat-link');
          a.textContent=label;a.className=prefix==='theory'?'cima-flow-primary':'cima-flow-secondary';actions.append(a);
        }
        actions.classList.add('cima-library-steps');
      }
    }
    if(slug==='materials.html'){
      // Four compact anchor destinations replace an oversized duplicate TOC. Preserve all existing cards and links.
      main.classList.add('cima-library-main');
      const content=main.querySelector(':scope > .mat-content');
      const sections=[...(content?.querySelectorAll(':scope > .mat-section[id]')||[])];
      if(sections.length===3){
        const examSection=el('section','mat-section');examSection.id='library-case-studies';
        examSection.append(el('h2',null,ct.heading));
        const examGrid=el('div','mat-grid');
        for(const section of sections){
          const card=[...section.querySelectorAll('.mat-card')].find(card=>/^(OCS|MCS|SCS)$/.test(card.querySelector('.mat-tag')?.textContent.trim()||''));
          if(card)examGrid.append(card);
        }
        if(examGrid.children.length===3){examSection.append(examGrid);content.append(examSection);sections.push(examSection);}
        const index=el('nav','cima-library-index');
        index.setAttribute('aria-label',({ru:'Разделы библиотеки',en:'Library sections',zh:'资料库章节',vi:'Các mục thư viện'})[lang]||'Library sections');
        for(const section of sections){const h=section.querySelector('h2');if(h)index.append(link('#'+section.id,h.textContent.trim()));}
        content.prepend(index);
      }
    }
    const overviewCode=slug.match(/^cima-(ocs|mcs|scs)\.html$/)?.[1];
    if(overviewCode){
      const route=main.querySelector('.cima-lms-pathbar');
      const grid=route?.querySelector('.cima-lms-pathgrid');
      const steps=[...(grid?.querySelectorAll(':scope > a')||[])];
      // Link to the existing written-practice instructions, never auto-start a timed attempt.
      let target=(lang==='ru'&&overviewCode==='mcs')?main.querySelector('#loopline-practice'):main.querySelector('#'+overviewCode+'-writing-title')?.closest('section');
      if(!target){
        const hrefs=new Set(variants(overviewCode).filter(x=>!x.extra).map(x=>new URL(x.href,location.href).pathname));
        const a=[...main.querySelectorAll('a[href]')].find(a=>!a.closest('[hidden]')&&hrefs.has(new URL(a.getAttribute('href'),location.href).pathname));
        target=a?.closest('section');
      }
      if(route&&steps.length===4&&target){
        if(!target.id)target.id='cima-written-practice-options';
        const heading=route.querySelector('h2'),intro=route.querySelector('.cima-lms-section-heading p');
        heading.textContent=ct.heading;route.setAttribute('aria-label',ct.heading);intro.textContent=ct.intro;
        [[`./theory-${overviewCode}.html`,ct.overview],[`./unit-${overviewCode}.html#worked`,ct.example],[`./cima-cases-${overviewCode}.html`,ct.short],['#'+target.id,ct.written]].forEach(([href,name],i)=>{steps[i].href=href;steps[i].querySelector('strong').textContent=name;});
        if(location.hash==='#'+target.id)requestAnimationFrame(()=>target.scrollIntoView({block:'start',behavior:'instant'}));
      }
    }
    if(slug==='trainer.html'){
      const subject=main.querySelector('#subject-practice');
      if(subject){
        // Localized pages had written exercises scattered among subject quizzes. Keep nine subject links there.
        for(const a of [...subject.querySelectorAll('a')]){
          const href=a.getAttribute('href')||'';
          if(/(?:ocs|mcs|scs)/.test(href)){const li=a.closest('li');if(li)li.remove();}
        }
        const former=main.querySelector('#case-study-practice');
        const section=el('section','trainer-topic-section cima-case-route');section.id='case-study-practice';
        section.setAttribute('aria-labelledby','case-study-practice-title');
        const h=el('h2',null,ct.heading);h.id='case-study-practice-title';
        section.append(h,el('p','trainer-instructions',ct.intro));
        const grid=el('div','trainer-case-grid');
        for(const [i,code] of caseCodes.entries()){
          const card=el('article','trainer-case-card');
          card.append(el('h3',null,code.toUpperCase()+' · '+flow.levels[i]),caseSteps(code));
          grid.append(card);
        }
        section.append(grid);
        if(former)former.replaceWith(section);else subject.after(section);
        if(location.hash==='#case-study-practice')requestAnimationFrame(()=>section.scrollIntoView({block:'start',behavior:'instant'}));
        const top=main.querySelector('.trainer-hero-actions');
        if(top&&!top.querySelector('a[href="#case-study-practice"]')){
          const a=link('#case-study-practice',ct.heading,'trainer-secondary-link');
          top.firstElementChild?.after(a);
        }
      }
    }
    if(slug==='cima-cases.html'){
      const hero=main.querySelector('.inner:has(h1)');
      const extra=main.querySelector('#strategic-written-cases')?.closest('section');
      if(extra&&hero&&extra!==hero)main.append(extra);
      const lead=hero?.querySelector('.lead');if(lead)lead.append(document.createTextNode(' '+ct.ready));
      for(const card of main.querySelectorAll('.case-bank-catalog article')){
        const a=card.querySelector('a[href^="./cima-cases-"]');
        const code=a?.getAttribute('href')?.match(/cima-cases-(ocs|mcs|scs)/)?.[1];
        if(!code)continue;
        // Retain existing descriptions; group variants separately from untimed cases.
        for(const list of [...card.querySelectorAll('ul')])if(list.querySelector('a[href*="practice"],a[href*="loopline"],a[href*="pismennaya"],a[href*="preseen"],a[href*="predvaritelnye"],a[href*="northline"]'))list.remove();
        const previous=a.parentElement;
        if(previous?.tagName==='P'&&previous.childElementCount===1)previous.remove();else a.remove();
        card.append(caseSteps(code));
      }
    }
    const bank=slug.match(/^cima-cases-(ocs|mcs|scs)\.html$/);
    if(bank){
      const code=bank[1],hero=main.querySelector('.inner:has(h1)'),first=main.querySelector('article.management-unit[id]');
      if(hero&&first){
        // Move direct timed-training links out of the hero into the post-practice section.
        for(const p of [...hero.querySelectorAll('p')])if(p.querySelector('a[href*="practice"],a[href*="loopline"],a[href*="pismennaya"],a[href*="preseen"],a[href*="predvaritelnye"],a[href*="northline"]'))p.remove();
        const box=el('div','cima-study-flow');
        box.append(el('p',null,ct.ready));
        const actions=el('div','cima-study-flow-actions');
        actions.append(link('#'+first.id,ct.first,'cima-flow-primary'),link('./cima-'+code+'.html',ct.back,'cima-flow-secondary'),link('./unit-'+code+'.html#worked',ct.example,'cima-flow-secondary'));
        box.append(actions);hero.querySelector('.wrap')?.append(box);
        const end=el('section','cima-case-route');end.id='case-writing-next';
        end.append(el('h2',null,ct.continue),variantLinks(code),link('./cima-'+code+'.html',ct.back,'cima-flow-secondary'));
        first.parentElement.append(end);
        if(location.hash==='#case-writing-next')requestAnimationFrame(()=>end.scrollIntoView({block:'start',behavior:'instant'}));
      }
    }
    const unitCode=slug.match(/^unit-(ocs|mcs|scs)\.html$/)?.[1];
    if(unitCode){
      const exam=main.querySelector('#cima-exam-next');
      if(exam){
        const next=el('div','cima-case-route');
        next.append(el('p',null,ct.ready),link('./cima-cases-'+unitCode+'.html',ct.short,'cima-flow-primary'));
        const variantsBox=el('details','cima-case-options');
        variantsBox.append(el('summary',null,ct.options));
        const old=exam.querySelector('.mat-actions');
        if(old)variantsBox.append(old);
        next.append(variantsBox);exam.append(next);
      }
    }
    const preseen=/^scs-(?:predvaritelnye-materialy|preseen|northline-b-preseen)\.html$/.test(slug);
    if(preseen){
      const v=variants('scs')[slug.includes('northline')?1:0];
      const next=el('div','cima-study-flow cima-no-print');
      next.append(el('p',null,ct.read),link(v.href,ct.start+' · '+v.title,'cima-flow-primary'),link('./cima-cases-scs.html',ct.bank,'cima-flow-secondary'));
      main.append(next);
    }
  }

  function commonPageToc(){
    const main=document.querySelector('main');
    if(main?.querySelector('.cima-theory-layout'))return; // chapter has its own accessible contents
    if(!main || slug==='index.html' || slug==='materials.html' || (document.body.classList.contains('cima-lms-study') && /^(?:course-deck-|cima-[epf][123]\.html|cima-(?:ocs|mcs|scs)\.html)/.test(slug)) || main.querySelector('.cima-page-toc') || assessmentPage ||
      main.querySelector('[data-trainer],[data-mock]')) return;
    const old=main.querySelector('.lesson-grid > .lesson-nav');
    if(old){
      const entries=[...old.querySelectorAll('a[href^="#"]')]
        .map(a=>[a.getAttribute('href'),a.textContent.trim()])
        .filter(([href,label])=>label && document.getElementById(href.slice(1)));
      if(entries.length){
        old.parentElement.classList.add('cima-lesson-grid-with-toc');
        old.replaceWith(toc(entries).aside);
        return;
      }
    }
    const anchors=new Map();
    const seenTargets=new Set();
    const entries=[];
    for(const h of main.querySelectorAll('h2')){
      const slide=h.closest('[data-frame][id]');
      if(!slide && h.closest('aside,nav,details,[hidden],[aria-hidden="true"],[data-quiz-set]')) continue;
      const section=h.parentElement.closest('section[id],article[id]');
      const target=slide || (h.id ? h : (section && !seenTargets.has(section) && section.querySelector('h2')===h ? section : h));
      if(seenTargets.has(target)) continue;
      const label=h.textContent.trim().replace(/\s+/g,' ');
      if(!label) continue;
      seenTargets.add(target);
      if(!target.id){
        const key='cima-toc-'+(h.textContent.trim().normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'-').replace(/^-+|-+$/g,'') || entries.length+1);
        const n=(anchors.get(key) || 0)+1;
        anchors.set(key,n);
        let id=n>1 ? key+'-'+n : key;
        while(document.getElementById(id)) id+='-2';
        target.id=id;
      }
      entries.push(['#'+target.id,label]);
    }
    if(entries.length===0) return;
    const aside=toc(entries).aside;
    const body=el('div','cima-generic-page');
    const hero=[...main.children].find(node=>
      !(node instanceof HTMLScriptElement) && node.matches('section.inner,.mat-hero,.hero,.course-hero,.reader-header') && node.querySelector('h1') && !node.querySelector('h2'));
    const nodes=[...main.children].filter(node=>node!==hero && !(node instanceof HTMLScriptElement));
    if(!nodes.length) return;
    nodes[0].before(body);
    body.append(...nodes);
    layout(body,aside);
  }

  function run(){
    stylesheet('cima-learning-navigation.css');
    if (!document.querySelector('script[data-cima-back-to-top-loader]')) {
      const top = document.createElement('script');
      top.dataset.cimaBackToTopLoader = '';
      top.src = new URL('cima-back-to-top.js?v=2', src).href;
      document.head.append(top);
    }
    header();
    alignEthicsMenu();
    if(/^(costs|budgets|decisions|risk)\.html$/.test(slug)) p1Routes();
    f2();
    e3();
    solutionLabels();
    learningFlow();
    homeLevelRoute();
    caseRouting();
    if(/^theory-/.test(slug)) chapter();
    if(/^unit-/.test(slug)) unit();
    if(/^course-deck-/.test(slug)) deck();
    if(slug==='case-p3-control-evidence.html') caseEvidence();
    commonPageToc();
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',run,{once:true});
  else run();
})();
