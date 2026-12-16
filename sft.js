// All plots, tables and metrics are pre-rendered. Controls only change the view.
(() => {
  'use strict';
  for (const group of document.querySelectorAll('[data-switch]')) {
    const controls = document.createElement('div');
    controls.className = 'switches';
    controls.setAttribute('role', 'group');
    controls.setAttribute('aria-label', group.getAttribute('aria-label'));
    const views = Array.from(group.querySelectorAll('.view'));
    const choose = index => views.forEach((view,i) => {
      view.hidden = index !== i;
      controls.children[i].setAttribute('aria-pressed', String(i === index));
    });
    views.forEach((view,i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = view.querySelector('h4').textContent;
      btn.addEventListener('click', () => choose(i));
      view.id = 'chart-' + view.dataset.view;
      btn.setAttribute('aria-controls',view.id);
      controls.appendChild(btn);
    });
    group.prepend(controls);
    choose(0);
    const followLink = () => {
      const index = views.findIndex(view => location.hash === '#' + view.id);
      if (index < 0) return;
      choose(index);
      requestAnimationFrame(() => group.closest('.study-block').scrollIntoView());
    };
    window.addEventListener('hashchange',followLink);
    followLink();
  }
  const format = v => (v > 0 && v < .0001 ? v.toExponential(2) : v.toFixed(4));
  const multi = document.querySelector('.multi');
  if (multi) {
    const svg = multi.querySelector('svg'), range = multi.querySelector('input');
    const rows = Array.from(multi.querySelectorAll('[data-means]'), row => [row,row.dataset.means.split(',').map(Number)]);
    function block(i) {
      const x = 53 + 355*i/16;
      range.value = i;
      const span = (i*8+1)+'–'+(i*8+8);
      multi.querySelector('output').textContent = span;
      range.setAttribute('aria-valuetext','Steps '+span);
      svg.querySelector('.guide').setAttribute('d','M'+x+' 20V181');
      for (const [row,vals] of rows) {
        const dot = svg.querySelector('circle.term-'+row.dataset.term);
        const fraction = vals[i]/vals[0];
        dot.setAttribute('cx',x);
        dot.setAttribute('cy',181-161*fraction);
        row.cells[1].textContent = format(vals[i]);
        row.cells[2].textContent = (100*fraction).toFixed(1)+'%';
      }
    }
    function inspect(e) {
      const box = svg.getBoundingClientRect();
      const pos = ((e.clientX - box.left) / box.width * 434 - 53) / 355;
      block(Math.round(Math.max(0, Math.min(1,pos))*16));
    }
    svg.addEventListener('pointermove',inspect);
    svg.addEventListener('pointerdown',inspect);
    range.addEventListener('input',()=>block(+range.value));
    block(16);
    range.hidden = false;
  }
  for (const plot of document.querySelectorAll('figure[data-series]')) {
    const svg = plot.querySelector('svg'), range = plot.querySelector('input');
    const values = plot.dataset.series.split(',').map(Number);
    const means = plot.dataset.average ? plot.dataset.average.split(',').map(Number) : null;
    const cursor = plot.querySelector('.crosshair');
    function mark(index) {
      const step = +plot.dataset.step0 + index * plot.dataset.stride;
      const x = 46 + 362 * index / (values.length - 1);
      const y = 181 - 161 * values[index] / plot.dataset.top;
      cursor.setAttribute('transform','translate('+x+' 0)');
      cursor.querySelector('circle').setAttribute('cy',y);
      const read = format(values[index]), smooth = means ? '8-step mean '+format(means[index]) : '';
      plot.querySelector('.reading b').textContent = step;
      plot.querySelector('output').textContent = read;
      plot.querySelector('.reading small').textContent = smooth;
      range.value = index;
      range.setAttribute('aria-valuetext','Step '+step+', '+read+(smooth ? ', '+smooth : ''));
    }
    function move(e) {
      const box = svg.getBoundingClientRect();
      const point = ((e.clientX - box.left) / box.width * 434 - 46) / 362;
      mark(Math.round(Math.min(1,Math.max(0,point))*(values.length-1)));
    }
    svg.addEventListener('pointermove',move);
    svg.addEventListener('pointerdown',move);
    range.addEventListener('input',() => mark(+range.value));
    mark(+range.value);
    plot.classList.add('ready');
    range.hidden = false;
  }
})();
