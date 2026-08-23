import { supabase } from './lib/supabase.js';
import { initTranslations } from './translate.js';

document.addEventListener('DOMContentLoaded', () => {
  const loader = document.getElementById('admin-loader');
  const submissionsTbody = document.getElementById('submissions-tbody');
  const submissionsEmptyState = document.getElementById('submissions-empty');
  const clientsTbody = document.getElementById('clients-tbody');
  const clientsEmptyState = document.getElementById('clients-empty');
  const refreshBtn = document.getElementById('btn-refresh-data');
  const logoutBtn = document.getElementById('admin-logout-btn');
  const activeTabTitle = document.getElementById('active-tab-title');
  const filterScope = document.getElementById('filter-scope');

  // Modal Elements
  const detailModal = document.getElementById('detail-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalSubName = document.getElementById('modal-sub-name');
  const modalSubPhone = document.getElementById('modal-sub-phone');
  const modalSubEmail = document.getElementById('modal-sub-email');
  const modalSubScope = document.getElementById('modal-sub-scope');
  const modalSubDate = document.getElementById('modal-sub-date');
  const modalSubBrief = document.getElementById('modal-sub-brief');
  const modalClientLinkedBox = document.getElementById('modal-client-linked-box');

  // Stats Elements
  const statTotal = document.getElementById('stat-total');
  const statConcrete = document.getElementById('stat-concrete');
  const statSteel = document.getElementById('stat-steel');
  const statCivil = document.getElementById('stat-civil');
  const statOther = document.getElementById('stat-other');
  
  // Analytics Elements
  const statClientsTotal = document.getElementById('stat-clients-total');
  const statClientsActive = document.getElementById('stat-clients-active');
  const statClientsInactive = document.getElementById('stat-clients-inactive');
  const statClientsRate = document.getElementById('stat-clients-rate');

  // Quotation Builder Elements
  const quoItemsTbody = document.getElementById('quo-items-tbody');
  const btnQuoAddRow = document.getElementById('btn-quo-add-row');
  const quoClientName = document.getElementById('quo-client-name');
  const quoProjectType = document.getElementById('quo-project-type');
  const quoRefNumber = document.getElementById('quo-ref-number');
  const quoDate = document.getElementById('quo-date');
  const quoNotes = document.getElementById('quo-notes');
  const quoCalcSubtotal = document.getElementById('quo-calc-subtotal');
  const quoCalcVat = document.getElementById('quo-calc-vat');
  const quoCalcGrandtotal = document.getElementById('quo-calc-grandtotal');
  const btnQuoSave = document.getElementById('btn-quo-save');
  const btnQuoPrint = document.getElementById('btn-quo-print');
  const btnQuoSend = document.getElementById('btn-quo-send');

  // Chart Instances
  let scopeChartInstance = null;
  let activityChartInstance = null;

  // Cache variables for performant local filtering
  let cachedSubmissions = [];
  let cachedClients = [];

  // Tab translations map (Bilingual)
  const tabTitles = {
    ar: {
      'overview': 'لوحة التحكم الهندسية',
      'submissions': 'سجل طلبات المشاريع الهندسية',
      'clients': 'قائمة حسابات الشركاء والعملاء',
      'quotations': 'منشئ عروض الأسعار والتقديرات الهندسية',
      'settings': 'إعدادات البوابة وقاعدة البيانات',
      'content': 'محرر محتوى الموقع'
    },
    en: {
      'overview': 'Engineering Admin Telemetry',
      'submissions': 'Projects Requests Telemetry Logs',
      'clients': 'Partners and Clients Base Accounts',
      'quotations': 'Quotation Builder and Financial Estimates',
      'settings': 'Portal Settings & Database Schema Configuration',
      'content': 'Website Content Editor'
    }
  };

  // Scope Translations Map
  const scopeMap = {
    'monolithic-concrete': 'صب خرساني متكامل',
    'steel-tension': 'هياكل معدنية وزجاجية',
    'civil-engineering': 'بنية تحتية كبرى',
    'other': 'أعمال مقاولات أخرى'
  };

  // 1. Session check to protect the admin panel
  async function checkAdminSession() {
    try {
      const { data: { session }, error } = await supabase.auth.getSession();
      if (error) throw error;

      if (!session || session.user.email !== 'wp.white.prime@gmail.com') {
        // Not authorized, redirect to login page
        console.warn('Unauthorized access attempt to Admin Dashboard.');
        window.location.href = '/login.html';
        return;
      }

      // Initialize translations state
      initTranslations();

      // Listen on language change to update header title dynamically
      window.addEventListener('languageChanged', (e) => {
        const lang = e.detail.lang;
        const activeBtn = document.querySelector('.menu-item.active');
        if (activeBtn) {
          const activeTab = activeBtn.getAttribute('data-tab');
          if (activeTabTitle) {
            activeTabTitle.textContent = tabTitles[lang][activeTab] || 'Dashboard';
          }
        }
      });

      // Initialize tab switching events
      initTabNavigation();

      // Initialize modal event listeners
      initModalEvents();

      // Initialize Quotation Builder system
      initQuotationBuilder();

      // Load all data
      await loadAllTelemetryData();
      
      // Hide loader
      if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => loader.style.display = 'none', 400);
      }

    } catch (err) {
      console.error('Session authentication check failed:', err);
      window.location.href = '/login.html';
    }
  }

  // 2. Tab Navigation Switcher
  function initTabNavigation() {
    const menuButtons = document.querySelectorAll('.menu-item');
    const panels = document.querySelectorAll('.tab-panel');

    menuButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetTab = btn.getAttribute('data-tab');

        // Toggle active menu button
        menuButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Toggle active panel
        panels.forEach(panel => {
          panel.classList.remove('active');
          if (panel.getAttribute('id') === `panel-${targetTab}`) {
            panel.classList.add('active');
          }
        });

        // Update header page title with dynamic language support
        const lang = localStorage.getItem('wp_lang') || 'ar';
        if (activeTabTitle) {
          activeTabTitle.textContent = tabTitles[lang][targetTab] || 'Dashboard';
        }
      });
    });
  }

  // 3. Modal close bindings
  function initModalEvents() {
    if (modalCloseBtn) {
      modalCloseBtn.addEventListener('click', () => {
        if (detailModal) detailModal.style.display = 'none';
      });
    }

    if (detailModal) {
      detailModal.addEventListener('click', (e) => {
        if (e.target === detailModal) {
          detailModal.style.display = 'none';
        }
      });
    }
  }

  // 4. Load all database telemetry (submissions + clients)
  async function loadAllTelemetryData() {
    try {
      // Fetch contact submissions
      const { data: submissionsData, error: submissionsError } = await supabase
        .from('contact_submissions')
        .select('*')
        .order('created_at', { ascending: false });

      if (submissionsError) throw submissionsError;
      cachedSubmissions = submissionsData || [];

      // Fetch client profiles
      const { data: clientsData, error: clientsError } = await supabase
        .from('client_profiles')
        .select('*')
        .order('created_at', { ascending: false });

      if (clientsError) {
        console.warn('Profiles table check warning:', clientsError.message);
        cachedClients = [];
      } else {
        cachedClients = clientsData || [];
      }

      // Render statistics & tables
      renderOverviewStats();
      renderSubmissionsList(cachedSubmissions);
      renderClientsList(cachedClients);

    } catch (err) {
      console.error('Telemetry loading failed:', err);
      alert('فشل تحميل تفاصيل التيليميتري: ' + err.message);
    }
  }

  // 5. Render stats indicators & update charts
  function renderOverviewStats() {
    let concrete = 0;
    let steel = 0;
    let civil = 0;
    let other = 0;

    cachedSubmissions.forEach(item => {
      const scope = item.scope;
      if (scope === 'monolithic-concrete') concrete++;
      else if (scope === 'steel-tension') steel++;
      else if (scope === 'civil-engineering') civil++;
      else other++;
    });

    if (statTotal) statTotal.textContent = cachedSubmissions.length;
    if (statConcrete) statConcrete.textContent = concrete;
    if (statSteel) statSteel.textContent = steel;
    if (statCivil) statCivil.textContent = civil;
    if (statOther) statOther.textContent = other;

    // Calculate customer activity metrics
    const totalClients = cachedClients.length;
    
    // Extract unique client emails from submissions (case-insensitive fallback)
    const submissionEmails = [...new Set(
      cachedSubmissions.map(s => s.email.toLowerCase())
    )];

    // Active clients are those registrants whose email matches a submission email
    const activeClientsCount = cachedClients.filter(c => 
      submissionEmails.includes(c.email.toLowerCase())
    ).length;

    // Inactive clients are registrants who haven't submitted any requests
    const inactiveClientsCount = Math.max(0, totalClients - activeClientsCount);
    
    // Conversion rate
    const conversionRate = totalClients > 0 
      ? Math.round((activeClientsCount / totalClients) * 100) 
      : 0;

    // Populate Analytics Cards DOM
    if (statClientsTotal) statClientsTotal.textContent = totalClients;
    if (statClientsActive) statClientsActive.textContent = activeClientsCount;
    if (statClientsInactive) statClientsInactive.textContent = inactiveClientsCount;
    if (statClientsRate) statClientsRate.textContent = `${conversionRate}%`;

    // Render interactive charts using calculated figures
    renderAnalyticsCharts(concrete, steel, civil, other, totalClients, activeClientsCount);
  }

  // 6. Render interactive graphical reports using Chart.js CDNs
  function renderAnalyticsCharts(concrete, steel, civil, other, totalClients, activeClients) {
    const scopeCanvas = document.getElementById('scope-chart-canvas');
    const activityCanvas = document.getElementById('activity-chart-canvas');

    if (!scopeCanvas || !activityCanvas) return;

    const scopeCtx = scopeCanvas.getContext('2d');
    const activityCtx = activityCanvas.getContext('2d');

    // Destroy existing instances first to prevent canvas reuse layout locks
    if (scopeChartInstance) scopeChartInstance.destroy();
    if (activityChartInstance) activityChartInstance.destroy();

    // Chart A: Scopes Doughnut
    scopeChartInstance = new Chart(scopeCtx, {
      type: 'doughnut',
      data: {
        labels: ['صب خرساني', 'هياكل معدنية', 'بنية تحتية', 'أعمال أخرى'],
        datasets: [{
          data: [concrete, steel, civil, other],
          backgroundColor: [
            'rgba(59, 130, 246, 0.75)',  // Blue
            'rgba(16, 185, 129, 0.75)',  // Green
            'rgba(245, 158, 11, 0.75)',  // Orange
            'rgba(107, 114, 128, 0.75)'   // Grey
          ],
          borderColor: '#22221E',
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              color: '#FFFFFF',
              font: { family: 'Outfit, sans-serif', size: 11 }
            }
          }
        }
      }
    });

    // Chart B: Activity Comparison Bar
    activityChartInstance = new Chart(activityCtx, {
      type: 'bar',
      data: {
        labels: ['الحسابات المسجلة', 'عملاء قدموا طلبات'],
        datasets: [{
          label: 'نشاط الحسابات الكلية',
          data: [totalClients, activeClients],
          backgroundColor: [
            'rgba(178, 144, 88, 0.75)',  // Gold
            'rgba(16, 185, 129, 0.75)'   // Green
          ],
          borderColor: '#22221E',
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: { color: 'rgba(255, 255, 255, 0.05)' },
            ticks: { color: '#FFFFFF', stepSize: 1 }
          },
          x: {
            grid: { display: false },
            ticks: { color: '#FFFFFF', font: { family: 'Outfit, sans-serif', size: 12 } }
          }
        }
      }
    });
  }

  // 7. Render submissions rows
  function renderSubmissionsList(items) {
    if (submissionsTbody) submissionsTbody.innerHTML = '';

    if (items.length === 0) {
      if (submissionsEmptyState) submissionsEmptyState.style.display = 'flex';
    } else {
      if (submissionsEmptyState) submissionsEmptyState.style.display = 'none';

      items.forEach(item => {
        const formattedDate = new Date(item.created_at).toLocaleDateString('ar-SA', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        });

        // WhatsApp connect trigger
        const waLink = formatWhatsAppLink(item.phone_number);
        const waLinkHtml = item.phone_number 
          ? `<a href="${waLink}" target="_blank" class="whatsapp-contact-link" title="تواصل عبر واتساب" style="margin-right: 8px;">💬</a>` 
          : '';

        const tr = document.createElement('tr');
        tr.setAttribute('data-id', item.id);
        
        tr.innerHTML = `
          <td style="font-weight: 600; color: #FFFFFF;">${escapeHTML(item.client_name)}</td>
          <td><a href="mailto:${escapeHTML(item.email)}" style="color: #FFFFFF; text-decoration: none;">${escapeHTML(item.email)}</a></td>
          <td style="direction: ltr; text-align: right; color: var(--accent);">${escapeHTML(item.phone_number || '-')} ${waLinkHtml}</td>
          <td><span class="submission-scope-badge">${escapeHTML(scopeMap[item.scope] || item.scope)}</span></td>
          <td style="color: var(--color-text-dim); line-height: 1.4;">${escapeHTML(item.brief)}</td>
          <td style="font-size: 0.8rem; color: var(--color-text-dim); direction: ltr; text-align: right;">${formattedDate}</td>
          <td>
            <button class="btn-delete-row" data-id="${item.id}">حذف</button>
          </td>
        `;

        // Handle Row Clicks to open Details Modal
        tr.addEventListener('click', (e) => {
          if (e.target.classList.contains('btn-delete-row') || e.target.closest('.whatsapp-contact-link') || e.target.closest('a')) {
            return;
          }
          openDetailModal(item);
        });

        if (submissionsTbody) submissionsTbody.appendChild(tr);
      });

      // Re-attach delete button events
      document.querySelectorAll('.btn-delete-row').forEach(btn => {
        btn.addEventListener('click', handleDeleteSubmission);
      });
    }
  }

  // 8. Render client profiles rows
  function renderClientsList(items) {
    if (clientsTbody) clientsTbody.innerHTML = '';

    if (items.length === 0) {
      if (clientsEmptyState) clientsEmptyState.style.display = 'flex';
    } else {
      if (clientsEmptyState) clientsEmptyState.style.display = 'none';

      items.forEach(item => {
        const tr = document.createElement('tr');
        
        tr.innerHTML = `
          <td style="font-weight: 600; color: #FFFFFF;">${escapeHTML(item.first_name)}</td>
          <td style="font-weight: 600; color: #FFFFFF;">${escapeHTML(item.last_name)}</td>
          <td style="direction: ltr; text-align: right; color: var(--accent);">${escapeHTML(item.phone_number)}</td>
          <td><a href="mailto:${escapeHTML(item.email)}" style="color: #FFFFFF; text-decoration: none;">${escapeHTML(item.email)}</a></td>
        `;

        if (clientsTbody) clientsTbody.appendChild(tr);
      });
    }
  }

  // 9. Open Details Modal & Match client profiles
  function openDetailModal(submission) {
    if (!detailModal) return;

    const formattedDate = new Date(submission.created_at).toLocaleDateString('ar-SA', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    // A. Populate message details
    if (modalSubName) modalSubName.textContent = submission.client_name;
    
    if (modalSubPhone) {
      const waLink = formatWhatsAppLink(submission.phone_number);
      const waLinkHtml = submission.phone_number 
        ? `<a href="${waLink}" target="_blank" class="whatsapp-contact-link" title="تواصل عبر واتساب" style="margin-right: 8px;">💬 تواصل واتساب</a>` 
        : '';
      modalSubPhone.innerHTML = `${escapeHTML(submission.phone_number || '-')} ${waLinkHtml}`;
    }
    
    if (modalSubEmail) modalSubEmail.textContent = submission.email;
    if (modalSubScope) modalSubScope.textContent = scopeMap[submission.scope] || submission.scope;
    if (modalSubDate) modalSubDate.textContent = formattedDate;
    if (modalSubBrief) modalSubBrief.textContent = submission.brief;

    // B. Match client profile
    if (modalClientLinkedBox) {
      modalClientLinkedBox.innerHTML = '';

      // Match by client_id first, then fallback to email comparison
      let linkedProfile = cachedClients.find(p => p.id === submission.client_id);
      if (!linkedProfile && submission.email) {
        linkedProfile = cachedClients.find(p => p.email.toLowerCase() === submission.email.toLowerCase());
      }
      
      if (linkedProfile) {
        modalClientLinkedBox.innerHTML = `
          <div class="linked-profile-card" style="border: 1px solid var(--accent); padding: 1.25rem; background: rgba(178, 144, 88, 0.03); display: flex; flex-direction: column; gap: 0.65rem; text-align: right;">
            <div><span style="color: var(--color-text-dim); font-size: 0.8rem;">الاسم الكامل للمستخدم:</span> <strong style="color: #FFFFFF; margin-right: 8px;">${escapeHTML(linkedProfile.first_name)} ${escapeHTML(linkedProfile.last_name)}</strong></div>
            <div><span style="color: var(--color-text-dim); font-size: 0.8rem;">رقم الجوال في الحساب:</span> <strong style="color: #FFFFFF; margin-right: 8px; direction: ltr; display: inline-block;">${escapeHTML(linkedProfile.phone_number)}</strong></div>
            <div><span style="color: var(--color-text-dim); font-size: 0.8rem;">البريد الإلكتروني للحساب:</span> <strong style="color: #FFFFFF; margin-right: 8px;">${escapeHTML(linkedProfile.email)}</strong></div>
          </div>
        `;
      } else {
        modalClientLinkedBox.innerHTML = `
          <p style="color: var(--color-text-dim); font-style: italic; text-align: right; margin: 0;">هذا الطلب تم إرساله كزائر (بدون تسجيل دخول).</p>
        `;
      }
    }

    // C. Show Modal overlay
    detailModal.style.display = 'flex';
  }

  // 10. Handle submissions deletion
  async function handleDeleteSubmission(e) {
    const id = e.target.getAttribute('data-id');
    if (!id) return;

    const confirmDelete = confirm('هل أنت متأكد من رغبتك في حذف هذا الطلب الهندسي نهائياً من السجلات؟');
    if (!confirmDelete) return;

    try {
      e.target.disabled = true;
      e.target.textContent = 'جاري الحذف...';

      const { error } = await supabase
        .from('contact_submissions')
        .delete()
        .eq('id', id);

      if (error) throw error;

      // Re-load telemetry data
      await loadAllTelemetryData();

    } catch (err) {
      console.error('Delete database submission failed:', err);
      alert('فشل في حذف السجل: ' + err.message);
      e.target.disabled = false;
      e.target.textContent = 'حذف';
    }
  }

  // 11. WhatsApp format helper
  function formatWhatsAppLink(phone) {
    if (!phone) return '#';
    let cleaned = phone.replace(/\D/g, ''); // strip non-digits
    
    if (cleaned.startsWith('05')) {
      cleaned = '966' + cleaned.substring(1);
    } else if (cleaned.startsWith('5')) {
      cleaned = '966' + cleaned;
    }
    return `https://wa.me/${cleaned}`;
  }

  // 12. Filters trigger
  if (filterScope) {
    filterScope.addEventListener('change', () => {
      const selectedScope = filterScope.value;
      
      if (selectedScope === 'all') {
        renderSubmissionsList(cachedSubmissions);
      } else {
        const filtered = cachedSubmissions.filter(item => item.scope === selectedScope);
        renderSubmissionsList(filtered);
      }
    });
  }

  // 13. Quotation Builder Logic Engine
  function initQuotationBuilder() {
    if (!quoItemsTbody) return;

    // Set default date to today
    if (quoDate) {
      quoDate.value = new Date().toISOString().split('T')[0];
    }

    // Dynamic Row Adding
    if (btnQuoAddRow) {
      btnQuoAddRow.addEventListener('click', () => {
        addQuotationRow();
        disableQuotationActions();
      });
    }

    // Populate with 2 initial blank rows
    addQuotationRow();
    addQuotationRow();

    // Attach event listeners to metadata inputs to disable export until saved
    const metadataInputs = [quoClientName, quoProjectType, quoRefNumber, quoDate, quoNotes];
    metadataInputs.forEach(input => {
      if (input) {
        input.addEventListener('input', disableQuotationActions);
        input.addEventListener('change', disableQuotationActions);
      }
    });

    // Setup action triggers
    if (btnQuoPrint) {
      btnQuoPrint.addEventListener('click', handlePrintQuotation);
    }

    if (btnQuoSave) {
      btnQuoSave.addEventListener('click', handleSaveQuotation);
    }

    if (btnQuoSend) {
      btnQuoSend.addEventListener('click', handleSendQuotationWhatsApp);
    }
  }

  // Disable Print & Send actions until next DB creation save
  function disableQuotationActions() {
    if (btnQuoPrint) btnQuoPrint.disabled = true;
    if (btnQuoSend) btnQuoSend.disabled = true;
  }

  // Add dynamic items row to table
  function addQuotationRow(desc = '', unit = 'متر مربع', qty = 1, price = 0) {
    const tr = document.createElement('tr');
    tr.className = 'quo-item-row';

    tr.innerHTML = `
      <td>
        <input type="text" class="quo-input-text quo-desc" placeholder="بيان العمل، المواد، أو البند الهندسي المطلوب..." value="${desc}" style="text-align: right;">
      </td>
      <td>
        <input type="text" class="quo-input-text quo-unit" placeholder="م²، م³، طن..." value="${unit}" style="text-align: center;">
      </td>
      <td>
        <input type="number" class="quo-input-text quo-qty font-mono" min="0.01" step="any" value="${qty}" style="text-align: center;">
      </td>
      <td>
        <input type="number" class="quo-input-text quo-price font-mono" min="0" step="any" value="${price}" style="text-align: left; direction: ltr;">
      </td>
      <td class="font-mono quo-row-total" style="text-align: left; vertical-align: middle; color: #FFFFFF; font-weight: 600;">
        0.00 ريال
      </td>
      <td style="text-align: center; vertical-align: middle;">
        <button type="button" class="btn-delete-row btn-delete-quo-row" style="padding: 0.25rem 0.5rem; font-size: 0.75rem;">×</button>
      </td>
    `;

    // Add event listeners to input elements for dynamic calculation updates
    const qtyInput = tr.querySelector('.quo-qty');
    const priceInput = tr.querySelector('.quo-price');
    const deleteBtn = tr.querySelector('.btn-delete-quo-row');

    const updateRow = () => {
      const q = parseFloat(qtyInput.value) || 0;
      const p = parseFloat(priceInput.value) || 0;
      const totalCell = tr.querySelector('.quo-row-total');
      totalCell.textContent = formatCurrency(q * p);
      calculateQuotationTotals();
    };

    qtyInput.addEventListener('input', () => {
      updateRow();
      disableQuotationActions();
    });
    priceInput.addEventListener('input', () => {
      updateRow();
      disableQuotationActions();
    });
    deleteBtn.addEventListener('click', () => {
      tr.remove();
      calculateQuotationTotals();
      disableQuotationActions();
    });

    // Listen on description and unit edits as well
    tr.querySelector('.quo-desc').addEventListener('input', disableQuotationActions);
    tr.querySelector('.quo-unit').addEventListener('input', disableQuotationActions);

    quoItemsTbody.appendChild(tr);
    updateRow();
  }

  // Calculate Subtotals, VAT, and Grand Totals
  function calculateQuotationTotals() {
    let subtotal = 0;
    const rows = document.querySelectorAll('.quo-item-row');

    rows.forEach(row => {
      const qty = parseFloat(row.querySelector('.quo-qty').value) || 0;
      const price = parseFloat(row.querySelector('.quo-price').value) || 0;
      subtotal += qty * price;
    });

    const vat = subtotal * 0.15;
    const grandtotal = subtotal + vat;

    if (quoCalcSubtotal) quoCalcSubtotal.textContent = formatCurrency(subtotal);
    if (quoCalcVat) quoCalcVat.textContent = formatCurrency(vat);
    if (quoCalcGrandtotal) quoCalcGrandtotal.textContent = formatCurrency(grandtotal);

    return { subtotal, vat, grandtotal };
  }

  // Format Currency Utility (SAR)
  function formatCurrency(amount) {
    return amount.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }) + ' ريال';
  }

  // Handle Printable Invoice (Export as PDF)
  function handlePrintQuotation() {
    const client = quoClientName.value.trim();
    const project = quoProjectType.value.trim();
    
    if (!client) {
      alert('يرجى إدخال اسم العميل / الجهة المستهدفة أولاً لتوليد عرض السعر.');
      return;
    }

    // A. Populate print metadata
    document.getElementById('print-ref-num').textContent = quoRefNumber.value.trim();
    document.getElementById('print-client-name').textContent = client;
    document.getElementById('print-project-type').textContent = project || 'عام';
    
    // Format Date beautifully
    const rawDate = quoDate.value;
    const formattedDate = rawDate 
      ? new Date(rawDate).toLocaleDateString('ar-SA', { year: 'numeric', month: 'long', day: 'numeric' })
      : new Date().toLocaleDateString('ar-SA', { year: 'numeric', month: 'long', day: 'numeric' });
    document.getElementById('print-date').textContent = formattedDate;

    // B. Clear and populate printable items table rows
    const printTbody = document.getElementById('print-items-tbody');
    printTbody.innerHTML = '';

    const rows = document.querySelectorAll('.quo-item-row');
    let idx = 1;
    let calculatedSubtotal = 0;

    rows.forEach(row => {
      const desc = row.querySelector('.quo-desc').value.trim();
      const unit = row.querySelector('.quo-unit').value.trim();
      const qty = parseFloat(row.querySelector('.quo-qty').value) || 0;
      const price = parseFloat(row.querySelector('.quo-price').value) || 0;
      const total = qty * price;
      calculatedSubtotal += total;

      if (!desc) return; // skip empty rows

      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td style="text-align: center;">${idx++}</td>
        <td style="text-align: right; font-weight: 600;">${escapeHTML(desc)}</td>
        <td style="text-align: center;">${escapeHTML(unit)}</td>
        <td style="text-align: center;">${qty.toLocaleString()}</td>
        <td style="text-align: left; direction: ltr;">${price.toLocaleString(undefined, {minimumFractionDigits:2})}</td>
        <td style="text-align: left; direction: ltr; font-weight: 700;">${total.toLocaleString(undefined, {minimumFractionDigits:2})}</td>
      `;
      printTbody.appendChild(tr);
    });

    const calculatedVat = calculatedSubtotal * 0.15;
    const calculatedGrand = calculatedSubtotal + calculatedVat;

    // C. Populate print financial summary
    document.getElementById('print-subtotal').textContent = formatCurrency(calculatedSubtotal);
    document.getElementById('print-vat').textContent = formatCurrency(calculatedVat);
    document.getElementById('print-grandtotal').textContent = formatCurrency(calculatedGrand);

    // D. Trigger System Print Layout (Stripped via media CSS styles)
    window.print();
  }

  // Save Quotation draft to Supabase DB
  async function handleSaveQuotation() {
    const client = quoClientName.value.trim();
    const project = quoProjectType.value.trim();
    const ref = quoRefNumber.value.trim();
    const dateVal = quoDate.value;
    
    if (!client) {
      alert('يرجى إدخال اسم العميل / الجهة المستحقة لحفظ عرض السعر.');
      return;
    }

    // Build items array
    const items = [];
    const rows = document.querySelectorAll('.quo-item-row');
    rows.forEach(row => {
      const desc = row.querySelector('.quo-desc').value.trim();
      const unit = row.querySelector('.quo-unit').value.trim();
      const qty = parseFloat(row.querySelector('.quo-qty').value) || 0;
      const price = parseFloat(row.querySelector('.quo-price').value) || 0;
      
      if (desc) {
        items.push({ desc, unit, qty, price, total: qty * price });
      }
    });

    const { subtotal, vat, grandtotal } = calculateQuotationTotals();

    try {
      btnQuoSave.disabled = true;
      btnQuoSave.textContent = 'جاري الحفظ...';

      const { error } = await supabase
        .from('quotations')
        .insert([{
          ref_number: ref,
          client_name: client,
          project_type: project,
          created_at: dateVal ? new Date(dateVal).toISOString() : new Date().toISOString(),
          items: items,
          subtotal: subtotal,
          vat_amount: vat,
          grand_total: grandtotal
        }]);

      if (error) throw error;

      alert('تم إنشاء وحفظ عرض السعر بنجاح في قاعدة البيانات! يمكنك الآن تصديره كـ PDF أو إرساله للعميل.');
      
      // Enable Action Buttons now that quotation has been created in DB
      if (btnQuoPrint) btnQuoPrint.disabled = false;
      if (btnQuoSend) btnQuoSend.disabled = false;
      
    } catch (err) {
      console.error('Save quotation error:', err);
      alert('فشل حفظ عرض السعر: ' + (err.message || 'تأكد من تشغيل كود SQL لإنشاء الجدول.'));
    } finally {
      btnQuoSave.disabled = false;
      btnQuoSave.textContent = '✨ إنشاء وحفظ عرض السعر';
    }
  }

  // Send summarized quotation details directly via WhatsApp
  function handleSendQuotationWhatsApp() {
    const client = quoClientName.value.trim();
    const project = quoProjectType.value.trim();
    const ref = quoRefNumber.value.trim();
    
    if (!client) {
      alert('يرجى كتابة اسم العميل لإرسال العرض.');
      return;
    }

    const { subtotal, vat, grandtotal } = calculateQuotationTotals();

    // Build text message block
    let message = `*شركة وايت برايم للمقاولات العامة*\n`;
    message += `*عرض سعر هندسي تقديري*\n`;
    message += `------------------------------------\n`;
    message += `*رقم العرض المرجعي:* ${ref}\n`;
    message += `*إلى الجهة / العميل:* ${client}\n`;
    if (project) message += `*نوع المشروع:* ${project}\n`;
    message += `------------------------------------\n`;
    message += `*البنود الهندسية المقدرة:*\n`;

    const rows = document.querySelectorAll('.quo-item-row');
    rows.forEach((row, idx) => {
      const desc = row.querySelector('.quo-desc').value.trim();
      const qty = parseFloat(row.querySelector('.quo-qty').value) || 0;
      const price = parseFloat(row.querySelector('.quo-price').value) || 0;
      if (desc) {
        message += `${idx + 1}. ${desc} (${qty} وحدة) -> سعر: ${price.toLocaleString()} ريال\n`;
      }
    });

    message += `------------------------------------\n`;
    message += `*الإجمالي الفرعي:* ${subtotal.toLocaleString(undefined, {minimumFractionDigits: 2})} ريال\n`;
    message += `*ضريبة القيمة المضافة (15%):* ${vat.toLocaleString(undefined, {minimumFractionDigits: 2})} ريال\n`;
    message += `*المجموع الكلي شامل الضريبة:* ${grandtotal.toLocaleString(undefined, {minimumFractionDigits: 2})} ريال\n\n`;
    message += `نشكركم لثقتكم بشركة وايت برايم للمقاولات العامة.`;

    const encodedText = encodeURIComponent(message);
    
    const clientPhone = prompt('أدخل رقم جوال العميل للإرسال مباشرة عبر واتساب (مثال: 0500000000) أو اتركه فارغاً للإرسال العام:');
    
    if (clientPhone) {
      const formatted = formatWhatsAppNumber(clientPhone);
      window.open(`https://wa.me/${formatted}?text=${encodedText}`, '_blank');
    } else {
      window.open(`https://wa.me/?text=${encodedText}`, '_blank');
    }
  }

  // Format local phone numbers for WhatsApp API links
  function formatWhatsAppNumber(phone) {
    let cleaned = phone.replace(/\D/g, ''); // strip non-digits
    if (cleaned.startsWith('05')) {
      cleaned = '966' + cleaned.substring(1);
    } else if (cleaned.startsWith('5')) {
      cleaned = '966' + cleaned;
    }
    return cleaned;
  }

  // Helper function to escape HTML to prevent XSS injection
  function escapeHTML(str) {
    if (!str) return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // 14. Setup Action Click Events
  if (refreshBtn) {
    refreshBtn.addEventListener('click', async () => {
      refreshBtn.disabled = true;
      refreshBtn.textContent = '🔄 Loading...';
      await loadAllTelemetryData();
      refreshBtn.disabled = false;
      refreshBtn.textContent = '🔄 Refresh Feed';
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener('click', async (e) => {
      e.preventDefault();
      logoutBtn.disabled = true;
      logoutBtn.textContent = 'جاري الخروج...';

      try {
        await supabase.auth.signOut();
        window.location.href = '/login.html';
      } catch (err) {
        console.error('Logout error:', err);
        logoutBtn.disabled = false;
        logoutBtn.textContent = 'تسجيل الخروج';
      }
    });
  }

  // ========================================================================
  //  CMS CONTENT EDITOR SYSTEM
  // ========================================================================
  
  let currentCmsLang = 'ar'; // Default CMS editing language
  
  /**
   * Initialize the CMS Content Editor: accordion toggles, lang tabs, save button
   */
  function initCMSEditor() {
    // Section Accordion Toggles
    const sectionToggles = document.querySelectorAll('.cms-section-toggle');
    sectionToggles.forEach(toggle => {
      toggle.addEventListener('click', () => {
        const body = toggle.nextElementSibling;
        const isActive = toggle.classList.contains('active');
        
        // Close all sections first
        sectionToggles.forEach(t => {
          t.classList.remove('active');
          t.querySelector('.toggle-arrow').textContent = '▶';
          t.nextElementSibling.classList.remove('active');
        });
        
        // Open clicked section if it was closed
        if (!isActive) {
          toggle.classList.add('active');
          toggle.querySelector('.toggle-arrow').textContent = '▼';
          body.classList.add('active');
        }
      });
    });
    
    // Language Tab Switching
    const langTabs = document.querySelectorAll('.cms-lang-tab');
    langTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        langTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        currentCmsLang = tab.getAttribute('data-cms-lang');
        loadCMSContent();
      });
    });
    
    // Save Button
    const saveBtn = document.getElementById('cms-save-btn');
    if (saveBtn) {
      saveBtn.addEventListener('click', saveCMSContent);
    }
  }
  
  /**
   * Load CMS content from Supabase into the editor fields
   */
  async function loadCMSContent() {
    const statusEl = document.getElementById('cms-save-status');
    if (statusEl) {
      statusEl.className = 'cms-save-status saving';
      statusEl.textContent = '⏳ جاري تحميل المحتوى...';
    }
    
    try {
      const { data, error } = await supabase
        .from('site_content')
        .select('key, value')
        .eq('lang', currentCmsLang);
      
      if (error) throw error;
      
      // Build a lookup map from database records
      const contentMap = {};
      if (data) {
        data.forEach(row => {
          contentMap[row.key] = row.value;
        });
      }
      
      // Import the local fallback translations to fill empty fields
      const { translations } = await import('./translate.js');
      const fallback = translations[currentCmsLang] || {};
      
      // Fill each CMS field with DB value or fallback
      const fields = document.querySelectorAll('#panel-content .cms-field');
      fields.forEach(field => {
        const key = field.getAttribute('data-key');
        const input = field.querySelector('.cms-input');
        if (!key || !input) return;
        
        // Priority: database value > local fallback
        input.value = contentMap[key] !== undefined ? contentMap[key] : (fallback[key] || '');
      });
      
      if (statusEl) {
        statusEl.className = 'cms-save-status saved';
        statusEl.textContent = '✓ تم تحميل المحتوى بنجاح';
        setTimeout(() => { statusEl.textContent = ''; }, 2000);
      }
    } catch (err) {
      console.error('CMS Load Error:', err);
      
      // Fallback: load from local translations only
      try {
        const { translations } = await import('./translate.js');
        const fallback = translations[currentCmsLang] || {};
        
        const fields = document.querySelectorAll('#panel-content .cms-field');
        fields.forEach(field => {
          const key = field.getAttribute('data-key');
          const input = field.querySelector('.cms-input');
          if (!key || !input) return;
          input.value = fallback[key] || '';
        });
      } catch (fallbackErr) {
        console.error('CMS Fallback Load Error:', fallbackErr);
      }
      
      if (statusEl) {
        statusEl.className = 'cms-save-status error';
        statusEl.textContent = '⚠ تعذر الاتصال بقاعدة البيانات. يتم عرض المحتوى المحلي.';
      }
    }
  }
  
  /**
   * Save all CMS fields to Supabase using upsert
   */
  async function saveCMSContent() {
    const saveBtn = document.getElementById('cms-save-btn');
    const statusEl = document.getElementById('cms-save-status');
    
    if (saveBtn) {
      saveBtn.disabled = true;
      saveBtn.querySelector('.cms-save-text').textContent = '⏳ جاري الحفظ...';
    }
    if (statusEl) {
      statusEl.className = 'cms-save-status saving';
      statusEl.textContent = '⏳ جاري حفظ التعديلات...';
    }
    
    try {
      // Collect all field values
      const records = [];
      const fields = document.querySelectorAll('#panel-content .cms-field');
      fields.forEach(field => {
        const key = field.getAttribute('data-key');
        const input = field.querySelector('.cms-input');
        if (!key || !input) return;
        
        const value = input.value.trim();
        if (value) {
          records.push({
            key: key,
            lang: currentCmsLang,
            value: value,
            updated_at: new Date().toISOString()
          });
        }
      });
      
      if (records.length === 0) {
        if (statusEl) {
          statusEl.className = 'cms-save-status error';
          statusEl.textContent = '⚠ لا توجد بيانات للحفظ.';
        }
        return;
      }
      
      // Upsert all records in one batch
      const { error } = await supabase
        .from('site_content')
        .upsert(records, { onConflict: 'key,lang' });
      
      if (error) throw error;
      
      if (statusEl) {
        statusEl.className = 'cms-save-status saved';
        statusEl.textContent = `✓ تم حفظ ${records.length} حقل بنجاح!`;
      }
      if (saveBtn) {
        saveBtn.querySelector('.cms-save-text').textContent = '✓ تم الحفظ!';
        setTimeout(() => {
          saveBtn.querySelector('.cms-save-text').textContent = 'حفظ جميع التعديلات';
        }, 2500);
      }
    } catch (err) {
      console.error('CMS Save Error:', err);
      if (statusEl) {
        statusEl.className = 'cms-save-status error';
        statusEl.textContent = '❌ فشل الحفظ: ' + (err.message || 'خطأ غير معروف');
      }
      if (saveBtn) {
        saveBtn.querySelector('.cms-save-text').textContent = 'حفظ جميع التعديلات';
      }
    } finally {
      if (saveBtn) saveBtn.disabled = false;
    }
  }

  // ========================================================================
  //  INITIALIZATION: Tab switching loads CMS on first visit
  // ========================================================================
  
  // Watch for content tab activation to auto-load CMS data
  const contentMenuBtn = document.querySelector('.menu-item[data-tab="content"]');
  if (contentMenuBtn) {
    contentMenuBtn.addEventListener('click', () => {
      // Load CMS data when the content tab is opened for the first time
      loadCMSContent();
    });
  }
  
  // Initialize CMS editor UI elements
  initCMSEditor();

  // Start initialization check
  checkAdminSession();
});
