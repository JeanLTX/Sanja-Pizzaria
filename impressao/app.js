(() => {
  'use strict';

  const config = window.SUPABASE_CONFIG || {};
  const supabaseApi = window.supabase;
  const $ = (id) => document.getElementById(id);
  const DEFAULT_SETTINGS = {
    autoPrint: false,
    testMode: true,
    printLayout: {
      paperWidthMm: 80, columns: 48, fontSizePt: 10, leftMargin: 0,
      topPadding: 0, bottomPadding: 2, lineSpacing: 0, headerAlignment: 'center',
      showPhone: true, showAddress: true, showRegion: true, showPayment: true, showNotes: true
    }
  };
  const state = {
    client: null,
    jobs: [],
    overview: null,
    settings: JSON.parse(JSON.stringify(DEFAULT_SETTINGS)),
    hasRemoteSettings: false,
    queueFilter: 'all',
    historyFilter: 'all',
    activeTab: 'queue',
    loading: false,
    deferredInstallPrompt: null,
    selectedInstallPlatform: 'ios',
    toastTimer: null
  };

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, (char) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[char]));
  }

  function money(value) {
    return Number(value || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  function dateTime(value) {
    if (!value) return 'Horário indisponível';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return 'Horário indisponível';
    return date.toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
  }

  function statusInfo(status) {
    return ({
      pending: ['pending', 'Pendente'],
      printing: ['printing', 'Imprimindo'],
      printed: ['printed', 'Impresso'],
      failed: ['failed', 'Falha'],
      cancelled: ['cancelled', 'Cancelado']
    }[status] || ['cancelled', 'Indefinido']);
  }

  function orderType(value) {
    return ({ delivery: 'Entrega', pickup: 'Retirada', local: 'Mesa' }[value] || 'Pedido');
  }

  function toast(message) {
    const element = $('toast');
    element.textContent = message;
    element.classList.add('is-visible');
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => element.classList.remove('is-visible'), 3400);
  }

  function feedback(id, message, type) {
    const element = $(id);
    element.textContent = message || '';
    element.classList.toggle('is-error', type === 'error');
    element.classList.toggle('is-success', type === 'success');
  }

  function showLogin(message) {
    $('loginScreen').hidden = false;
    $('appShell').hidden = true;
    if (message) feedback('loginFeedback', message, 'error');
  }

  function showApp() {
    $('loginScreen').hidden = true;
    $('appShell').hidden = false;
  }

  function getClient() {
    if (!config.url || !config.publishableKey || !config.establishmentId) {
      throw new Error('A configuração do Supabase está incompleta.');
    }
    if (typeof supabaseApi?.createClient !== 'function') {
      throw new Error('Não foi possível carregar o serviço de autenticação. Atualize a página.');
    }
    if (!state.client) {
      state.client = supabaseApi.createClient(config.url, config.publishableKey, {
        auth: {
          autoRefreshToken: true,
          persistSession: true,
          detectSessionInUrl: false,
          storageKey: 'sanja-manual-panel-auth'
        }
      });
    }
    return state.client;
  }

  async function verifyAccess() {
    const client = getClient();
    const { data: sessionData, error: sessionError } = await client.auth.getSession();
    if (sessionError) throw sessionError;
    if (!sessionData.session) return false;

    const { data, error } = await client.rpc('has_manual_panel_access', {
      p_establishment_id: config.establishmentId
    });
    if (error) throw error;
    if (data !== true) {
      await client.auth.signOut();
      throw new Error('Esta conta ainda não tem permissão para acessar a impressão.');
    }
    return true;
  }

  async function rpc(name, args) {
    const { data, error } = await getClient().rpc(name, args || {});
    if (error) throw error;
    return data;
  }

  async function signIn(event) {
    event.preventDefault();
    feedback('loginFeedback', '');
    const username = $('loginUsername').value.trim().toLocaleLowerCase('pt-BR');
    if (username !== 'sanja') {
      feedback('loginFeedback', 'Usuário ou senha incorretos.', 'error');
      $('loginPassword').focus();
      return;
    }

    const button = $('loginButton');
    button.disabled = true;
    button.textContent = 'Verificando acesso…';
    try {
      const { error } = await getClient().auth.signInWithPassword({
        email: 'sanja-panel-login@example.com',
        password: $('loginPassword').value
      });
      if (error) throw error;
      if (!(await verifyAccess())) throw new Error('Não foi possível validar o acesso.');
      $('loginPassword').value = '';
      feedback('loginFeedback', '');
      showApp();
      await loadData();
    } catch (error) {
      feedback('loginFeedback', error.message?.includes('permissão')
        ? error.message
        : 'Não foi possível entrar. Confira o usuário e a senha.', 'error');
    } finally {
      button.disabled = false;
      button.textContent = 'Entrar no sistema';
    }
  }

  async function restoreSession() {
    try {
      if (await verifyAccess()) {
        showApp();
        await loadData();
      } else {
        showLogin();
      }
    } catch (error) {
      showLogin(error.message || 'Não foi possível validar sua sessão.');
    }
  }

  async function loadData(options) {
    if (state.loading) return;
    state.loading = true;
    if (!options?.silent) $('refreshButton').disabled = true;
    try {
      const results = await Promise.all([
        rpc('manager_get_print_overview'),
        rpc('manager_list_print_jobs', { p_limit: 60 }),
        rpc('manager_get_print_settings')
      ]);
      state.overview = results[0] || null;
      state.jobs = Array.isArray(results[1]) ? results[1] : [];
      if (results[2]) {
        state.settings = {
          autoPrint: results[2].autoPrint !== false,
          testMode: results[2].testMode === true,
          printLayout: { ...DEFAULT_SETTINGS.printLayout, ...(results[2].printLayout || {}) }
        };
        state.hasRemoteSettings = true;
      } else {
        state.settings = JSON.parse(JSON.stringify(DEFAULT_SETTINGS));
        state.hasRemoteSettings = false;
      }
      renderAll();
    } catch (error) {
      if (!options?.silent) toast(error.message || 'Não foi possível atualizar os dados.');
      if (/JWT|token|sessão|session/i.test(error.message || '')) {
        await getClient().auth.signOut();
        showLogin('Sua sessão expirou. Entre novamente.');
      }
    } finally {
      state.loading = false;
      $('refreshButton').disabled = false;
    }
  }

  function renderConnection() {
    const bridge = state.overview?.bridge;
    const status = bridge?.status || 'offline';
    const online = status === 'online';
    const disabled = status === 'disabled';
    const pill = $('connectionPill');
    pill.className = 'connection-pill ' + (online ? 'is-online' : (disabled ? 'is-disabled' : 'is-offline'));
    $('connectionText').textContent = online ? 'Bridge online' : (disabled ? 'Bridge desativada' : 'Bridge offline');

    const lastSeen = bridge?.lastSeenAt ? 'Último contato: ' + dateTime(bridge.lastSeenAt) : 'Nenhum contato registrado.';
    const title = online ? 'Computador conectado' : (disabled ? 'Computador desativado' : 'Computador desconectado');
    const detail = online
      ? 'A fila e as configurações podem ser sincronizadas.'
      : (disabled ? 'A bridge foi desativada. Reative-a para voltar a imprimir.' : 'As reimpressões ficam na fila até o computador voltar a ficar online.');
    $('bridgeSummary').className = 'status-strip ' + (online ? 'is-online' : 'is-offline');
    $('bridgeSummary').innerHTML = '<span class="status-mark"></span><div><strong>' + title + '</strong><span>' + escapeHtml(detail + ' ' + lastSeen) + '</span></div>';
    $('systemBridge').className = 'status-strip system-bridge ' + (online ? 'is-online' : 'is-offline');
    $('systemBridge').innerHTML = '<span class="status-mark"></span><div><strong>' + title + '</strong><span>' + escapeHtml((bridge?.deviceName || 'Computador da Sanja') + ' · ' + lastSeen) + '</span></div>';

    $('establishmentName').textContent = state.overview?.establishmentName || 'Sanja Pizzaria';
    const printer = state.overview?.printer;
    $('printerName').textContent = printer?.name || 'Nenhuma impressora cadastrada';
    $('printerDescription').textContent = printer?.active === false
      ? 'Impressora desativada no sistema.'
      : (online ? 'Associada ao computador conectado.' : 'A impressora depende do computador para receber trabalhos.');
  }

  function jobCard(job) {
    const status = statusInfo(job.status);
    const canReprint = job.status === 'printed' || job.status === 'failed';
    const items = Array.isArray(job.items) ? job.items : [];
    const itemMarkup = items.length
      ? items.map((item) => '<div class="job-item"><span>' + escapeHtml(item.quantity) + '× ' + escapeHtml(item.product_name) + '</span><span>' + money(Number(item.unit_price) * Number(item.quantity)) + '</span></div>').join('')
      : '<div class="job-item"><span>Itens não disponíveis</span></div>';
    const action = canReprint
      ? '<button class="job-action" type="button" data-reprint="' + escapeHtml(job.job_id) + '">Reimprimir</button>'
      : '<span class="job-time">' + (job.status === 'pending' ? 'Aguardando computador' : status[1]) + '</span>';

    return '<article class="job-card">' +
      '<div class="job-card-head"><div><div class="job-number">Pedido #' + escapeHtml(job.order_number || '—') + '</div><div class="job-time">' + dateTime(job.order_created_at || job.created_at) + ' · ' + orderType(job.order_type) + '</div></div><span class="job-status ' + status[0] + '">' + status[1] + '</span></div>' +
      '<div class="job-card-body"><div class="job-customer">' + escapeHtml(job.customer_name || 'Cliente') + '</div><div class="job-phone">' + escapeHtml(job.customer_phone || '') + '</div><div class="job-items">' + itemMarkup + '</div></div>' +
      '<div class="job-card-foot"><div class="job-total">Total<strong>' + money(job.total) + '</strong></div>' + action + '</div>' +
      '</article>';
  }

  function renderQueue() {
    const jobs = state.jobs.filter((job) => state.queueFilter === 'all' || job.status === state.queueFilter);
    $('queueCount').textContent = jobs.length + (jobs.length === 1 ? ' pedido' : ' pedidos');
    $('queueList').innerHTML = jobs.length
      ? jobs.map(jobCard).join('')
      : '<div class="empty-state"><strong>Nenhum pedido nesta fila</strong><p>Quando houver pedidos com esse status, eles aparecerão aqui.</p></div>';
    bindReprintButtons('queueList');
  }

  function renderHistory() {
    const historyJobs = state.jobs.filter((job) => ['printed', 'failed', 'cancelled'].includes(job.status));
    const jobs = historyJobs.filter((job) => state.historyFilter === 'all' || job.status === state.historyFilter);
    $('historyCount').textContent = jobs.length + (jobs.length === 1 ? ' registro' : ' registros');
    $('historyList').innerHTML = jobs.length
      ? jobs.map(jobCard).join('')
      : '<div class="empty-state"><strong>Seu histórico está vazio</strong><p>Impressões concluídas e tentativas com falha aparecerão aqui.</p></div>';
    bindReprintButtons('historyList');
  }

  function bindReprintButtons(containerId) {
    $(containerId).querySelectorAll('[data-reprint]').forEach((button) => {
      button.addEventListener('click', () => requestReprint(button.dataset.reprint, button));
    });
  }

  async function requestReprint(jobId, button) {
    if (!window.confirm('Adicionar uma nova cópia deste pedido à fila de impressão?')) return;
    button.disabled = true;
    button.textContent = 'Solicitando…';
    try {
      await rpc('manager_request_reprint', { p_job_id: jobId });
      toast(state.settings.autoPrint
        ? 'Reimpressão adicionada à fila.'
        : 'Reimpressão na fila. Ative a impressão automática ou imprima pelo computador.');
      await loadData({ silent: true });
    } catch (error) {
      toast(error.message || 'Não foi possível solicitar a reimpressão.');
      button.disabled = false;
      button.textContent = 'Reimprimir';
    }
  }

  function clamp(value, min, max, fallback) {
    const number = Number(value);
    return Number.isFinite(number) ? Math.max(min, Math.min(max, number)) : fallback;
  }

  function getLayoutFromForm() {
    return {
      paperWidthMm: Number($('paperWidth').value) === 58 ? 58 : 80,
      columns: clamp($('columns').value, 24, 64, 48),
      fontSizePt: clamp($('fontSize').value, 8, 16, 10),
      leftMargin: clamp($('leftMargin').value, 0, 20, 0),
      topPadding: clamp($('topPadding').value, 0, 20, 0),
      bottomPadding: clamp($('bottomPadding').value, 0, 10, 2),
      lineSpacing: clamp($('lineSpacing').value, 0, 3, 0),
      headerAlignment: $('headerAlignment').value,
      showPhone: $('showPhone').checked,
      showAddress: $('showAddress').checked,
      showRegion: $('showRegion').checked,
      showPayment: $('showPayment').checked,
      showNotes: $('showNotes').checked
    };
  }

  function renderLabelPreview() {
    const layout = getLayoutFromForm();
    const columns = layout.columns;
    const rows = [
      '================================',
      'SANJA PIZZARIA',
      '          NOVO PEDIDO',
      '================================',
      'Pedido: #EXEMPLO',
      'Cliente: Cliente de exemplo',
      ...(layout.showPhone ? ['Telefone: (00) 00000-0000'] : []),
      '--------------------------------',
      '2x Pizza de exemplo',
      '  Grande · Catupiry',
      '  Valor: R$ 79,80',
      '',
      '--------------------------------',
      'Subtotal: R$ 79,80',
      'Entrega: R$ 5,00',
      'TOTAL: R$ 84,80',
      '--------------------------------',
      ...(layout.showRegion ? ['Região: Centro'] : []),
      ...(layout.showAddress ? ['Endereço: Rua de exemplo, 123'] : []),
      ...(layout.showPayment ? ['Pagamento: Pix'] : []),
      ...(layout.showNotes ? ['Obs: Sem cebola'] : []),
      '================================'
    ];
    const output = [];
    rows.forEach((row) => {
      if (!row) { output.push(''); return; }
      if (row.includes('====') || row.includes('----')) { output.push('-'.repeat(columns)); return; }
      let remaining = row;
      while (remaining.length > columns) {
        let cut = remaining.lastIndexOf(' ', columns);
        if (cut < 8) cut = columns;
        output.push(remaining.slice(0, cut));
        remaining = remaining.slice(cut).trim();
      }
      output.push(remaining);
    });
    $('labelPreview').textContent = output.join('\n');
    $('labelPreview').style.width = layout.paperWidthMm === 58 ? 'min(100%, 290px)' : 'min(100%, 360px)';
    $('labelPreview').style.fontSize = (layout.fontSizePt * 1.2) + 'px';
    $('labelPreview').style.paddingTop = (layout.topPadding * 2) + 'px';
    $('labelPreview').style.paddingBottom = (layout.bottomPadding * 2) + 'px';
    $('labelPreview').style.paddingLeft = (layout.leftMargin * 2) + 'px';
    $('labelPreview').style.lineHeight = String(1.2 + layout.lineSpacing * 0.12);
  }

  function syncSettingsForm() {
    const settings = state.settings;
    const layout = settings.printLayout || DEFAULT_SETTINGS.printLayout;
    $('paperWidth').value = String(layout.paperWidthMm || 80);
    $('columns').value = layout.columns || 48;
    $('fontSize').value = String(layout.fontSizePt || 10);
    $('leftMargin').value = layout.leftMargin || 0;
    $('topPadding').value = layout.topPadding || 0;
    $('bottomPadding').value = layout.bottomPadding ?? 2;
    $('lineSpacing').value = String(layout.lineSpacing || 0);
    $('headerAlignment').value = layout.headerAlignment || 'center';
    $('showPhone').checked = layout.showPhone !== false;
    $('showAddress').checked = layout.showAddress !== false;
    $('showRegion').checked = layout.showRegion !== false;
    $('showPayment').checked = layout.showPayment !== false;
    $('showNotes').checked = layout.showNotes !== false;
    $('autoPrint').checked = settings.autoPrint === true;
    $('testMode').checked = settings.testMode === true;
    $('labelSyncNote').hidden = state.hasRemoteSettings;
    $('systemSyncNote').hidden = state.hasRemoteSettings;
    renderLabelPreview();
  }

  async function saveSettings(kind) {
    const button = kind === 'label' ? $('saveLabelButton') : $('saveSystemButton');
    const feedbackId = kind === 'label' ? 'labelFeedback' : 'systemFeedback';
    button.disabled = true;
    button.textContent = 'Salvando…';
    feedback(feedbackId, '');
    try {
      const payload = {
        autoPrint: $('autoPrint').checked,
        testMode: $('testMode').checked,
        printLayout: getLayoutFromForm()
      };
      const result = await rpc('manager_save_print_settings', { p_settings: payload });
      state.settings = {
        autoPrint: result.autoPrint === true,
        testMode: result.testMode === true,
        printLayout: { ...DEFAULT_SETTINGS.printLayout, ...(result.printLayout || {}) }
      };
      state.hasRemoteSettings = true;
      syncSettingsForm();
      feedback(feedbackId, 'Salvo. O computador aplicará as alterações na próxima sincronização.', 'success');
      toast('Preferências atualizadas.');
    } catch (error) {
      feedback(feedbackId, error.message || 'Não foi possível salvar as preferências.', 'error');
    } finally {
      button.disabled = false;
      button.textContent = kind === 'label' ? 'Salvar formato da etiqueta' : 'Salvar preferências';
    }
  }

  function renderAll() {
    renderConnection();
    renderQueue();
    renderHistory();
    syncSettingsForm();
  }

  function isStandaloneApp() {
    return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  }

  function detectInstallPlatform() {
    const userAgent = navigator.userAgent || '';
    const isIPadOS = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
    if (/iPhone|iPad|iPod/i.test(userAgent) || isIPadOS) return 'ios';
    if (/Android/i.test(userAgent)) return 'android';
    return 'ios';
  }

  function updateInstallPromptButton() {
    $('installPromptButton').hidden = state.selectedInstallPlatform !== 'android' || !state.deferredInstallPrompt;
  }

  function selectInstallPlatform(platform) {
    state.selectedInstallPlatform = platform;

    document.querySelectorAll('[data-install-platform]').forEach((button) => {
      const isActive = button.dataset.installPlatform === platform;
      button.classList.toggle('is-active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    });

    $('installInstructionsIos').hidden = platform !== 'ios';
    $('installInstructionsAndroid').hidden = platform !== 'android';
    updateInstallPromptButton();
  }

  function setupInstallGuide() {
    if (isStandaloneApp()) {
      $('installGuide').hidden = true;
      return;
    }

    selectInstallPlatform(detectInstallPlatform());

    document.querySelectorAll('[data-install-platform]').forEach((button) => {
      button.addEventListener('click', () => selectInstallPlatform(button.dataset.installPlatform));
    });

    window.addEventListener('beforeinstallprompt', (event) => {
      event.preventDefault();
      state.deferredInstallPrompt = event;
      updateInstallPromptButton();
    });

    window.addEventListener('appinstalled', () => {
      state.deferredInstallPrompt = null;
      updateInstallPromptButton();
      $('installFeedback').textContent = 'Aplicativo instalado. Agora você pode abrir pelo ícone Impressão na tela inicial.';
      $('installFeedback').hidden = false;
    });

    $('installPromptButton').addEventListener('click', async () => {
      const installEvent = state.deferredInstallPrompt;
      if (!installEvent) return;

      const button = $('installPromptButton');
      button.disabled = true;
      button.textContent = 'Abrindo instalação…';

      try {
        await installEvent.prompt();
        const choice = await installEvent.userChoice;
        $('installFeedback').textContent = choice?.outcome === 'accepted'
          ? 'Instalação confirmada. Procure o ícone Impressão na tela inicial.'
          : 'A instalação não foi concluída. Você ainda pode seguir os passos acima pelo menu do Chrome.';
        $('installFeedback').hidden = false;
      } catch {
        $('installFeedback').textContent = 'Não foi possível abrir a instalação automática. Use o menu de três pontinhos do Chrome.';
        $('installFeedback').hidden = false;
      } finally {
        state.deferredInstallPrompt = null;
        button.disabled = false;
        button.textContent = 'Instalar aplicativo';
        updateInstallPromptButton();
      }
    });
  }

  function selectTab(tab) {
    state.activeTab = tab;
    document.querySelectorAll('.tab-panel').forEach((panel) => {
      panel.classList.toggle('is-active', panel.id === 'tab-' + tab);
    });
    document.querySelectorAll('.nav-item').forEach((button) => {
      const active = button.dataset.tab === tab;
      button.classList.toggle('is-active', active);
      if (active) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    });
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }

  function bindEvents() {
    setupInstallGuide();
    $('loginForm').addEventListener('submit', signIn);
    $('refreshButton').addEventListener('click', () => loadData());
    $('logoutButton').addEventListener('click', async () => {
      await getClient().auth.signOut();
      showLogin();
      toast('Sessão encerrada.');
    });
    document.querySelectorAll('.nav-item').forEach((button) => {
      button.addEventListener('click', () => selectTab(button.dataset.tab));
    });
    document.querySelectorAll('.filter-button').forEach((button) => {
      button.addEventListener('click', () => {
        state.queueFilter = button.dataset.filter;
        document.querySelectorAll('.filter-button').forEach((item) => item.classList.toggle('is-active', item === button));
        renderQueue();
      });
    });
    document.querySelectorAll('.history-filter').forEach((button) => {
      button.addEventListener('click', () => {
        state.historyFilter = button.dataset.filter;
        document.querySelectorAll('.history-filter').forEach((item) => item.classList.toggle('is-active', item === button));
        renderHistory();
      });
    });
    $('saveLabelButton').addEventListener('click', () => saveSettings('label'));
    $('saveSystemButton').addEventListener('click', () => saveSettings('system'));
    ['paperWidth', 'columns', 'fontSize', 'leftMargin', 'topPadding', 'bottomPadding', 'lineSpacing', 'headerAlignment', 'showPhone', 'showAddress', 'showRegion', 'showPayment', 'showNotes'].forEach((id) => {
      $(id).addEventListener('input', renderLabelPreview);
      $(id).addEventListener('change', renderLabelPreview);
    });
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  bindEvents();
  restoreSession();
  window.setInterval(() => {
    if (!document.hidden && !$('appShell').hidden) loadData({ silent: true });
  }, 12000);
})();