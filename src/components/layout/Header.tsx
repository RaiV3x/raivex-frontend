import { useLayoutEffect, useState } from 'react';
import { isChristmas, observeChristmas } from '../../lib/christmas';
import { MODULE_PATH } from '../../modules/catalog';

const icon = (holiday: boolean) => holiday ? '/static/christmas-dave.webp' : '/static/crazy-dave.png';

export function Header() {
  const [holiday, setHoliday] = useState(() => isChristmas(Date.now()));
  useLayoutEffect(() => observeChristmas(active => {
    document.documentElement.toggleAttribute('data-christmas', active);
    const link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (link) {
      link.type = active ? 'image/webp' : 'image/png';
      link.href = icon(active);
    }
    setHoliday(active);
  }), []);
  return <header className="site-header">
    <a className="brand" href={MODULE_PATH} aria-label="DaveBot 首页">
      <img src={icon(holiday)} alt="" width="32" height="32" />
      <span>DaveBot</span>
    </a>
    <nav className="top-nav" aria-label="页面导航">
      <a className="active" href={MODULE_PATH} aria-current="page">上传数据</a>
      <a href="#guide-title">导入说明</a>
      <a href="https://docs.raivex.xyz/" target="_blank" rel="noopener noreferrer">使用文档<span aria-hidden="true"> ↗</span></a>
    </nav>
  </header>;
}
