$(document).ready(function(){
    $(window).scroll(function(){
        // sticky navbar on scroll script
        if(this.scrollY > 20){
            $('.navbar').addClass("sticky");
        }else{
            $('.navbar').removeClass("sticky");
        }
        
        // scroll-up button show/hide script
        if(this.scrollY > 500){
            $('.scroll-up-btn').addClass("show");
        }else{
            $('.scroll-up-btn').removeClass("show");
        }
    });

  


    


    // slide-up script
    $('.scroll-up-btn').click(function(){
        $('html').animate({scrollTop: 0});
        // removing smooth scroll on slide-up button click
        $('html').css("scrollBehavior", "auto");
    });

    $('.navbar .menu li a').click(function(){
        // applying again smooth scroll on menu items click
        $('html').css("scrollBehavior", "smooth");
    });

    // toggle menu/navbar script
    $('.menu-btn').click(function(){
        $('.navbar .menu').toggleClass("active");
        $('.menu-btn i').toggleClass("active");
    });

    // typing text animation script
    var typed = new Typed(".typing", {
        strings: ["YouTuber", "Developer", "Blogger", "Designer", "Freelancer"],
        typeSpeed: 100,
        backSpeed: 60,
        loop: true
    });

    var typed = new Typed(".typing-2", {
        strings: ["YouTuber", "Developer", "Blogger", "Designer", "Freelancer"],
        typeSpeed: 100,
        backSpeed: 60,
        loop: true
    });

    // owl carousel script
    $('.carousel').owlCarousel({
        margin: 20,
        loop: true,
        autoplay: true,
        autoplayTimeOut: 2000,
        autoplayHoverPause: true,
        responsive: {
            0:{
                items: 1,
                nav: false
            },
            600:{
                items: 2,
                nav: false
            },
            1000:{
                items: 3,
                nav: false
            }
        }
    });

    // Add to your form submission
    form.addEventListener('submit', async (e) => {
        try {
            // Show loading state
            button.classList.add('loading');
            // ... your submission code
        } catch (error) {
            // Show error message
            showError('Something went wrong. Please try again.');
        } finally {
            button.classList.remove('loading');
        }
    });

    // Add performance monitoring
    if (window.performance) {
        const timing = window.performance.timing;
        window.addEventListener('load', () => {
            console.log(`Page load time: ${timing.loadEventEnd - timing.navigationStart}ms`);
        });
    }

    // Add this to your script.js
    window.addEventListener('error', function(e) {
        if (e.target.tagName === 'LINK' && e.target.href.includes('font-awesome')) {
            // If FontAwesome fails to load, add a basic fallback
            const icons = document.querySelectorAll('.fas, .fab, .far, .fa');
            icons.forEach(icon => {
                icon.style.fontFamily = 'Arial';
                // Add basic fallback symbols
                if (icon.classList.contains('fa-bars')) icon.textContent = '☰';
                if (icon.classList.contains('fa-angle-up')) icon.textContent = '↑';
                // Add more fallbacks as needed
            });
        }
    });
});