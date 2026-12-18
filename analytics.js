(() => {
  'use strict';
  if (!['kudryashov-al.ru','kudryashov-al.github.io'].includes(location.hostname) ||
      !location.pathname.startsWith('/cima/') || window.__cimaAnalyticsConsent) return;
  window.__cimaAnalyticsConsent = true;
  const key = 'ak_analytics_consent_v1', id = 'G-B9K6FX4C6S', ymId = 115183303;
  const words = {
    ru: ['Настройки аналитики','Выбор действует на всем домене. Он разрешает Google Analytics на основном сайте и в CIMA, а также отдельный счетчик Яндекс Метрики в CIMA. Сервисы используют файлы cookie, чтобы считать просмотры. Настройка не меняет работу действующего счетчика основного сайта. Ответы на задания не передаются. Доступ к курсу не зависит от выбора. Решение можно изменить здесь в любое время.','Разрешить','Не разрешать','Закрыть'],
    en: ['Analytics settings','Allow Google Analytics and Yandex Metrica to count page views? Your choice applies across the domain. It enables Google Analytics on the main site and in CIMA and the separate Yandex Metrica counter in CIMA. It does not affect the main site’s existing counter. These services use cookies. Your exercise answers are not shared. Your choice does not affect access to the course, and you can change it here at any time.','Allow','Do not allow','Close'],
    zh: ['分析设置','是否允许 Google Analytics 和 Yandex Metrica 统计页面浏览量？此选择适用于整个域名，涵盖主站与 CIMA 的 Google Analytics 以及 CIMA 的独立 Yandex Metrica 计数器。主站现有计数器不受此设置影响。这些服务使用 Cookie，不会发送练习答案。此选择不影响课程访问，可随时在此更改。','允许','不允许','关闭'],
    vi: ['Cài đặt phân tích','Cho phép Google Analytics và Yandex Metrica đếm lượt xem trang? Lựa chọn áp dụng trên toàn bộ tên miền, cho phép Google Analytics trên trang chính và CIMA, cũng như bộ đếm Yandex Metrica riêng ở CIMA. Bộ đếm hiện có của trang chính không bị ảnh hưởng. Các dịch vụ này sử dụng cookie và không nhận câu trả lời bài tập. Lựa chọn không ảnh hưởng đến quyền truy cập khóa học và bạn có thể thay đổi tại đây bất cứ lúc nào.','Cho phép','Không cho phép','Đóng']
  };
  const [label, info, yes, no, close] = words[location.pathname.split('/')[2]] || words.ru;
  let memory = null, loaded = false, ymLoaded = false;
  const get = () => { try { return localStorage.getItem(key) || memory; } catch { return memory; } };
  const set = value => { memory = value; try { localStorage.setItem(key, value); } catch {} };
  const clean = location.origin + location.pathname;
  const emptyReferrer = '';
  const load = () => {
    if (loaded || get() !== 'granted') return;
    loaded = true;
    window['ga-disable-' + id] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    const g = window.gtag;
    g('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    g('consent','update',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    g('js',new Date());
    const page = {page_location:clean,page_referrer:emptyReferrer,page_title:document.title};
    g('config',id,{...page,send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,cookie_domain:'auto'});
    g('event','page_view',{...page,send_to:id});
    const tag = document.createElement('script');
    tag.async = true; tag.referrerPolicy = 'no-referrer';
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(tag);
    if (location.hostname === 'kudryashov-al.ru') {
      ymLoaded = true;
      if (!window.ym) {
        window.ym = function () { (window.ym.a = window.ym.a || []).push(arguments); };
        window.ym.l = Date.now();
      }
      window.ym(ymId, 'init', {defer:true,webvisor:false,clickmap:false,trackLinks:false,accurateTrackBounce:false,trackHash:false,ecommerce:false});
      window.ym(ymId, 'hit', clean, {title:document.title,referer:emptyReferrer});
      const ymTag = document.createElement('script');
      ymTag.async = true; ymTag.referrerPolicy = 'no-referrer';
      ymTag.src = 'https://mc.yandex.ru/metrika/tag.js?id=' + ymId;
      document.head.append(ymTag);
    }
  };
  const stop = () => {
    window['ga-disable-' + id] = true;
    if (loaded) window.gtag('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    for (const name of document.cookie.split(';').map(v => v.trim().split('=')[0])) {
      if (name !== '_ga' && name !== '_ga_B9K6FX4C6S' && !name.startsWith('_ym_')) continue;
      document.cookie = name + '=; Max-Age=0; Path=/; Secure; SameSite=Lax';
      if (location.hostname === 'kudryashov-al.ru') document.cookie = name + '=; Max-Age=0; Path=/; Domain=kudryashov-al.ru; Secure; SameSite=Lax';
    }
    if (ymLoaded) location.reload();
  };
  const ui = () => {
    const style = document.createElement('style');
    style.textContent = '.ak-privacy{box-sizing:border-box;color:#172746;max-inline-size:72rem;margin:.3rem auto;padding:.25rem .65rem;inline-size:calc(100% - 1rem);font:14px/1.4 system-ui,sans-serif;overflow-wrap:anywhere}.ak-privacy p{margin:.45rem 0}.ak-privacy summary{cursor:pointer;text-decoration:underline}.ak-privacy-actions{display:flex;flex-wrap:wrap;gap:.35rem;max-inline-size:100%}.ak-privacy button{font:inherit;color:#163755;background:white;border:1px solid #7b91ac;border-radius:6px;padding:.35rem .65rem;min-block-size:36px;max-inline-size:100%;white-space:normal;cursor:pointer}';
    document.head.append(style);
    const wrap = document.createElement('div'), box = document.createElement('details'), title = document.createElement('summary'), p = document.createElement('p'), controls = document.createElement('div');
    wrap.className = 'ak-privacy'; controls.className = 'ak-privacy-actions';
    title.textContent = label; p.textContent = info;
    function button(text, value) {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = text;
      b.addEventListener('click', () => {
        set(value);
        if (value === 'granted') load(); else stop();
        box.open = false;
        title.focus({preventScroll:true});
      });
      controls.append(b);
    }
    button(yes,'granted'); button(no,'denied');
    box.append(title,p,controls); wrap.append(box);
    const footer = document.querySelector('footer');
    if (footer) footer.append(wrap); else document.body.append(wrap);
    if (get() === 'granted') load();
    window.addEventListener('storage', e => {
      if (e.key !== key) return;
      memory = e.newValue;
      if (get() === 'granted') load(); else stop();
      box.open = false;
    });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',ui,{once:true}); else ui();
})();
