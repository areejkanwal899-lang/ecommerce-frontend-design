// Page renderers — runs on DOMContentLoaded
document.addEventListener('DOMContentLoaded', function(){
  const P = window.PRODUCTS || [];
  const page = document.body.dataset.page;

  // ===== INDEX: recommended grid =====
  const recGrid = document.getElementById('recommendedGrid');
  if(recGrid){
    recGrid.innerHTML = P.map(p=>`
      <a class="product-card" href="product-details.html?id=${p.id}" style="text-decoration:none;color:inherit;display:block">
        <img src="${p.image}" alt="${p.name}" style="background:#f7f8fa">
        <div class="price">$${p.price.toFixed(2)}</div>
        <div class="desc">${p.name}</div>
      </a>
    `).join('');
  }

  // ===== INDEX: deals strip (first 5) =====
  const dealsStrip = document.getElementById('dealsStrip');
  if(dealsStrip){
    dealsStrip.innerHTML = P.slice(0,5).map((p,i)=>`
      <a class="deal-item" href="product-details.html?id=${p.id}" style="text-decoration:none;color:inherit">
        <img src="${p.image}" alt="${p.name}">
        <p>${p.name.split(' ').slice(0,2).join(' ')}</p>
        <span class="badge">-${[25,15,40,25,30][i]}%</span>
      </a>
    `).join('');
  }

  // ===== LISTING (rows) =====
  const list = document.getElementById('productList');
  if(list){
    list.innerHTML = P.map(p=>`
      <div class="product-row">
        <a class="thumb" href="product-details.html?id=${p.id}"><img src="${p.image}" alt="${p.name}"></a>
        <div>
          <h3><a href="product-details.html?id=${p.id}" style="color:inherit;text-decoration:none">${p.name}</a></h3>
          <div class="pricing">$${p.price.toFixed(2)} ${p.oldPrice?`<s>$${p.oldPrice.toFixed(2)}</s>`:''}</div>
          <div class="meta"><span class="stars">★★★★★</span> ${p.rating} • ${p.orders} orders • <span class="free">Free Shipping</span></div>
          <p class="desc">${p.desc}</p>
          <div style="display:flex;gap:10px;margin-top:8px">
            <a class="view" href="product-details.html?id=${p.id}">View details</a>
            <button class="btn-primary" style="padding:6px 14px;font-size:13px" data-add="${p.id}">Add to cart</button>
          </div>
        </div>
        <div class="heart">♡</div>
      </div>
    `).join('');
  }

  // ===== LISTING (grid) =====
  const grid = document.getElementById('productGrid');
  if(grid){
    grid.innerHTML = P.map(p=>`
      <div class="grid-card">
        <a href="product-details.html?id=${p.id}" class="thumb"><img src="${p.image}" alt="${p.name}"></a>
        <div class="pricing">$${p.price.toFixed(2)} ${p.oldPrice?`<s>$${p.oldPrice.toFixed(2)}</s>`:''}</div>
        <div class="meta"><span class="stars">★★★★★</span> ${p.rating} • ${p.orders} orders</div>
        <p class="desc"><a href="product-details.html?id=${p.id}" style="color:inherit;text-decoration:none">${p.name}</a></p>
        <button class="btn-primary" style="padding:6px 14px;font-size:13px;margin-top:6px" data-add="${p.id}">Add to cart</button>
      </div>
    `).join('');
  }

  // ===== DETAILS =====
  if(page === 'details'){
    const id = parseInt(new URLSearchParams(location.search).get('id')||'1', 10);
    const p = P.find(x=>x.id===id) || P[0];
    document.title = p.name + ' — Brand';
    const set = (sel, val) => { const e=document.querySelector(sel); if(e) e.innerHTML = val; };
    set('#dMainImg', `<img src="${p.image}" alt="${p.name}">`);
    set('#dThumbs', [0,1,2,3,4,5].map(i=>`<div class="thumb${i===0?' active':''}" onclick="document.querySelector('#dMainImg img').src='${p.image}'"><img src="${p.image}"></div>`).join(''));
    set('#dName', p.name);
    set('#dPrice', `$${p.price.toFixed(2)}`);
    set('#dDesc', p.desc);
    set('#dSeller', p.seller);
    set('#dCategory', p.category);
    set('#dRating', `${p.rating} • ${p.orders} sold`);
    const addBtn = document.getElementById('dAddBtn');
    if(addBtn) addBtn.dataset.add = p.id;
    // You may like
    const yml = document.getElementById('youMay');
    if(yml){
      yml.innerHTML = P.filter(x=>x.id!==p.id).slice(0,5).map(x=>`
        <a class="you-may-item" href="product-details.html?id=${x.id}" style="text-decoration:none;color:inherit">
          <img src="${x.image}"><div><p>${x.name}</p><p class="p" style="color:var(--blue)">$${x.price.toFixed(2)}</p></div>
        </a>
      `).join('');
    }
    const rel = document.getElementById('relatedGrid');
    if(rel){
      rel.innerHTML = P.filter(x=>x.id!==p.id).slice(0,6).map(x=>`
        <a class="item" href="product-details.html?id=${x.id}" style="text-decoration:none;color:inherit">
          <img src="${x.image}"><p>${x.name}</p><p class="p">$${x.price.toFixed(2)}</p>
        </a>
      `).join('');
    }
  }

  // ===== CART =====
  if(page === 'cart') renderCart();

  // ===== Add to cart click delegation =====
  document.addEventListener('click', function(e){
    const btn = e.target.closest('[data-add]');
    if(!btn) return;
    e.preventDefault();
    const id = parseInt(btn.dataset.add, 10);
    const qtyInput = document.getElementById('dQty');
    const qty = qtyInput ? parseInt(qtyInput.value||'1',10) : 1;
    window.Cart.add(id, qty);
    const p = (window.PRODUCTS||[]).find(x=>x.id===id);
    window.showToast(`✓ ${p?p.name:'Item'} added to cart`);
  });
});

