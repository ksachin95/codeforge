document.addEventListener('DOMContentLoaded', () => {
  
  /* --- Mobile Navigation Menu --- */
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      mobileToggle.textContent = navMenu.classList.contains('open') ? '✕' : '☰';
    });

    // Close menu when navigation link is clicked
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        mobileToggle.textContent = '☰';
      });
    });
  }

  /* --- Terminal Playground / Compiler Simulator --- */
  const tabs = document.querySelectorAll('.terminal-tab');
  const runBtn = document.getElementById('run-btn');
  const runStatus = document.getElementById('run-status');
  const terminalConsole = document.getElementById('terminal-console');
  const consoleOutput = document.getElementById('console-output');

  let currentLang = 'c';

  const mockPrograms = {
    c: {
      compileCmd: 'gcc main.c -o main',
      compileMsg: 'Compiling core symbols...',
      execCmd: './main',
      output: [
        'Welcome to CodeForge!',
        'Mastering C foundations...',
        '--------------------------------',
        'Execution finished. Exit code: 0'
      ]
    },
    cpp: {
      compileCmd: 'g++ main.cpp -o main',
      compileMsg: 'Resolving template symbols and STL bindings...',
      execCmd: './main',
      output: [
        'Accelerating with C++!',
        'OOP & STL mastery unlocked.',
        '--------------------------------',
        'Execution finished. Exit code: 0'
      ]
    },
    java: {
      compileCmd: 'javac Main.java',
      compileMsg: 'Generating JVM bytecode (Main.class)...',
      execCmd: 'java Main',
      output: [
        'Java Enterprise Edition',
        'Write once, run anywhere!',
        '--------------------------------',
        'Execution finished. Exit code: 0'
      ]
    }
  };

  // Tab Switching
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      currentLang = tab.getAttribute('data-lang');

      // Hide all editors
      document.querySelectorAll('.code-container').forEach(container => {
        container.style.display = 'none';
      });

      // Show selected language editor
      const activeEditor = document.getElementById(`code-${currentLang}`);
      if (activeEditor) activeEditor.style.display = 'block';

      // Reset console state
      runStatus.textContent = 'Press Run to compile & execute';
      terminalConsole.classList.remove('show');
      consoleOutput.textContent = '';
      runBtn.disabled = false;
      runBtn.classList.remove('running');
    });
  });

  // Code Simulation Runner
  if (runBtn) {
    runBtn.addEventListener('click', () => {
      runBtn.classList.add('running');
      runBtn.disabled = true;
      terminalConsole.classList.add('show');
      consoleOutput.innerHTML = '';
      
      const config = mockPrograms[currentLang];
      
      // Step 1: Print Compile command and wait
      consoleOutput.innerHTML = `<span style="color:#64748b;">$ ${config.compileCmd}</span><br>`;
      runStatus.textContent = config.compileMsg;

      setTimeout(() => {
        // Step 2: Print Exec command
        consoleOutput.innerHTML += `<span style="color:#64748b;">$ ${config.execCmd}</span><br>`;
        runStatus.textContent = 'Running binary...';

        setTimeout(() => {
          runStatus.textContent = 'Program finished successfully.';
          runBtn.classList.remove('running');
          runBtn.disabled = false;
          
          // Step 3: Print program output line by line with a small delay
          let lineIndex = 0;
          function printNextLine() {
            if (lineIndex < config.output.length) {
              const line = config.output[lineIndex];
              const isMetaLine = line.includes('---') || line.includes('Exit code');
              const color = isMetaLine ? '#64748b' : '#38bdf8';
              consoleOutput.innerHTML += `<span style="color:${color};">${line}</span><br>`;
              lineIndex++;
              setTimeout(printNextLine, 150);
            }
          }
          printNextLine();
        }, 600);
      }, 1000);
    });
  }

  /* --- FAQ Accordion Toggles --- */
  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(item => {
    const header = item.querySelector('.faq-header');
    const body = item.querySelector('.faq-body');

    if (header && body) {
      header.addEventListener('click', () => {
        const isOpen = item.classList.contains('active');
        
        // Close all other FAQ items
        faqItems.forEach(otherItem => {
          otherItem.classList.remove('active');
          const otherBody = otherItem.querySelector('.faq-body');
          if (otherBody) otherBody.style.maxHeight = '0px';
        });

        // Toggle selected item
        if (!isOpen) {
          item.classList.add('active');
          body.style.maxHeight = body.scrollHeight + 'px';
        } else {
          item.classList.remove('active');
          body.style.maxHeight = '0px';
        }
      });
    }
  });

  /* --- Form Validation and Toast System --- */
  const enrollmentForm = document.getElementById('enrollment-form');
  const toastContainer = document.getElementById('toast-container');

  function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = 'toast';
    if (type === 'error') {
      toast.style.borderColor = '#ef4444';
    }
    toast.innerHTML = `
      <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" style="color: ${type === 'error' ? '#ef4444' : '#10b981'}">
        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
      </svg>
      <span>${message}</span>
    `;
    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(20px) scale(0.95)';
      toast.style.transition = 'all 0.3s ease-in-out';
      setTimeout(() => {
        toast.remove();
      }, 300);
    }, 4000);
  }

  if (enrollmentForm) {
    enrollmentForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const phone = document.getElementById('phone');
      const course = document.getElementById('course');
      const submitBtn = document.getElementById('submit-btn');

      // Clear previous custom styles
      [name, email, phone, course].forEach(input => {
        if (input) input.style.borderColor = '';
      });

      // Basic Client Side Validations
      if (!name.value.trim()) {
        name.style.borderColor = '#ef4444';
        name.focus();
        showToast('Please enter your full name.', 'error');
        return;
      }

      if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        email.style.borderColor = '#ef4444';
        email.focus();
        showToast('Please enter a valid email address.', 'error');
        return;
      }

      if (!phone.value.trim() || phone.value.replace(/\D/g, '').length < 8) {
        phone.style.borderColor = '#ef4444';
        phone.focus();
        showToast('Please enter a valid phone number.', 'error');
        return;
      }

      if (!course.value) {
        course.style.borderColor = '#ef4444';
        course.focus();
        showToast('Please choose a preferred language track.', 'error');
        return;
      }

      // Valid form flow
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending Inquiry...';

      setTimeout(() => {
        showToast('Inquiry sent! Our counselors will contact you shortly.', 'success');
        enrollmentForm.reset();
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Inquiry';
      }, 1500);
    });
  }

  // Newsletter form submission
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector('.newsletter-input');
      if (input && input.value.trim()) {
        const btn = newsletterForm.querySelector('.btn-newsletter');
        btn.disabled = true;
        btn.textContent = '✓';
        
        setTimeout(() => {
          showToast('Thank you for subscribing to our newsletter!', 'success');
          input.value = '';
          btn.disabled = false;
          btn.textContent = '➔';
        }, 1000);
      }
    });
  }

  /* --- Navigation Link Highlighter (IntersectionObserver) --- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const observerOptions = {
    root: null,
    rootMargin: '-30% 0px -60% 0px',
    threshold: 0
  };

  const observerCallback = (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const activeId = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${activeId}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  };

  const observer = new IntersectionObserver(observerCallback, observerOptions);
  sections.forEach(section => observer.observe(section));
});
