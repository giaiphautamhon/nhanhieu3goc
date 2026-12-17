/**
 * NHÂN HIỆU 3 GỐC - EDITORIAL LUXURY THEME INTERACTIVE SCRIPT
 */

document.addEventListener('DOMContentLoaded', function () {
  // 1. COUNTDOWN TIMER
  function initCountdown() {
    const daysEl = document.getElementById('count-days');
    if (!daysEl) return;

    let targetDate = new Date('2027-02-22T20:00:00+07:00').getTime();
    const now = new Date().getTime();

    // Rolling fallback if target date passed
    if (targetDate - now < 0) {
      targetDate = now + (3 * 24 * 60 * 60 * 1000);
    }

    function update() {
      const current = new Date().getTime();
      const distance = targetDate - current;

      if (distance < 0) return;

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      const daysEl = document.getElementById('count-days');
      const hoursEl = document.getElementById('count-hours');
      const minsEl = document.getElementById('count-mins');
      const secsEl = document.getElementById('count-secs');

      if (daysEl) daysEl.innerText = String(days).padStart(2, '0');
      if (hoursEl) hoursEl.innerText = String(hours).padStart(2, '0');
      if (minsEl) minsEl.innerText = String(minutes).padStart(2, '0');
      if (secsEl) secsEl.innerText = String(seconds).padStart(2, '0');
    }

    update();
    setInterval(update, 1000);
  }
  initCountdown();

  // 2. NAVBAR & FLOATING BAR SCROLL
  const siteNavbar = document.querySelector('.site-navbar');
  const floatingBar = document.querySelector('.floating-bottom-bar');
  const heroSection = document.querySelector('.hero-section');

  window.addEventListener('scroll', function () {
    const scrollPos = window.scrollY;

    if (scrollPos > 40) {
      siteNavbar?.classList.add('scrolled');
    } else {
      siteNavbar?.classList.remove('scrolled');
    }

    if (heroSection && floatingBar) {
      const heroThreshold = heroSection.offsetTop + heroSection.offsetHeight - 150;
      if (scrollPos > heroThreshold) {
        floatingBar.style.transform = 'translateY(0)';
      } else {
        floatingBar.style.transform = 'translateY(120%)';
      }
    }
  });

  // 3. WEEK CURRICULUM ACCORDION
  const weekItems = document.querySelectorAll('.week-accordion-item');
  weekItems.forEach(item => {
    const header = item.querySelector('.week-accordion-header');
    if (header) {
      header.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        item.classList.toggle('open', !isOpen);
      });
    }
  });

  // 4. FAQ ACCORDION
  const faqCards = document.querySelectorAll('.faq-card');
  faqCards.forEach(card => {
    const qBar = card.querySelector('.faq-q-bar');
    if (qBar) {
      qBar.addEventListener('click', () => {
        const isOpen = card.classList.contains('open');
        faqCards.forEach(c => c.classList.remove('open'));
        if (!isOpen) {
          card.classList.add('open');
        }
      });
    }
  });

  // 5. REGISTRATION MODAL
  const regModal = document.getElementById('reg-modal');
  const modalCloseBtn = document.querySelector('.modal-close-btn');
  const openModalButtons = document.querySelectorAll('.open-reg-modal');

  openModalButtons.forEach(btn => {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      if (regModal) regModal.classList.add('active');
    });
  });

  if (modalCloseBtn && regModal) {
    modalCloseBtn.addEventListener('click', () => {
      regModal.classList.remove('active');
    });

    regModal.addEventListener('click', (e) => {
      if (e.target === regModal) regModal.classList.remove('active');
    });
  }

  // 6. FEEDBACK LIGHTBOX PREVIEW
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');

  function openLightbox(src) {
    if (lightboxModal && lightboxImg) {
      lightboxImg.src = src;
      lightboxModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeLightbox() {
    if (lightboxModal) {
      lightboxModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  document.querySelectorAll('.feedback-thumb-wrap img').forEach(img => {
    img.addEventListener('click', function () {
      openLightbox(this.src);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      if (typeof closePaymentModal === 'function') closePaymentModal();
    }
  });

  // 7. TWO-PHASE PAYMENT & ZALO REDIRECT FUNNEL
  const ZALO_GROUP_URL = 'https://zalo.me/g/mmorxnfnbmc4abphxnxe';
  // URL Web App Google Apps Script đồng bộ trực tiếp vào Google Sheet của khóa học
  const GOOGLE_SHEET_URL = 'https://script.google.com/macros/s/AKfycbxASxAl4YKLSxqSgky0zQ9zcVqznQkgkoe6qcGlelQeCHPnke5kF6CCrRUNq2LrElyK/exec';

  // Helper gửi dữ liệu JSON sang Google Sheet Web App (đợi hoàn tất trước khi chuyển trang để không bị hủy request trên Mobile/Zalo)
  function sendViaXhr(url, jsonBody) {
    return new Promise((resolve) => {
      try {
        const xhr = new XMLHttpRequest();
        xhr.open('POST', url, true);
        xhr.setRequestHeader('Content-Type', 'text/plain;charset=utf-8');
        xhr.timeout = 4500;
        xhr.onload = () => resolve(true);
        xhr.onerror = () => resolve(false);
        xhr.ontimeout = () => resolve(false);
        xhr.send(jsonBody);
      } catch (err) {
        console.warn('XHR fallback error:', err);
        resolve(false);
      }
    });
  }

  async function sendToGoogleScript(data) {
    if (!GOOGLE_SHEET_URL || GOOGLE_SHEET_URL.trim() === '') return false;
    const jsonBody = JSON.stringify(data);

    const fetchAttempt = (async () => {
      try {
        // Không dùng keepalive: true vì một số WebView (Zalo/iOS) bị lỗi khi redirect 302 từ script.google.com
        await fetch(GOOGLE_SHEET_URL, {
          method: 'POST',
          mode: 'no-cors',
          redirect: 'follow',
          headers: {
            'Content-Type': 'text/plain;charset=utf-8'
          },
          body: jsonBody
        });
        return true;
      } catch (err) {
        console.warn('Fetch to Google Sheet failed, trying XHR/sendBeacon:', err);
        const xhrOk = await sendViaXhr(GOOGLE_SHEET_URL, jsonBody);
        if (!xhrOk && navigator.sendBeacon) {
          try {
            const blob = new Blob([jsonBody], { type: 'text/plain;charset=utf-8' });
            navigator.sendBeacon(GOOGLE_SHEET_URL, blob);
          } catch (e) {}
        }
        return xhrOk;
      }
    })();

    // Đợi tối đa 4.5 giây để đảm bảo request ghi xong vào Google Sheet nhưng không làm treo giao diện nếu mạng chậm
    const timeoutGuard = new Promise((resolve) => setTimeout(() => resolve('timeout'), 4500));
    await Promise.race([fetchAttempt, timeoutGuard]);
    return true;
  }

  // Quản lý trạng thái học viên đăng ký hiện tại
  window.currentRegistration = null;
  window.currentBillBase64 = null;
  window.currentBillHash = null;
  window.currentBillVerified = false;

  const paymentModal = document.getElementById('payment-modal');
  const paymentModalClose = document.getElementById('payment-modal-close');
  const payUserName = document.getElementById('pay-user-name');
  const payUserPhone = document.getElementById('pay-user-phone');
  const payMemoText = document.getElementById('pay-memo-text');
  const payVietQrImg = document.getElementById('pay-vietqr-img');

  const billFileInput = document.getElementById('bill-file-input');
  const uploadDropzone = document.getElementById('upload-dropzone');
  const uploadIdle = document.getElementById('upload-idle');
  const uploadSelected = document.getElementById('upload-selected');
  const billPreviewImg = document.getElementById('bill-preview-img');
  const billScanBox = document.getElementById('bill-scan-box');
  const billSuccessBox = document.getElementById('bill-success-box');
  const billSuccessTitle = document.getElementById('bill-success-title');
  const billSuccessDesc = document.getElementById('bill-success-desc');
  const billErrorBox = document.getElementById('bill-error-box');
  const billErrorTitle = document.getElementById('bill-error-title');
  const billErrorDesc = document.getElementById('bill-error-desc');
  const billErrorMsg = document.getElementById('bill-error-msg');
  const btnSubmitPayment = document.getElementById('btn-submit-payment');

  // Safe localStorage helpers (tránh lỗi ở Safari Private Mode / Zalo WebView)
  function getUsedBillHashes() {
    try {
      return JSON.parse(localStorage.getItem('nh3g_used_bill_hashes') || '[]');
    } catch (e) {
      return [];
    }
  }

  function addUsedBillHash(hash) {
    if (!hash) return;
    try {
      const used = getUsedBillHashes();
      if (!used.includes(hash)) {
        used.push(hash);
        localStorage.setItem('nh3g_used_bill_hashes', JSON.stringify(used));
      }
    } catch (e) {
      console.warn('localStorage write error:', e);
    }
  }

  // Tính mã băm SHA-256 của file ảnh (Chống gian lận / Mỗi ảnh chỉ được up 1 lần)
  async function calculateFileHash(file) {
    try {
      const buffer = await file.arrayBuffer();
      const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    } catch (e) {
      console.warn('crypto.subtle fallback to file fingerprint:', e);
      return 'f_' + file.size + '_' + file.lastModified + '_' + (file.name || '').replace(/[^a-zA-Z0-9]/g, '');
    }
  }

  // Chuẩn hóa văn bản: xóa dấu tiếng Việt, chữ in hoa, loại bỏ ký tự rác
  function normalizeText(str) {
    return (str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toUpperCase()
      .replace(/\s+/g, ' ');
  }

  // Tiền xử lý ảnh trên Canvas để tăng độ chính xác OCR cho mọi app ngân hàng (VPBank, VCB, TCB, MB, MoMo...)
  function loadImageFromFile(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        resolve(img);
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error('Image decode failed'));
      };
      img.src = url;
    });
  }

  function createProcessedCanvas(img, options = {}) {
    const {
      targetMaxSide = 1400,
      targetMinSide = 1000,
      cropTopRatio = 1,
      grayscaleContrast = false,
      invert = false
    } = options;

    const srcW = img.naturalWidth || img.width;
    const srcH = Math.round((img.naturalHeight || img.height) * cropTopRatio);
    const maxDim = Math.max(srcW, srcH);
    let scale = 1;
    if (maxDim > targetMaxSide) {
      scale = targetMaxSide / maxDim;
    } else if (maxDim < targetMinSide) {
      scale = targetMinSide / maxDim;
    }

    const w = Math.max(1, Math.round(srcW * scale));
    const h = Math.max(1, Math.round(srcH * scale));
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d', { willReadFrequently: grayscaleContrast || invert });
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(img, 0, 0, srcW, srcH, 0, 0, w, h);

    if (grayscaleContrast || invert) {
      const imgData = ctx.getImageData(0, 0, w, h);
      const data = imgData.data;
      const contrast = 1.45;
      for (let i = 0; i < data.length; i += 4) {
        let lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
        if (invert) lum = 255 - lum;
        lum = (lum - 128) * contrast + 128;
        lum = lum < 0 ? 0 : (lum > 255 ? 255 : lum);
        data[i] = lum;
        data[i + 1] = lum;
        data[i + 2] = lum;
      }
      ctx.putImageData(imgData, 0, 0);
    }
    return canvas;
  }

  // Thuật toán đối chiếu biên lai chuyển khoản ngân hàng thông minh
  function verifyReceiptContent(rawText, userPhone) {
    const norm = normalizeText(rawText);
    const normNoSpace = norm.replace(/[\s\.\-_:,]/g, '');
    // Chuẩn hóa lỗi nhận diện chữ/số phổ biến của OCR (O/Q/D -> 0) khi kiểm tra STK và số tiền
    const digitsTolerantNoSpace = normNoSpace.replace(/[OQD]/g, '0');

    // 1. Kiểm tra tài khoản nhận / Tên người nhận
    const hasAccNumber =
      digitsTolerantNoSpace.includes('0341006870966') ||
      digitsTolerantNoSpace.includes('341006870966') ||
      (norm.includes('HUONG') && digitsTolerantNoSpace.includes('6870966'));

    const hasReceiverName =
      /PHAM\s*TH[I1L\]]\s*THANH\s*HU[O0]NG/.test(norm) ||
      /THANH\s*HU[O0]NG/.test(norm) ||
      normNoSpace.includes('PHAMTHITHANHHUONG');

    const isReceiverValid = hasAccNumber || hasReceiverName;

    // 2. Kiểm tra số tiền chuyển: 686.000 / 686000 / 686,000 / 686 000 / 686K
    // Chấp nhận dấu phân cách khoảng trắng hoặc chữ O/Q/D bị OCR nhận nhầm từ số 0, đồng thời chặn số lớn/nhỏ hơn (VD: 1.686.000, 68.600)
    const hasAmount =
      /(?:^|[^\d.,])6[8B]6[\s.,]*[0OQD]{3}(?:[^\d]|$)/.test(norm) ||
      /(?:^|[^\d.,])686[\s.,]*000(?:[^\d]|$)/.test(norm) ||
      /(?:^|[^\d])686\s*K(?:[^\w]|$)/.test(norm);

    // 3. Kiểm tra ngữ cảnh giao dịch ngân hàng
    const bankingKeywords = [
      'THANH CONG', 'CHUYEN TIEN', 'CHUYEN KHOAN', 'GIAO DICH', 'GD',
      'VIETCOMBANK', 'VCB', 'VPBANK', 'VPB', 'TECHCOMBANK', 'TCB', 'MBBANK', 'BIDV', 'ACB', 'TPBANK', 'VIB', 'MOMO',
      'NAPAS', 'VND', 'SO DU', 'MA GD', 'THOI GIAN', 'NGAN HANG', 'NGUOI NHAN',
      'SUCCESS', 'TRANSFER', 'COMPLETED'
    ];
    const hasBankingContext = bankingKeywords.some(kw => norm.includes(kw));

    // 4. Kiểm tra nội dung chuyển khoản / SĐT đăng ký
    const cleanPhone = (userPhone || '').replace(/\D/g, '');
    const hasMemo = norm.includes('NH3G') || (cleanPhone.length >= 7 && normNoSpace.includes(cleanPhone));

    if (!isReceiverValid && !hasAmount && !hasBankingContext) {
      return {
        valid: false,
        title: 'ẢNH KHÔNG PHẢI BIÊN LAI HỢP LỆ',
        desc: 'Ảnh bạn tải lên không chứa thông tin giao dịch chuyển khoản ngân hàng. Vui lòng tải đúng ảnh chụp màn hình chuyển khoản thành công.'
      };
    }

    if (!isReceiverValid && !hasAmount) {
      return {
        valid: false,
        title: 'KHÔNG KHỚP TÀI KHOẢN VÀ SỐ TIỀN',
        desc: 'Không tìm thấy số tài khoản nhận 0341006870966 (PHAM THI THANH HUONG) và không đúng số tiền 686.000đ trong ảnh.'
      };
    }

    if (!isReceiverValid) {
      return {
        valid: false,
        title: 'SAI TÀI KHOẢN NGƯỜI NHẬN',
        desc: 'Đã phát hiện số tiền, nhưng tài khoản nhận không phải là 0341006870966 (PHAM THI THANH HUONG - Vietcombank).'
      };
    }

    if (!hasAmount) {
      return {
        valid: false,
        title: 'SỐ TIỀN CHUYỂN KHOẢN KHÔNG KHỚP',
        desc: 'Đã nhận diện tài khoản nhận, nhưng số tiền trong ảnh không khớp đúng mức học phí 686.000đ.'
      };
    }

    return {
      valid: true,
      title: 'BIÊN LAI HỢP LỆ (ĐÃ ĐỐI CHIẾU THÀNH CÔNG)',
      desc: 'Đã xác thực: Nhận: ' + (hasAccNumber ? '0341006870966' : 'PHAM THI THANH HUONG') + ' • Học phí: 686.000đ' + (hasMemo ? ' • Khớp mã đăng ký' : '')
    };
  }

  function hideAllStatusBoxes() {
    if (billScanBox) billScanBox.style.display = 'none';
    if (billSuccessBox) billSuccessBox.style.display = 'none';
    if (billErrorBox) billErrorBox.style.display = 'none';
    if (billErrorMsg) billErrorMsg.style.display = 'none';
  }

  function showBillError(title, desc) {
    hideAllStatusBoxes();
    if (billErrorBox && billErrorTitle && billErrorDesc) {
      billErrorTitle.textContent = title;
      billErrorDesc.textContent = desc;
      billErrorBox.style.display = 'flex';
    } else if (billErrorMsg) {
      billErrorMsg.textContent = title + ': ' + desc;
      billErrorMsg.style.display = 'block';
    }
    if (btnSubmitPayment) {
      btnSubmitPayment.disabled = true;
      btnSubmitPayment.innerHTML = '<span><i class="fas fa-ban"></i> BIÊN LAI CHƯA ĐẠT YÊU CẦU</span>';
    }
  }

  function showBillSuccess(title, desc) {
    hideAllStatusBoxes();
    if (billSuccessBox && billSuccessTitle && billSuccessDesc) {
      billSuccessTitle.textContent = title;
      billSuccessDesc.textContent = desc;
      billSuccessBox.style.display = 'flex';
    }
    if (btnSubmitPayment) {
      btnSubmitPayment.disabled = false;
      btnSubmitPayment.innerHTML = '<span><i class="fas fa-check-circle"></i> XÁC NHẬN ĐÃ CHUYỂN KHOẢN & VÀO NHÓM ZALO</span> <i class="fas fa-arrow-right"></i>';
    }
  }

  function openPaymentModal(data) {
    if (!paymentModal) return;

    window.currentRegistration = data;
    window.currentBillVerified = false;
    window.currentBillHash = null;
    window.currentBillBase64 = null;

    const cleanPhone = (data.phone || '').replace(/\s+/g, '');
    const memoCode = 'NH3G ' + cleanPhone;

    if (payUserName) payUserName.textContent = data.fullname || 'Bạn';
    if (payUserPhone) payUserPhone.textContent = data.phone || '';
    if (payMemoText) payMemoText.textContent = memoCode;
    if (payVietQrImg) {
      payVietQrImg.src = `https://img.vietqr.io/image/970436-0341006870966-compact2.png?amount=686000&addInfo=${encodeURIComponent(memoCode)}&accountName=PHAM%20THI%20THANH%20HUONG`;
    }

    // Reset upload state
    if (billFileInput) billFileInput.value = '';
    if (uploadIdle) uploadIdle.style.display = 'block';
    if (uploadSelected) uploadSelected.style.display = 'none';
    if (billPreviewImg) billPreviewImg.src = '';
    hideAllStatusBoxes();

    // Reset payment button state: Khóa nút cho tới khi có bill hợp lệ
    if (btnSubmitPayment) {
      btnSubmitPayment.innerHTML = '<span><i class="fas fa-lock"></i> VUI LÒNG TẢI BIÊN LAI ĐỂ ĐỐI SOÁT</span>';
      btnSubmitPayment.disabled = true;
    }

    paymentModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closePaymentModal() {
    if (!paymentModal) return;
    paymentModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (paymentModalClose) {
    paymentModalClose.addEventListener('click', closePaymentModal);
  }
  if (paymentModal) {
    paymentModal.addEventListener('click', function (e) {
      if (e.target === paymentModal) closePaymentModal();
    });
  }

  // Quick Copy Helper
  function initCopyBtn(id, textSupplier) {
    const btn = document.getElementById(id);
    if (!btn) return;
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      const val = textSupplier();
      if (!val) return;

      const doSuccessFeedback = () => {
        const orig = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check" style="color:#22c55e;"></i> Đã chép!';
        btn.style.borderColor = '#22c55e';
        setTimeout(() => {
          btn.innerHTML = orig;
          btn.style.borderColor = '';
        }, 1800);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(val).then(doSuccessFeedback).catch(() => {
          fallbackCopy(val, doSuccessFeedback);
        });
      } else {
        fallbackCopy(val, doSuccessFeedback);
      }
    });
  }

  function fallbackCopy(text, cb) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      if (cb) cb();
    } catch (err) {
      console.warn('Copy fallback failed:', err);
    }
    document.body.removeChild(ta);
  }

  initCopyBtn('btn-copy-stk', () => '0341006870966');
  initCopyBtn('btn-copy-amount', () => '686000');
  initCopyBtn('btn-copy-memo', () => {
    const regPhone = window.currentRegistration?.phone || '';
    const cleanPhone = regPhone.replace(/\s+/g, '');
    return cleanPhone ? ('NH3G ' + cleanPhone) : 'NH3G';
  });

  // Handle Bill Image File (Click, Input, Drag & Drop + SHA256 Anti-Duplicate + Multi-Pass OCR Verification)
  async function handleSelectedBill(file) {
    if (!file) return;

    const isImageFile =
      (file.type && file.type.startsWith('image/')) ||
      /\.(jpe?g|png|webp|gif|bmp|heic|heif)$/i.test(file.name || '');

    if (!isImageFile) {
      showBillError('ĐỊNH DẠNG KHÔNG HỢP LỆ', 'Vui lòng chọn tệp hình ảnh (JPG, PNG, HEIC).');
      return;
    }

    if (file.size > 15 * 1024 * 1024) {
      showBillError('DUNG LƯỢNG QUÁ LỚN', 'Dung lượng ảnh vượt quá 15MB. Vui lòng chọn ảnh nhẹ hơn.');
      return;
    }

    // Hiển thị ảnh xem trước
    const reader = new FileReader();
    reader.onload = function (e) {
      window.currentBillBase64 = e.target.result;
      if (billPreviewImg) billPreviewImg.src = e.target.result;
      if (uploadIdle) uploadIdle.style.display = 'none';
      if (uploadSelected) uploadSelected.style.display = 'block';
    };
    reader.readAsDataURL(file);

    // BƯỚC 1: Kiểm tra chống trùng lặp ảnh (Anti-duplicate SHA-256)
    window.currentBillVerified = false;
    window.currentBillHash = null;

    const fileHash = await calculateFileHash(file);
    window.currentBillHash = fileHash;

    const usedHashes = getUsedBillHashes();
    if (usedHashes.includes(fileHash)) {
      showBillError(
        'ẢNH BIÊN LAI ĐÃ ĐƯỢC SỬ DỤNG TRƯỚC ĐÓ',
        'Ảnh chuyển khoản này đã được sử dụng để đăng ký trên hệ thống. Mỗi biên lai chỉ được sử dụng duy nhất 1 lần để đảm bảo tính minh bạch.'
      );
      return;
    }

    // BƯỚC 2: Quét nội dung biên lai bằng OCR đa lượt (Tesseract.js + Canvas Preprocessing)
    hideAllStatusBoxes();
    if (billScanBox) billScanBox.style.display = 'flex';
    if (btnSubmitPayment) {
      btnSubmitPayment.disabled = true;
      btnSubmitPayment.innerHTML = '<span><i class="fas fa-circle-notch fa-spin"></i> ĐANG ĐỐI CHIẾU BIÊN LAI...</span>';
    }

    let worker = null;
    try {
      if (typeof Tesseract === 'undefined') {
        throw new Error('Thư viện nhận diện OCR đang tải, vui lòng thử lại sau vài giây.');
      }

      const userPhone = window.currentRegistration?.phone || '';
      let decodedImg = null;
      try {
        decodedImg = await loadImageFromFile(file);
      } catch (imgErr) {
        console.warn('Canvas decode fallback to raw file:', imgErr);
      }

      worker = await Tesseract.createWorker('eng');
      let combinedText = '';
      let checkResult = null;

      // Helper chạy 1 lượt OCR và cộng dồn text nhận diện được
      const runOcrPass = async (source, psm) => {
        await worker.setParameters({ tessedit_pageseg_mode: psm });
        const res = await worker.recognize(source);
        const text = res?.data?.text || '';
        combinedText += '\n' + text;
        checkResult = verifyReceiptContent(combinedText, userPhone);
        return checkResult.valid;
      };

      if (decodedImg) {
        // Lượt 1: PSM 11 (Sparse Text) trên ảnh chuẩn hóa — đọc cực tốt số tiền lớn trên nền màu (VPBank, VIB, ACB...)
        const canvasNorm = createProcessedCanvas(decodedImg, { targetMaxSide: 1400, targetMinSide: 1000 });
        let passed = await runOcrPass(canvasNorm, '11');

        // Lượt 2: Nếu chưa đạt, chạy PSM 3 trên ảnh tăng tương phản xám (đọc tốt tên người nhận & bảng chữ nhỏ)
        if (!passed) {
          const canvasContrast = createProcessedCanvas(decodedImg, { targetMaxSide: 1400, targetMinSide: 1000, grayscaleContrast: true });
          passed = await runOcrPass(canvasContrast, '3');
        }

        // Lượt 3: Nếu vẫn chưa đạt, cắt riêng nửa trên biên lai (nơi hiển thị số tiền lớn trên nền gradient) với độ tương phản cao
        if (!passed) {
          const canvasTopCrop = createProcessedCanvas(decodedImg, { targetMaxSide: 1200, targetMinSide: 900, cropTopRatio: 0.45, grayscaleContrast: true });
          passed = await runOcrPass(canvasTopCrop, '11');
        }

        // Lượt 4: Nếu vẫn chưa đạt, thử đảo màu (hỗ trợ Dark Mode như Techcombank, TPBank, MBBank, MoMo giao diện tối)
        if (!passed) {
          const canvasInvert = createProcessedCanvas(decodedImg, { targetMaxSide: 1400, targetMinSide: 1000, grayscaleContrast: true, invert: true });
          await runOcrPass(canvasInvert, '11');
        }
      } else {
        // Fallback nếu trình duyệt không decode được ảnh ra Canvas (VD: HEIC hiếm gặp)
        let passed = await runOcrPass(file, '11');
        if (!passed) {
          await runOcrPass(file, '3');
        }
      }

      if (billScanBox) billScanBox.style.display = 'none';

      if (checkResult && checkResult.valid) {
        window.currentBillVerified = true;
        showBillSuccess(checkResult.title, checkResult.desc);
      } else {
        window.currentBillVerified = false;
        showBillError(
          checkResult ? checkResult.title : 'KHÔNG THỂ TỰ ĐỘNG ĐỐI CHIẾU',
          checkResult ? checkResult.desc : 'Vui lòng chụp lại ảnh màn hình rõ nét hơn.'
        );
      }
    } catch (err) {
      console.error('Lỗi nhận diện OCR:', err);
      if (billScanBox) billScanBox.style.display = 'none';
      showBillError(
        'KHÔNG THỂ TỰ ĐỘNG ĐỐI CHIẾU',
        'Ảnh chụp quá mờ hoặc định dạng ảnh chưa tương thích (VD: HEIC). Vui lòng chụp lại ảnh màn hình rõ nét hơn hoặc mở trang bằng trình duyệt Chrome/Safari.'
      );
    } finally {
      if (worker) {
        try {
          await worker.terminate();
        } catch (e) {}
      }
    }
  }

  if (uploadDropzone && billFileInput) {
    uploadDropzone.addEventListener('click', () => billFileInput.click());

    billFileInput.addEventListener('change', function () {
      if (this.files && this.files[0]) {
        const selectedFile = this.files[0];
        this.value = '';
        handleSelectedBill(selectedFile);
      }
    });

    ['dragenter', 'dragover'].forEach(name => {
      uploadDropzone.addEventListener(name, (e) => {
        e.preventDefault();
        e.stopPropagation();
        uploadDropzone.classList.add('drag-over');
      });
    });

    ['dragleave', 'drop'].forEach(name => {
      uploadDropzone.addEventListener(name, (e) => {
        e.preventDefault();
        e.stopPropagation();
        uploadDropzone.classList.remove('drag-over');
      });
    });

    uploadDropzone.addEventListener('drop', (e) => {
      const dt = e.dataTransfer;
      if (dt && dt.files && dt.files[0]) {
        handleSelectedBill(dt.files[0]);
      }
    });
  }

  // Handle Phase 2: Click "XÁC NHẬN ĐÃ CHUYỂN KHOẢN & VÀO NHÓM ZALO"
  if (btnSubmitPayment) {
    btnSubmitPayment.addEventListener('click', async function () {
      if (!window.currentBillVerified) {
        showBillError(
          'BIÊN LAI CHƯA ĐẠT YÊU CẦU',
          'Vui lòng tải lên ảnh màn hình chuyển khoản rõ nét đến số tài khoản 0341006870966 (PHAM THI THANH HUONG) với đúng số tiền 686.000đ.'
        );
        uploadDropzone?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }

      if (window.currentBillHash) {
        const used = getUsedBillHashes();
        if (used.includes(window.currentBillHash)) {
          showBillError(
            'ẢNH ĐÃ SỬ DỤNG TRƯỚC ĐÓ',
            'Biên lai này đã được ghi nhận trên hệ thống. Không thể sử dụng lại.'
          );
          return;
        }
      }

      btnSubmitPayment.innerHTML = '<span><i class="fas fa-spinner fa-spin"></i> Đang đồng bộ Google Sheet & mở Nhóm Zalo...</span>';
      btnSubmitPayment.disabled = true;

      let reg = window.currentRegistration;
      if (!reg || !reg.phone) {
        try {
          reg = JSON.parse(localStorage.getItem('nh3g_last_registration') || '{}');
        } catch (e) {
          reg = {};
        }
      }
      reg = reg || {};
      const nowStr = new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' });

      // Lưu mã băm của ảnh để không ai có thể dùng lại ảnh này
      if (window.currentBillHash) {
        addUsedBillHash(window.currentBillHash);
      }

      const confirmPayload = {
        action: 'payment_confirm',
        fullname: reg.fullname || '',
        phone: reg.phone || '',
        email: reg.email || '',
        field: reg.field || '',
        channel_url: reg.channel_url || '',
        has_learned_text: reg.has_learned_text || '',
        biggest_obstacle: reg.biggest_obstacle || '',
        status: 'ĐÃ CHUYỂN KHOẢN (ĐÃ DUYỆT BILL - VÀO ZALO)',
        has_bill: 'Đã duyệt bill hợp lệ (Hash: ' + (window.currentBillHash ? window.currentBillHash.substring(0, 10) : 'OK') + ')',
        confirmed_at: nowStr
      };

      // Cập nhật localStorage
      try {
        const existing = JSON.parse(localStorage.getItem('nhan_hieu_3_goc_registrations') || '[]');
        const updated = existing.map(item => {
          if (item.phone === reg.phone) {
            return { ...item, status: 'ĐÃ CHUYỂN KHOẢN (ĐÃ DUYỆT BILL - VÀO ZALO)', confirmed_at: nowStr };
          }
          return item;
        });
        localStorage.setItem('nhan_hieu_3_goc_registrations', JSON.stringify(updated));
      } catch (err) {
        console.error('LocalStorage update error:', err);
      }

      // Gửi cập nhật trạng thái ĐÃ CHUYỂN KHOẢN sang Google Sheet (đợi hoàn tất)
      await sendToGoogleScript(confirmPayload);

      // Đợi thêm 0.8 giây đảm bảo kết nối ổn định trước khi chuyển sang Zalo
      await new Promise(resolve => setTimeout(resolve, 800));

      // Chuyển thẳng vào nhóm Zalo
      window.location.href = ZALO_GROUP_URL;
    });
  }

  // Handle Phase 1: Setup registration form (Ghi nhận thông tin vào Google Sheet ngay lập tức)
  function setupForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return;

    form.addEventListener('submit', async function (e) {
      e.preventDefault();

      const name = form.querySelector('[name="fullname"]')?.value.trim();
      const phone = form.querySelector('[name="phone"]')?.value.trim();
      const email = form.querySelector('[name="email"]')?.value.trim() || '';
      const field = form.querySelector('[name="field"]')?.value.trim() || '';
      const channelUrl = form.querySelector('[name="channel_url"]')?.value.trim() || '';
      const hasLearnedSelect = form.querySelector('[name="has_learned"]');
      const hasLearned = hasLearnedSelect?.value || '';
      const hasLearnedText = (hasLearnedSelect && hasLearnedSelect.selectedIndex > 0)
        ? hasLearnedSelect.options[hasLearnedSelect.selectedIndex].text
        : '';
      const obstacle = form.querySelector('[name="biggest_obstacle"]')?.value.trim() || '';

      if (!name || !phone) {
        alert('Vui lòng điền đầy đủ Họ và tên cùng Số điện thoại / Zalo.');
        return;
      }

      const submitBtn = form.querySelector('button[type="submit"]');
      const origBtnHtml = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.innerHTML = '<span><i class="fas fa-spinner fa-spin"></i> ĐANG GHI NHẬN THÔNG TIN...</span>';
        submitBtn.disabled = true;
      }

      const nowStr = new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' });

      const payload = {
        action: 'register',
        fullname: name,
        phone: phone,
        email: email,
        field: field,
        channel_url: channelUrl,
        has_learned: hasLearned,
        has_learned_text: hasLearnedText,
        biggest_obstacle: obstacle,
        status: 'Chưa chuyển khoản (Mới điền form)',
        submitted_at: nowStr
      };

      // 1. Lưu bản sao dữ liệu vào localStorage
      try {
        localStorage.setItem('nh3g_last_registration', JSON.stringify(payload));
        const existing = JSON.parse(localStorage.getItem('nhan_hieu_3_goc_registrations') || '[]');
        existing.push(payload);
        localStorage.setItem('nhan_hieu_3_goc_registrations', JSON.stringify(existing));
      } catch (err) {
        console.error('LocalStorage write error:', err);
      }

      // 2. Đồng bộ ngay lập tức sang Google Sheet với trạng thái "Chưa chuyển khoản" (đợi request hoàn tất)
      await sendToGoogleScript(payload);

      if (submitBtn) {
        submitBtn.innerHTML = origBtnHtml;
        submitBtn.disabled = false;
      }

      // 3. Mở Màn hình Chuyển khoản (Payment Modal) để người dùng chuyển khoản và upload bill
      openPaymentModal(payload);
    });
  }

  setupForm('main-reg-form');

  // 8. SMOOTH SCROLL FOR IN-PAGE ANCHORS
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const navHeight = siteNavbar?.offsetHeight || 80;
        const targetPos = targetEl.getBoundingClientRect().top + window.scrollY - navHeight - 10;
        window.scrollTo({
          top: targetPos,
          behavior: 'smooth'
        });
      }
    });
  });

  // Open Week 1 by default
  const firstWeek = document.querySelector('.week-accordion-item');
  if (firstWeek) firstWeek.classList.add('open');

  // 9. SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER)
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      rootMargin: '0px 0px -40px 0px',
      threshold: 0.08
    });

    const revealSelectors = [
      '.luxury-card',
      '.asset-card',
      '.concept-card',
      '.transform-card',
      '.diff-card',
      '.support-card',
      '.feedback-card',
      '.svg-diagram-card',
      '.pricing-luxury-box',
      '.faq-card',
      '.section-header'
    ];

    document.querySelectorAll(revealSelectors.join(', ')).forEach(el => {
      el.classList.add('fade-in-up');
      revealObserver.observe(el);
    });
  } else {
    document.querySelectorAll('.fade-in-up').forEach(el => el.classList.add('is-visible'));
  }
});
