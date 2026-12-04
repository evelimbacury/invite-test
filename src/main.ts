import './style.css'

interface GiftItem {
  id: string
  category: 'joias' | 'calcados' | 'roupas' | 'papelaria'
  categoryLabel: string
  title: string
  details: string
}

const gifts: GiftItem[] = [
  { id: '1', category: 'joias', categoryLabel: 'Joias & Acessórios', title: 'Joias & Berloques', details: 'Pandora, Vivara ou Rommanel — anéis delicados, pulseiras ou berloques.' },
  { id: '2', category: 'joias', categoryLabel: 'Beleza & Make', title: 'Maquiagem', details: 'Quem Disse, Berenice? — gloss, paletas de sombras e iluminadores.' },
  { id: '3', category: 'joias', categoryLabel: 'Perfumaria', title: 'Perfumes', details: 'O Boticário — fragrâncias doces e florais.' },
  { id: '4', category: 'calcados', categoryLabel: 'Calçados', title: 'Tênis All Star (37)', details: 'Cano baixo ou alto — branco, rosa ou preto.' },
  { id: '5', category: 'calcados', categoryLabel: 'Calçados', title: 'Crocs + Jibbitz (37)', details: 'Modelo clássico branco ou preto, com pins fofos.' },
  { id: '6', category: 'calcados', categoryLabel: 'Calçados', title: 'Havaianas Slim (37)', details: 'Modelos delicados, Slim ou com glitter.' },
  { id: '7', category: 'roupas', categoryLabel: 'Vestuário', title: 'Blusas Casuais (M/G)', details: 'Preta, rosa claro, azul ou marrom.' },
  { id: '8', category: 'roupas', categoryLabel: 'Vestuário', title: 'Moletom (M/G)', details: 'Modelagem estilosa — preto, rosa ou azul.' },
  { id: '9', category: 'roupas', categoryLabel: 'Vestuário', title: 'Calça Estilosa', details: 'Wide leg, alfaiataria jovem ou jeans comfy.' },
  { id: '10', category: 'papelaria', categoryLabel: 'Papelaria & Arte', title: 'Lápis & Canetinhas', details: 'Faber-Castell, brush pens ou estojos especiais.' },
  { id: '11', category: 'papelaria', categoryLabel: 'Mangás & Leitura', title: 'Mangás Especiais', details: 'Sailor Moon, Spy x Family, Little Witch Academia.' },
]

const categories = [
  { key: 'all', label: 'Todos' },
  { key: 'joias', label: 'Joias & Beleza' },
  { key: 'calcados', label: 'Calçados' },
  { key: 'roupas', label: 'Roupas' },
  { key: 'papelaria', label: 'Papelaria' },
]

const app = document.querySelector<HTMLDivElement>('#app')!