function renderCart(){
  const P = window.PRODUCTS || [];
  const items = window.Cart.items();
  const list = document.getElementById('cartItems');
  const head = document.getElementById('cartHead');
  const empty = document.getElementById('cartEmpty');
  if(head) head.textContent = `My cart (${items.length})`;
  if(items.length === 0){
    if(list) list.innerHTML = '';
    if(empty) empty.style.display = 'block';
    document.querySelectorAll('[data-cart-summary]').forEach(el=>el.style.display='none');
  } else {
    if(empty) empty.style.display = 'none';
    document.querySelectorAll('[data-cart-summary]').forEach(el=>el.style.display='');
    if(list){
      list.innerHTML = items.map(p=>`
        <div class="cart-item">
          <img src="${p.image}" alt="${p.name}">
          <div>
            <h4><a href="product-details.html?id=${p.id}" style="color:inherit;text-decoration:none">${p.name}</a></h4>
            <div class="props">Category: ${p.category}</div>
            <div class="seller">Seller: ${p.seller}</div>
            <div class="actions"><a class="remove" data-remove="${p.id}">Remove</a><a class="save">Save for later</a></div>
          </div>
          <div class="right">
            <div class="price">$${(p.price*p.qty).toFixed(2)}</div>
            <select class="qty-select" data-qty="${p.id}">
              ${[1,2,3,4,5,6,7,8,9,10].map(n=>`<option value="${n}" ${n===p.qty?'selected':''}>Qty: ${n}</option>`).join('')}
            </select>
          </div>
        </div>
      `).join('');
    }
    // Summary
    const sub = window.Cart.subtotal();
    const disc = sub > 100 ? 60 : 0;
    const tax = +(sub * 0.01).toFixed(2);
    const total = sub - disc + tax;
    const setT = (id, v) => { const e=document.getElementById(id); if(e) e.textContent = v; };
    setT('sumSub', `$${sub.toFixed(2)}`);
    setT('sumDisc', `- $${disc.toFixed(2)}`);
    setT('sumTax', `+ $${tax.toFixed(2)}`);
    setT('sumTotal', `$${total.toFixed(2)}`);
  }
}

document.addEventListener('click', function(e){
  const rm = e.target.closest('[data-remove]');
  if(rm){ e.preventDefault(); window.Cart.remove(parseInt(rm.dataset.remove,10)); renderCart(); window.showToast('Removed from cart'); }
  const ra = e.target.closest('.remove-all');
  if(ra){ if(confirm('Remove all items?')){ window.Cart.clear(); renderCart(); } }
  const co = e.target.closest('.checkout');
  if(co){ e.preventDefault();
    if(window.Cart.count()===0){ window.showToast('Your cart is empty'); return; }
    const u = JSON.parse(localStorage.getItem('currentUser')||'null');
    if(!u){ window.showToast('Please sign in to checkout'); setTimeout(()=>location.href='login.html', 900); return; }
    const items = window.Cart.items();
    const total = window.Cart.subtotal().toFixed(2);
    const orderId = 'ORD-' + Date.now();
    const itemLines = items.map(it=>it.name+' x'+it.qty+' - $'+(it.price*it.qty).toFixed(2)).join('\n');
    // Send notification email via FormSubmit (free, no signup)
    try{
      fetch('https://formsubmit.co/ajax/' + encodeURIComponent(u.email), {
        method:'POST',
        headers:{'Content-Type':'application/json','Accept':'application/json'},
        body: JSON.stringify({
          _subject: 'Order Confirmation - ' + orderId,
          name: u.name || '',
          email: u.email,
          order_id: orderId,
          items: itemLines,
          total: '$' + total,
          message: 'Thank you for shopping with Brand! Your order has been received.'
        })
      }).catch(function(){});
    }catch(_){}
    // Also open user's mail client as fallback
    var subject = encodeURIComponent('Your Brand Order ' + orderId);
    var body = encodeURIComponent('Hi ' + (u.name||u.email) + ',\n\nThank you for your order!\n\nOrder ID: ' + orderId + '\n\nItems:\n' + itemLines + '\n\nTotal: $' + total + '\n\nYour items will be shipped soon.\n\n- Brand Team');
    window.open('mailto:' + u.email + '?subject=' + subject + '&body=' + body, '_blank');
    // Save order history
    var orders = JSON.parse(localStorage.getItem('orders')||'[]');
    orders.push({id:orderId, email:u.email, items:items, total:total, date:new Date().toISOString()});
    localStorage.setItem('orders', JSON.stringify(orders));
    window.Cart.clear(); renderCart();
    alert('\u2713 Order placed successfully!\nOrder ID: ' + orderId + '\nA confirmation email has been sent to ' + u.email + '.\n(First time using this email? Check your inbox to confirm with FormSubmit.)');
  }
});
document.addEventListener('change', function(e){
  const q = e.target.closest('[data-qty]');
  if(q){ window.Cart.setQty(parseInt(q.dataset.qty,10), parseInt(q.value,10)); renderCart(); }
});
