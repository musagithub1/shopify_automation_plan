document.addEventListener('DOMContentLoaded', function() {
    // Make table of contents collapsible
    const tocLinks = document.querySelectorAll('.table-of-contents a');
    
    tocLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 20,
                    behavior: 'smooth'
                });
                
                // Highlight the section briefly
                targetElement.classList.add('highlight');
                setTimeout(() => {
                    targetElement.classList.remove('highlight');
                }, 1500);
            }
        });
    });
    
    // Add smooth scrolling for all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            if (this.getAttribute('href') !== '#') {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 20,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // Make subsections collapsible
    const subsectionHeadings = document.querySelectorAll('.subsection h3');
    
    subsectionHeadings.forEach(heading => {
        heading.style.cursor = 'pointer';
        heading.innerHTML += ' <span class="toggle-icon">▼</span>';
        
        heading.addEventListener('click', function() {
            const content = this.parentElement.querySelectorAll(':scope > *:not(h3)');
            let isVisible = true;
            
            content.forEach(el => {
                if (el.style.display === 'none') {
                    el.style.display = '';
                    isVisible = true;
                } else {
                    el.style.display = 'none';
                    isVisible = false;
                }
            });
            
            const toggleIcon = this.querySelector('.toggle-icon');
            toggleIcon.textContent = isVisible ? '▼' : '►';
        });
    });
    
    // Add back-to-top button
    const backToTopButton = document.createElement('button');
    backToTopButton.textContent = '↑';
    backToTopButton.setAttribute('title', 'Back to Top');
    backToTopButton.classList.add('back-to-top');
    backToTopButton.style.position = 'fixed';
    backToTopButton.style.bottom = '20px';
    backToTopButton.style.right = '20px';
    backToTopButton.style.width = '40px';
    backToTopButton.style.height = '40px';
    backToTopButton.style.borderRadius = '50%';
    backToTopButton.style.backgroundColor = 'var(--primary-color)';
    backToTopButton.style.color = 'white';
    backToTopButton.style.border = 'none';
    backToTopButton.style.fontSize = '20px';
    backToTopButton.style.cursor = 'pointer';
    backToTopButton.style.display = 'none';
    backToTopButton.style.zIndex = '1000';
    
    document.body.appendChild(backToTopButton);
    
    backToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopButton.style.display = 'block';
        } else {
            backToTopButton.style.display = 'none';
        }
    });
    
    // Add section highlighting on scroll
    const sections = document.querySelectorAll('.main-section');
    const navLinks = document.querySelectorAll('.table-of-contents a');
    
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= sectionTop - 100) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
    
    // Add CSS for active link
    const style = document.createElement('style');
    style.textContent = `
        .table-of-contents a.active {
            color: var(--primary-dark);
            font-weight: bold;
        }
        
        .highlight {
            animation: highlight 1.5s ease-out;
        }
        
        @keyframes highlight {
            0% { background-color: rgba(92, 106, 196, 0.2); }
            100% { background-color: transparent; }
        }
        
        .toggle-icon {
            font-size: 0.8em;
            margin-left: 5px;
        }
        
        .back-to-top:hover {
            background-color: var(--primary-dark);
        }
    `;
    
    document.head.appendChild(style);
});