app.innerHTML = `
  <main>
    <section class="cover-page" id="inicio" aria-labelledby="heroTitle">
      <div class="cover-frame" aria-hidden="true"></div>
      <div class="moon-orbit" aria-hidden="true"><span class="moon"></span><i class="spark spark-one">✦</i><i class="spark spark-two">✧</i></div>
      <div class="cover-content">
        <p class="eyebrow">UM CONVITE PARA UMA NOITE ESPECIAL</p>
        <span class="cover-rule" aria-hidden="true"></span>
        <p class="cover-pretitle">Com alegria, convido você para celebrar</p>
        <h1 id="heroTitle">Isabella</h1>
        <p class="cover-age"><span>15</span> anos</p>
        <p class="cover-date">08 FEVEREIRO 2027 <span>·</span> 20 HORAS</p>
        <p class="cover-venue">Buffet Excelência <span>Manaus · Amazonas</span></p>
        <div class="countdown" aria-label="Contagem regressiva">
          <div class="countdown-item"><span class="value" id="cdDays">--</span><span class="label">Dias</span></div>
          <div class="countdown-item"><span class="value" id="cdHours">--</span><span class="label">Horas</span></div>
          <div class="countdown-item"><span class="value" id="cdMins">--</span><span class="label">Minutos</span></div>
          <div class="countdown-item"><span class="value" id="cdSecs">--</span><span class="label">Segundos</span></div>
        </div>
        <div class="cover-actions">
          <a class="button button-gold" href="#presentes">Lista de presentes <span aria-hidden="true">↗</span></a>
          <a class="button button-glass" href="#confirmar">Confirmar presença <span aria-hidden="true">↗</span></a>
        </div>
        <a class="manual-link" href="#manual">Entrar no manual do convidado <span aria-hidden="true">↓</span></a>
      </div>
      <p class="cover-footer">UMA NOITE SOB O CÉU DE ISABELLA</p>
    </section>

    <section class="manual-page" id="manual" aria-labelledby="manualTitle">
      <header class="manual-header">
        <a class="wordmark" href="#inicio" aria-label="Voltar ao convite de Isabella">ISABELLA <span>· 15 ANOS</span></a>
        <nav class="manual-nav" aria-label="Navegação do manual">
          <a href="#detalhes">A celebração</a><a href="#traje">O traje</a><a href="#presentes">Presentes</a>
        </nav>
      </header>

      <div class="manual-intro">
        <p class="eyebrow">MANUAL DO CONVIDADO · 08 FEV 2027</p>
        <h2 id="manualTitle">Uma noite.<br><em>Uma lembrança para sempre.</em></h2>
        <p>Prepare-se para celebrar comigo. Aqui estão os detalhes para aproveitar cada momento da noite.</p>
      </div>

      <div class="route-label"><span>O CAMINHO ATÉ A FESTA</span><span class="route-line" aria-hidden="true"></span><span>01 — 04</span></div>
      <div class="manual-grid">
        <section class="manual-card card-wide" id="detalhes">
          <span class="card-number">01</span><p class="card-kicker">DATA & LOCAL</p><h3>Nos encontramos no baile</h3>
          <p>08 de fevereiro de 2027, às 20h<br><strong>Buffet Excelência</strong><br>Rua Rio Branco, Vieiralves / Adrianópolis<br>Manaus, AM</p>
          <div class="links-row"><a href="https://maps.google.com/?q=Buffet+Excelencia+Manaus" target="_blank" rel="noopener">Abrir no Google Maps ↗</a><a href="https://waze.com/ul?q=Buffet+Excelencia+Manaus" target="_blank" rel="noopener">Abrir no Waze ↗</a><a href="https://m.uber.com/ul" target="_blank" rel="noopener">Chamar Uber ↗</a></div>
        </section>
        <section class="manual-card card-dress" id="traje">
          <span class="card-number">02</span><p class="card-kicker">O QUE VESTIR</p><h3>Venha elegante<br>e à vontade</h3>
          <p>Traje a rigor: vestido e terno para uma noite de celebração.</p>
          <div class="reserved-note"><span class="reserved-dot" aria-hidden="true"></span><p><strong>Um pedido especial</strong><br>O azul está reservado para a Isabella e seus dançarinos. Agradecemos por escolher outra cor.</p></div>
          <p class="suggested-colors"><strong>Cores sugeridas</strong><br>Dourado · Prata · Rosa · Verde esmeralda · Marsala · Preto</p>
        </section>
        <section class="manual-card card-welcome">
          <span class="card-number">03</span><p class="card-kicker">A NOITE</p><h3>Sua presença<br>é o melhor presente</h3>
          <p>Vou ficar muito feliz em comemorar esse novo capítulo ao lado de pessoas queridas. Obrigada por fazer parte dessa noite.</p>
          <a class="text-link" href="#confirmar">Avise que você vem ↗</a>
        </section>
        <section class="manual-card card-gift" id="presentes">
          <span class="card-number">04</span><p class="card-kicker">COM CARINHO</p><h3>Lista de presentes</h3>
          <p>Se desejar me presentear, preparei algumas ideias com muito carinho.</p>
          <div class="category-filters" id="giftTabs" aria-label="Filtrar presentes"></div>
          <ul class="gift-list" id="giftList"></ul>
          <div class="pix-section"><div><p class="card-kicker">PRESENTE VIRTUAL</p><p>Pix: <strong id="pixKeyText">isabella15anos@pix.com.br</strong></p></div><button type="button" id="copyPixBtn" class="button button-gold">Copiar chave</button></div>
        </section>
        <section class="manual-card card-rsvp" id="confirmar">
          <span class="card-number">05</span><p class="card-kicker">ATÉ BREVE?</p><h3>Confirme sua presença</h3>
          <p>Vou adorar ter você comigo. Envie sua confirmação pelo WhatsApp.</p>
          <form id="rsvpForm">
            <div class="form-group"><label for="guestName">Seu nome completo</label><input type="text" id="guestName" required placeholder="Como devemos identificar você?" /></div>
            <div class="form-group"><label for="guestCount">Quantas pessoas irão?</label><select id="guestCount"><option value="1">1 pessoa</option><option value="2">2 pessoas</option><option value="3">3 pessoas</option><option value="4">4 pessoas</option></select></div>
            <div class="form-group"><label for="guestMsg">Uma mensagem (opcional)</label><input type="text" id="guestMsg" placeholder="Escreva uma mensagem para Isabella" /></div>
            <button type="submit" class="button button-gold">Confirmar pelo WhatsApp ↗</button>
          </form>
        </section>
      </div>
      <footer class="manual-footer"><span>ISABELLA · 15 ANOS</span><a href="#inicio">Voltar ao convite ↑</a><span>08 FEV 2027 · MANAUS</span></footer>
    </section>
  </main>
  <div class="toast" id="toast" role="status" aria-live="polite"></div>
`

