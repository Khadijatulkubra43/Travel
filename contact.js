 
      // DOM Elements
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const navLinks = document.getElementById('navLinks');
        const cartIcon = document.getElementById('cartIcon');
        const cartDropdown = document.getElementById('cartDropdown');
        const cartCount = document.getElementById('cartCount');
        const cartItems = document.getElementById('cartItems');
        const cartTotal = document.getElementById('cartTotal');
        const closeCart = document.getElementById('closeCart');
        const checkoutBtn = document.getElementById('checkoutBtn');
        const viewCart = document.getElementById('viewCart');
        const profileIcon = document.getElementById('profileIcon');
        const profileDropdown = document.getElementById('profileDropdown');
        const logoutBtn = document.getElementById('logoutBtn');
        const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
        const addPackageBtns = document.querySelectorAll('.add-package-btn');
        const toast = document.getElementById('toast');
        const toastMessage = document.getElementById('toast-message');
        const inquiryForm = document.getElementById('inquiryForm');
        
        // Shopping Cart Data
        let cart = JSON.parse(localStorage.getItem('grindstoneCart')) || [];
        
        // User Data (simulated)
        const user = {
            name: "Alex Johnson",
            email: "alex@example.com",
            avatar: "https://randomuser.me/api/portraits/men/32.jpg"
        };
        
        // Update cart display
        function updateCartDisplay() {
            // Update cart count
            cartCount.textContent = cart.length;
            
            // Update cart items
            cartItems.innerHTML = '';
            
            if (cart.length === 0) {
                cartItems.innerHTML = `
                    <div class="empty-cart-message" style="text-align: center; color: var(--gray); padding: 30px 0;">
                        <i class="fas fa-shopping-cart" style="font-size: 40px; margin-bottom: 15px; opacity: 0.3;"></i>
                        <p>Your cart is empty</p>
                    </div>
                `;
                cartTotal.textContent = '$0';
                return;
            }
            
            let total = 0;
            
            cart.forEach((item, index) => {
                total += item.price;
                
                const cartItem = document.createElement('div');
                cartItem.className = 'cart-item';
                cartItem.innerHTML = `
                    <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                    <div class="cart-item-details">
                        <h4>${item.name}</h4>
                        <div class="cart-item-price">$${item.price}</div>
                    </div>
                    <button class="cart-item-remove" data-index="${index}">
                        <i class="fas fa-times"></i>
                    </button>
                `;
                cartItems.appendChild(cartItem);
            });
            
            cartTotal.textContent = `$${total}`;
            
            // Add event listeners to remove buttons
            document.querySelectorAll('.cart-item-remove').forEach(btn => {
                btn.addEventListener('click', function() {
                    const index = parseInt(this.getAttribute('data-index'));
                    removeFromCart(index);
                });
            });
        }
        
        // Add item to cart
        function addToCart(item) {
            cart.push(item);
            localStorage.setItem('grindstoneCart', JSON.stringify(cart));
            updateCartDisplay();
            
            // Show toast notification
            showToast(`${item.name} added to cart`);
            
            // Animate cart icon
            cartIcon.style.transform = 'scale(1.2)';
            setTimeout(() => {
                cartIcon.style.transform = 'scale(1)';
            }, 300);
        }
        
        // Remove item from cart
        function removeFromCart(index) {
            const removedItem = cart[index];
            cart.splice(index, 1);
            localStorage.setItem('grindstoneCart', JSON.stringify(cart));
            updateCartDisplay();
            showToast(`${removedItem.name} removed from cart`);
        }
        
        // Show toast notification
        function showToast(message) {
            toastMessage.textContent = message;
            toast.classList.add('active');
            
            setTimeout(() => {
                toast.classList.remove('active');
            }, 3000);
        }
        
        // Checkout functionality
        function checkout() {
            if (cart.length === 0) {
                alert('Your cart is empty! Add some items before checking out.');
                return;
            }
            
            const total = cart.reduce((sum, item) => sum + item.price, 0);
            const itemCount = cart.length;
            
            const confirmCheckout = confirm(`Checkout ${itemCount} item(s) for $${total}?`);
            
            if (confirmCheckout) {
                alert(`Thank you for your purchase! Your order of $${total} has been placed successfully.`);
                cart = [];
                localStorage.setItem('grindstoneCart', JSON.stringify(cart));
                updateCartDisplay();
                cartDropdown.classList.remove('active');
                showToast('Order placed successfully!');
            }
        }
        
        // Mobile Menu Toggle
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileMenuBtn.innerHTML = navLinks.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
        
        // Cart Icon Click
        cartIcon.addEventListener('click', (e) => {
            e.stopPropagation();
            cartDropdown.classList.toggle('active');
            profileDropdown.classList.remove('active');
        });
        
        // Close Cart
        closeCart.addEventListener('click', () => {
            cartDropdown.classList.remove('active');
        });
        
        // Profile Icon Click
        profileIcon.addEventListener('click', (e) => {
            e.stopPropagation();
            profileDropdown.classList.toggle('active');
            cartDropdown.classList.remove('active');
        });
        
        // Close dropdowns when clicking outside
        document.addEventListener('click', (e) => {
            if (!cartIcon.contains(e.target) && !cartDropdown.contains(e.target)) {
                cartDropdown.classList.remove('active');
            }
            
            if (!profileIcon.contains(e.target) && !profileDropdown.contains(e.target)) {
                profileDropdown.classList.remove('active');
            }
            
            if (!mobileMenuBtn.contains(e.target) && !navLinks.contains(e.target) && window.innerWidth <= 768) {
                navLinks.classList.remove('active');
                mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
            }
        });
        
        // Checkout button
        checkoutBtn.addEventListener('click', checkout);
        
        // View Cart button
        viewCart.addEventListener('click', () => {
            if (cart.length === 0) {
                alert('Your cart is empty!');
            } else {
                alert(`You have ${cart.length} item(s) in your cart. Total: $${cart.reduce((sum, item) => sum + item.price, 0)}`);
            }
        });
        
        // Logout functionality
        logoutBtn.addEventListener('click', () => {
            const confirmLogout = confirm('Are you sure you want to logout?');
            if (confirmLogout) {
                // In a real app, you would clear the user session here
                alert('Logged out successfully!');
                profileDropdown.classList.remove('active');
                showToast('Logged out successfully');
            }
        });
        
        // Add to Cart buttons for destinations
        addToCartBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const item = {
                    id: this.getAttribute('data-id'),
                    name: this.getAttribute('data-name'),
                    price: parseInt(this.getAttribute('data-price')),
                    image: this.getAttribute('data-image')
                };
                
                addToCart(item);
            });
        });
        
        // Add to Cart buttons for packages
        addPackageBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const item = {
                    id: this.getAttribute('data-id'),
                    name: this.getAttribute('data-name'),
                    price: parseInt(this.getAttribute('data-price')),
                    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1520&q=80'
                };
                
                addToCart(item);
            });
        });
        
        // Form submission
        inquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const destination = document.getElementById('destination').value;
            
            alert(`Thank you, ${name}! We'll contact you at ${email} soon about your trip to ${destination || 'your chosen destination'}.`);
            
            inquiryForm.reset();
        });
        
        // Contact Form Submission
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const formData = {
                name: document.getElementById('fullName').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                destination: document.getElementById('destination').value,
                message: document.getElementById('message').value,
                timestamp: new Date().toISOString()
            };
            
            // In a real application, you would send this data to a server
            // For this demo, we'll just show a success message
            
            // Show success message
            successMessage.classList.add('show');
            
            // Reset form
            contactForm.reset();
            
            // Hide success message after 5 seconds
            setTimeout(() => {
                successMessage.classList.remove('show');
            }, 5000);
            
            // Log form data (for demo purposes)
            console.log('Form submitted:', formData);
        });
        
        // Mobile Menu Toggle
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileMenuBtn.innerHTML = navLinks.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
        
        // Close mobile menu when clicking a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
            });
        });
        
        // Initialize cart display
        updateCartDisplay();
        
        // Header scroll effect
        window.addEventListener('scroll', () => {
            const header = document.querySelector('.header');
            if (window.scrollY > 50) {
                header.style.padding = '15px 0';
                header.style.backdropFilter = 'blur(20px)';
            } else {
                header.style.padding = '20px 0';
                header.style.backdropFilter = 'blur(10px)';
            }
        });
        
        // Add hover animation to contact cards
        document.addEventListener('DOMContentLoaded', () => {
            const contactCards = document.querySelectorAll('.contact-info-card, .why-item');
            contactCards.forEach(card => {
                card.addEventListener('mouseenter', () => {
                    card.style.transform = 'translateY(-10px)';
                    card.style.boxShadow = '0 15px 40px rgba(255, 193, 7, 0.1)';
                });
                
                card.addEventListener('mouseleave', () => {
                    card.style.transform = 'translateY(0)';
                    card.style.boxShadow = '';
                });
            });
            
            // Form field focus effects
            const formControls = document.querySelectorAll('.form-control');
            formControls.forEach(control => {
                control.addEventListener('focus', () => {
                    control.parentElement.style.transform = 'translateY(-2px)';
                });
                
                control.addEventListener('blur', () => {
                    control.parentElement.style.transform = 'translateY(0)';
                });
            });
            
            // Auto-hide success message on click
            successMessage.addEventListener('click', () => {
                successMessage.classList.remove('show');
            });
        });
        
        // WhatsApp click handler
        document.querySelector('a[href*="whatsapp"]').addEventListener('click', function(e) {
            if (!confirm('Open WhatsApp to contact our travel consultants?')) {
                e.preventDefault();
            }
        });
   