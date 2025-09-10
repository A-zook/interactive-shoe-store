// Enhanced Neuro Website JavaScript

document.addEventListener('DOMContentLoaded', function() {
    
    // Interactive color container
    const colorDivs = document.querySelectorAll('.orange, .purple, .green');
    const body = document.body;
    
    colorDivs.forEach(div => {
        div.addEventListener('click', function() {
            const color = this.className;
            switch(color) {
                case 'orange':
                    body.style.background = 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)';
                    break;
                case 'purple':
                    body.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
                    break;
                case 'green':
                    body.style.background = 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)';
                    break;
            }
        });
    });

    // Cart button interactions
    const cartButtons = document.querySelectorAll('.cart-btn');
    let cartCount = 0;
    
    cartButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            cartCount++;
            
            this.style.transform = 'scale(1.3)';
            this.style.background = 'linear-gradient(45deg, #4ade80, #22c55e)';
            
            setTimeout(() => {
                this.style.transform = 'scale(1)';
                this.style.background = 'linear-gradient(45deg, #f49661, #ff7b7b)';
            }, 300);
            
            const cartLink = document.querySelector('.cart a');
            cartLink.textContent = `Cart (${cartCount})`;
        });
    });

    // Add floating particles
    function createParticle() {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            width: 4px;
            height: 4px;
            background: rgba(244, 150, 97, 0.6);
            border-radius: 50%;
            pointer-events: none;
            z-index: -1;
            animation: floatUp 4s linear infinite;
        `;
        
        particle.style.left = Math.random() * 100 + 'vw';
        document.body.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 4000);
    }

    setInterval(createParticle, 500);

    // Add CSS animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatUp {
            0% { opacity: 0; transform: translateY(100vh); }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { opacity: 0; transform: translateY(-100px); }
        }
    `;
    document.head.appendChild(style);
});