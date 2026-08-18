import { supabase } from './lib/supabase.js';
import { initTranslations } from './translate.js';

document.addEventListener('DOMContentLoaded', () => {
  initTranslations();
  const loginCard = document.getElementById('login-card');
  const signupCard = document.getElementById('signup-card');
  const dashboardCard = document.getElementById('dashboard-card');
  const goToSignup = document.getElementById('go-to-signup');
  const goToLogin = document.getElementById('go-to-login');

  // Check active session on load
  async function checkSession() {
    if (!supabase) {
      console.warn('Supabase is not configured.');
      return;
    }
    try {
      const { data: { session }, error } = await supabase.auth.getSession();
      if (error) throw error;

      if (session) {
        if (session.user.email === 'wp.white.prime@gmail.com') {
          window.location.href = '/admin.html';
          return;
        }

        if (dashboardCard) {
          // Hide Login & Signup forms
          if (loginCard) loginCard.style.display = 'none';
          if (signupCard) signupCard.style.display = 'none';
          
          // Show Dashboard
          dashboardCard.style.display = 'block';

          const user = session.user;
        const metadata = user.user_metadata || {};

        // Fill user details in elements
        const nameVal = document.getElementById('db-user-name');
        const phoneVal = document.getElementById('db-user-phone');
        const emailVal = document.getElementById('db-user-email');

        if (nameVal) {
          const firstName = metadata.first_name || '';
          const lastName = metadata.last_name || '';
          nameVal.textContent = `${firstName} ${lastName}`.trim() || 'شريك وايت برايم';
        }

        if (phoneVal) {
          phoneVal.textContent = metadata.phone_number || 'غير مسجل';
        }

        if (emailVal) {
          emailVal.textContent = user.email || 'غير مسجل';
        }
      }
    }
  } catch (err) {
      console.error('Session check error:', err);
    }
  }

  checkSession();

  // Handle Logout
  const logoutBtn = document.getElementById('btn-logout');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', async (e) => {
      e.preventDefault();
      logoutBtn.disabled = true;
      logoutBtn.innerHTML = 'جاري تسجيل الخروج...';
      
      try {
        await supabase.auth.signOut();
        window.location.reload();
      } catch (err) {
        console.error('Logout error:', err);
        logoutBtn.disabled = false;
        logoutBtn.innerHTML = `تسجيل الخروج <span class="btn-arrow">←</span>`;
      }
    });
  }

  // Toggle Forms
  if (goToSignup && goToLogin) {
    goToSignup.addEventListener('click', (e) => {
      e.preventDefault();
      loginCard.style.display = 'none';
      signupCard.style.display = 'block';
      clearMessages();
    });

    goToLogin.addEventListener('click', (e) => {
      e.preventDefault();
      signupCard.style.display = 'none';
      loginCard.style.display = 'block';
      clearMessages();
    });
  }

  // Create feedback containers
  const loginForm = document.getElementById('form-login');
  const signupForm = document.getElementById('form-signup');

  const loginFeedback = document.createElement('div');
  loginFeedback.className = 'auth-feedback font-mono';
  loginFeedback.style.cssText = 'display: none; margin-bottom: 1.25rem; font-size: 0.9rem; padding: 0.75rem; border-left: 2px solid var(--accent); background: rgba(178, 144, 88, 0.05);';
  if (loginForm) loginForm.insertBefore(loginFeedback, loginForm.firstChild);

  const signupFeedback = document.createElement('div');
  signupFeedback.className = 'auth-feedback font-mono';
  signupFeedback.style.cssText = 'display: none; margin-bottom: 1.25rem; font-size: 0.9rem; padding: 0.75rem; border-left: 2px solid var(--accent); background: rgba(178, 144, 88, 0.05);';
  if (signupForm) signupForm.insertBefore(signupFeedback, signupForm.firstChild);

  function clearMessages() {
    loginFeedback.style.display = 'none';
    signupFeedback.style.display = 'none';
  }

  // 1. Handle Login
  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('login-email').value;
      const password = document.getElementById('login-password').value;
      const submitBtn = loginForm.querySelector('.auth-submit-btn');

      submitBtn.disabled = true;
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = 'جاري التحقق...';
      loginFeedback.style.display = 'none';

      if (!supabase) {
        loginFeedback.style.display = 'block';
        loginFeedback.style.color = '#ff6b6b';
        loginFeedback.style.borderColor = '#ff6b6b';
        loginFeedback.textContent = 'بوابة البيانات غير مهيأة. يرجى إضافة مفاتيح Supabase في إعدادات Vercel لتتمكن من تسجيل الدخول.';
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        return;
      }

      try {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password
        });

        if (error) throw error;

        loginFeedback.style.display = 'block';
        loginFeedback.style.color = '#B29058';
        loginFeedback.style.borderColor = '#B29058';
        loginFeedback.textContent = 'تم تسجيل الدخول بنجاح! جاري تحويلك...';

        setTimeout(() => {
          if (email === 'wp.white.prime@gmail.com') {
            window.location.href = '/admin.html';
          } else {
            window.location.href = '/';
          }
        }, 1500);

      } catch (err) {
        console.error(err);
        loginFeedback.style.display = 'block';
        loginFeedback.style.color = '#ff6b6b';
        loginFeedback.style.borderColor = '#ff6b6b';
        loginFeedback.textContent = translateError(err.message);
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
      }
    });
  }

  // 2. Handle Sign Up
  if (signupForm) {
    signupForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const firstName = document.getElementById('signup-firstname').value;
      const lastName = document.getElementById('signup-lastname').value;
      const phone = document.getElementById('signup-phone').value;
      const email = document.getElementById('signup-email').value;
      const password = document.getElementById('signup-password').value;
      const submitBtn = signupForm.querySelector('.auth-submit-btn');

      submitBtn.disabled = true;
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = 'جاري تسجيل البيانات...';
      signupFeedback.style.display = 'none';

      if (!supabase) {
        signupFeedback.style.display = 'block';
        signupFeedback.style.color = '#ff6b6b';
        signupFeedback.style.borderColor = '#ff6b6b';
        signupFeedback.textContent = 'بوابة البيانات غير مهيأة. يرجى إضافة مفاتيح Supabase في إعدادات Vercel لتتمكن من إنشاء حساب.';
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        return;
      }

      try {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              first_name: firstName,
              last_name: lastName,
              phone_number: phone
            }
          }
        });

        if (error) throw error;

        // Log user profiles into client_profiles table
        if (data?.user) {
          try {
            await supabase.from('client_profiles').insert([
              {
                id: data.user.id,
                first_name: firstName,
                last_name: lastName,
                phone_number: phone,
                email: email,
                created_at: new Date().toISOString()
              }
            ]);
          } catch (profileErr) {
            console.error('Failed to log client profile in database:', profileErr);
          }
        }

        signupFeedback.style.display = 'block';
        signupFeedback.style.color = '#B29058';
        signupFeedback.style.borderColor = '#B29058';
        
        if (data?.user && data?.session === null) {
          signupFeedback.textContent = 'تم إنشاء الحساب بنجاح! الرجاء التحقق من بريدك الإلكتروني لتأكيد التسجيل.';
        } else {
          signupFeedback.textContent = 'تم إنشاء الحساب وتأكيده بنجاح! جاري تحويلك...';
          setTimeout(() => {
            if (email === 'wp.white.prime@gmail.com') {
              window.location.href = '/admin.html';
            } else {
              window.location.href = '/';
            }
          }, 1500);
        }

        signupForm.reset();

      } catch (err) {
        console.error(err);
        signupFeedback.style.display = 'block';
        signupFeedback.style.color = '#ff6b6b';
        signupFeedback.style.borderColor = '#ff6b6b';
        signupFeedback.textContent = translateError(err.message);
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
      }
    });
  }

  function translateError(msg) {
    if (msg.includes('Invalid login credentials')) {
      return 'بيانات الدخول غير صحيحة. يرجى التحقق من البريد الإلكتروني وكلمة المرور.';
    }
    if (msg.includes('User already registered')) {
      return 'هذا البريد الإلكتروني مسجل بالفعل. يرجى تسجيل الدخول.';
    }
    if (msg.includes('Password should be at least')) {
      return 'يجب أن تكون كلمة المرور مكونة من 6 أحرف على الأقل.';
    }
    if (msg.includes('Signup requires a valid email')) {
      return 'يرجى إدخال بريد إلكتروني صالح.';
    }
    return `خطأ في العملية: ${msg}`;
  }
});