function initCountdown() {
  const target = new Date('2027-02-08T20:00:00-04:00').getTime()
  function tick() {
    const diff = target - Date.now()
    const values = diff <= 0 ? [0, 0, 0, 0] : [Math.floor(diff / 86400000), Math.floor((diff % 86400000) / 3600000), Math.floor((diff % 3600000) / 60000), Math.floor((diff % 60000) / 1000)]
    ;['cdDays', 'cdHours', 'cdMins', 'cdSecs'].forEach((id, index) => {
      const el = document.getElementById(id)
      if (el) el.textContent = String(values[index]).padStart(2, '0')
    })
  }
  tick()
  setInterval(tick, 1000)
}
initCountdown()

function showToast(msg: string) {
  const toast = document.getElementById('toast')
  if (!toast) return
  toast.textContent = msg
  toast.classList.add('show')
  setTimeout(() => toast.classList.remove('show'), 2500)
}

const tabsContainer = document.getElementById('giftTabs')!
tabsContainer.innerHTML = categories.map(category => `<button type="button" class="tab-btn${category.key === 'all' ? ' active' : ''}" data-filter="${category.key}" aria-pressed="${category.key === 'all'}">${category.label}</button>`).join('')

function renderGifts(filter: string) {
  const list = document.getElementById('giftList')!
  const filtered = filter === 'all' ? gifts : gifts.filter(gift => gift.category === filter)
  list.innerHTML = filtered.map(item => `<li><strong>${item.title}</strong><span>${item.categoryLabel} · ${item.details}</span></li>`).join('')
}
renderGifts('all')

tabsContainer.addEventListener('click', event => {
  const button = (event.target as HTMLElement).closest<HTMLButtonElement>('.tab-btn')
  if (!button) return
  tabsContainer.querySelectorAll('.tab-btn').forEach(tab => {
    tab.classList.remove('active')
    tab.setAttribute('aria-pressed', 'false')
  })
  button.classList.add('active')
  button.setAttribute('aria-pressed', 'true')
  renderGifts(button.dataset.filter || 'all')
})

document.getElementById('copyPixBtn')?.addEventListener('click', () => {
  const key = document.getElementById('pixKeyText')?.textContent || ''
  navigator.clipboard.writeText(key).then(() => showToast('Chave Pix copiada!')).catch(() => showToast('Não foi possível copiar. Chave: ' + key))
})

document.getElementById('rsvpForm')?.addEventListener('submit', event => {
  event.preventDefault()
  const name = (document.getElementById('guestName') as HTMLInputElement).value.trim()
  const count = (document.getElementById('guestCount') as HTMLSelectElement).value
  const message = (document.getElementById('guestMsg') as HTMLInputElement).value.trim()
  const phone = '5592999999999'
  const text = encodeURIComponent(`Confirmação de Presença — 15 Anos da Isabella\n\nNome: ${name}\nPessoas: ${count}\n${message ? `Mensagem: "${message}"\n\n` : '\n'}Presença confirmada para o evento no Buffet Excelência.`)
  window.open(`https://api.whatsapp.com/send?phone=${phone}&text=${text}`, '_blank', 'noopener')
})
