// Shared cart logic (localStorage)
(function(){
  const KEY = 'cart';
  window.Cart = {
    get(){ return JSON.parse(localStorage.getItem(KEY) || '[]'); },
    save(c){ localStorage.setItem(KEY, JSON.stringify(c)); this.updateBadge(); },
    add(id, qty=1){
      const c = this.get();
      const ex = c.find(i=>i.id===id);
      if(ex) ex.qty += qty; else c.push({id, qty});
      this.save(c);
    },
    remove(id){ this.save(this.get().filter(i=>i.id!==id)); },
    setQty(id, qty){
      const c = this.get();
      const it = c.find(i=>i.id===id);
      if(it){ it.qty = Math.max(1, qty); this.save(c); }
    },
    clear(){ this.save([]); },
    count(){ return this.get().reduce((s,i)=>s+i.qty, 0); },
    items(){
      const list = window.PRODUCTS || [];
      return this.get().map(i=>{
        const p = list.find(x=>x.id===i.id);
        return p ? {...p, qty:i.qty} : null;
      }).filter(Boolean);
    },
    subtotal(){ return this.items().reduce((s,p)=>s + p.price*p.qty, 0); },
    updateBadge(){
      document.querySelectorAll('[data-cart-count]').forEach(el=>{
        const n = this.count();
        el.textContent = n>0 ? ` (${n})` : '';
      });
    }
  };
  document.addEventListener('DOMContentLoaded', ()=>window.Cart.updateBadge());
})();

// Toast helper
window.showToast = function(msg){
  let t = document.getElementById('__toast');
  if(!t){
    t = document.createElement('div');
    t.id = '__toast';
    t.style.cssText = 'position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#127fff;color:#fff;padding:12px 22px;border-radius:6px;font-size:14px;font-weight:500;box-shadow:0 8px 24px rgba(0,0,0,.18);z-index:9999;opacity:0;transition:opacity .25s;pointer-events:none;';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.style.opacity = '1';
  clearTimeout(t._h);
  t._h = setTimeout(()=>t.style.opacity='0', 1800);
};
