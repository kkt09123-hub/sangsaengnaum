/*
==========================================
  상생나눔 사회적협동조합 JavaScript v2.0
==========================================
*/

// ========== DOM 요소 선택 ==========
const header = document.getElementById('header');
const mobileToggle = document.getElementById('mobile-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const scrollTopBtn = document.getElementById('scroll-top');
const contactForm = document.getElementById('contact-form');

// Hero Slider
const heroSlides = document.querySelectorAll('.hero-slide');
const heroNavBtns = document.querySelectorAll('.hero-nav-btn');

// ========== 1. HEADER SCROLL 효과 ==========
function handleHeaderScroll() {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}

// ========== 2. MOBILE MENU 토글 ==========
function toggleMobileMenu() {
  mobileToggle.classList.toggle('active');
  navMenu.classList.toggle('active');
  document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
}

// ========== 3. MOBILE NAV LINK 클릭 시 메뉴 닫기 ==========
function closeMobileMenu() {
  if (window.innerWidth <= 767) {
    mobileToggle.classList.remove('active');
    navMenu.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// ========== 4. SCROLL TO TOP 버튼 ==========
function handleScrollTopButton() {
  if (window.scrollY > 300) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }
}

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

// ========== 5. SMOOTH SCROLL ==========
function smoothScroll(e) {
  const href = e.currentTarget.getAttribute('href');

  // 외부 링크나 전화번호는 제외
  if (!href || href.startsWith('tel:') || href.startsWith('mailto:') || href.startsWith('http')) {
    return;
  }

  // 해시 링크만 처리
  if (href.startsWith('#')) {
    e.preventDefault();
    const targetId = href.substring(1);
    const targetSection = document.getElementById(targetId);

    if (targetSection) {
      const headerHeight = header.offsetHeight;
      const targetPosition = targetSection.offsetTop - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });

      closeMobileMenu();
    }
  }
}

// ========== 6. HERO SLIDER ==========
let currentSlide = 0;
let slideInterval;

function showSlide(index) {
  // 모든 슬라이드 비활성화
  heroSlides.forEach(slide => {
    slide.classList.remove('active');
  });

  // 모든 네비게이션 버튼 비활성화
  heroNavBtns.forEach(btn => {
    btn.classList.remove('active');
  });

  // 현재 슬라이드 활성화
  heroSlides[index].classList.add('active');
  heroNavBtns[index].classList.add('active');
  currentSlide = index;
}

function nextSlide() {
  const nextIndex = (currentSlide + 1) % heroSlides.length;
  showSlide(nextIndex);
}

function startSlideShow() {
  slideInterval = setInterval(nextSlide, 5000); // 5초마다 자동 전환
}

function stopSlideShow() {
  clearInterval(slideInterval);
}

function initHeroSlider() {
  if (heroSlides.length > 0 && heroNavBtns.length > 0) {
    // 네비게이션 버튼 클릭 이벤트
    heroNavBtns.forEach((btn, index) => {
      btn.addEventListener('click', () => {
        stopSlideShow();
        showSlide(index);
        startSlideShow();
      });
    });

    // 자동 슬라이드 시작
    startSlideShow();

    // 마우스 호버 시 자동 슬라이드 정지
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
      heroSection.addEventListener('mouseenter', stopSlideShow);
      heroSection.addEventListener('mouseleave', startSlideShow);
    }
  }
}

