// IntersectionObserver for in-page posts and feature cards animation
      (function(){
        const io = new IntersectionObserver((entries)=>{
          entries.forEach(e=>{
            if(e.isIntersecting){
              const el = e.target;
              const idx = parseInt(getComputedStyle(el).getPropertyValue('--i')) || 0;
              el.style.transitionDelay = (idx * 110) + 'ms';
              el.classList.add('visible');
            }
          });
        },{threshold:0.12});
        document.querySelectorAll('.post-card[data-io], .feature-card[data-io]').forEach(n=>io.observe(n));
      })();
      
      (function(){
        const header = document.querySelector('.header');
        if(!header) return;
        const HIDE_DELAY = 2500; // milliseconds to wait before hiding when idle
        let hideTimer = null;

        function showHeader(){
          header.classList.remove('hidden');
        }

        function hideHeader(){
          // don't hide background if user is at the very top
          if (window.scrollY <= 24) return;
          header.classList.add('hidden');
        }

        function handleScroll(){
          // always show when user scrolls
          showHeader();
          if (window.scrollY > 24) header.classList.add('scrolled');
          else header.classList.remove('scrolled');

          // reset hide timer
          if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; }
          hideTimer = setTimeout(hideHeader, HIDE_DELAY);
        }

        // show header if mouse moves near top (helps discoverability)
        function handleMouseMove(e){
          if (e.clientY < 80) showHeader();
        }

        // cancel hide while hovering the header
        header.addEventListener('mouseenter', ()=>{
          if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; }
          showHeader();
        });
        header.addEventListener('mouseleave', ()=>{
          if (window.scrollY > 24) hideTimer = setTimeout(hideHeader, HIDE_DELAY);
        });

        document.addEventListener('scroll', handleScroll, {passive:true});
        document.addEventListener('mousemove', handleMouseMove, {passive:true});

        // initial run
        handleScroll();
      })();