// ========== 7. CONTACT FORM 처리 ==========
function handleFormSubmit(e) {
  e.preventDefault();

  // 폼 데이터 수집
  const formData = new FormData(contactForm);
  const data = Object.fromEntries(formData);

  // 이메일 발송 (mailto 방식)
  const subject = encodeURIComponent(`[상생나눔 문의] ${data.organization} - ${data.name}`);
  const body = encodeURIComponent(
    `기관명: ${data.organization}\n` +
    `담당자명: ${data.name}\n` +
    `연락처: ${data.phone}\n` +
    `이메일: ${data.email}\n` +
    `문의 사업: ${data.service || '미선택'}\n\n` +
    `문의 내용:\n${data.message}`
  );

  const mailtoLink = `mailto:shn2017@naver.com?subject=${subject}&body=${body}`;

  // 확인 메시지
  if (confirm('이메일 프로그램으로 문의를 전송하시겠습니까?')) {
    window.location.href = mailtoLink;

    // 폼 초기화
    setTimeout(() => {
      contactForm.reset();
      alert('문의가 전송되었습니다. 빠른 시일 내에 답변드리겠습니다.');
    }, 500);
  }
}

// ========== 8. 전화번호 자동 포맷팅 ==========
function formatPhoneNumber(input) {
  let value = input.value.replace(/\D/g, ''); // 숫자만 남기기

  if (value.length <= 3) {
    input.value = value;
  } else if (value.length <= 7) {
    input.value = value.slice(0, 3) + '-' + value.slice(3);
  } else if (value.length <= 11) {
    input.value = value.slice(0, 3) + '-' + value.slice(3, 7) + '-' + value.slice(7);
  } else {
    input.value = value.slice(0, 3) + '-' + value.slice(3, 7) + '-' + value.slice(7, 11);
  }
}

// ========== 이벤트 리스너 등록 ==========
function initEventListeners() {
  // Scroll 이벤트
  let scrollTimeout;
  window.addEventListener('scroll', () => {
    if (scrollTimeout) {
      window.cancelAnimationFrame(scrollTimeout);
    }

    scrollTimeout = window.requestAnimationFrame(() => {
      handleHeaderScroll();
      handleScrollTopButton();
    });
  }, { passive: true });

  // Mobile Toggle
  if (mobileToggle) {
    mobileToggle.addEventListener('click', toggleMobileMenu);
  }

  // Nav Links - Smooth Scroll
  navLinks.forEach(link => {
    link.addEventListener('click', smoothScroll);
  });

  // Scroll to Top Button
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', scrollToTop);
  }

  // Contact Form
  if (contactForm) {
    contactForm.addEventListener('submit', handleFormSubmit);

    // 전화번호 입력 필드 포맷팅
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
      phoneInput.addEventListener('input', function() {
        formatPhoneNumber(this);
      });
    }
  }

  // 외부 클릭 시 모바일 메뉴 닫기
  document.addEventListener('click', (e) => {
    if (window.innerWidth <= 767 &&
        navMenu.classList.contains('active') &&
        !navMenu.contains(e.target) &&
        !mobileToggle.contains(e.target)) {
      closeMobileMenu();
    }
  });

  // ESC 키로 모바일 메뉴 닫기
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
      closeMobileMenu();
    }
  });

  // 윈도우 리사이즈 시 모바일 메뉴 초기화
  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      if (window.innerWidth > 767 && navMenu.classList.contains('active')) {
        closeMobileMenu();
      }
    }, 250);
  });
}

// ========== 9. 페이지 로드 시 초기화 ==========
function init() {
  // 초기 헤더 상태 설정
  handleHeaderScroll();
  handleScrollTopButton();

  // Hero 슬라이더 초기화
  initHeroSlider();

  // 이벤트 리스너 등록
  initEventListeners();

  // 페이지 로드 완료 로그
  console.log('상생나눔 웹사이트 v2.0 로드 완료');
}

// ========== 10. DOMContentLoaded ==========
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// ========== 11. 디버깅 헬퍼 (개발 환경용) ==========
if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
  console.log('🚀 개발 모드 활성화');
  console.log('📱 현재 뷰포트:', window.innerWidth, 'x', window.innerHeight);

  // 뷰포트 크기 변경 로그
  window.addEventListener('resize', () => {
    console.log('📱 뷰포트 변경:', window.innerWidth, 'x', window.innerHeight);
  });
}
