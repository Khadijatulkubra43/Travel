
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
        // Package Data
        const packages = {
            1: {
                title: "Dubai Getaway",
                emoji: "🌴",
                duration: "5 Days / 4 Nights",
                price: "From $699",
                image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                includes: ["Flight", "Hotel Accommodation", "City Tour", "Desert Safari", "Daily Breakfast"],
                description: "Experience the luxury and excitement of Dubai with our comprehensive getaway package. From the world's tallest building to thrilling desert adventures, this package offers the perfect introduction to this dazzling city.",
                itinerary: [
                    "Day 1: Arrival in Dubai, hotel check-in, free time",
                    "Day 2: Dubai city tour including Burj Khalifa, Dubai Mall, and Dubai Fountain",
                    "Day 3: Desert safari with dune bashing, camel ride, and BBQ dinner",
                    "Day 4: Visit Palm Jumeirah, Atlantis, and Dubai Marina",
                    "Day 5: Last-minute shopping, departure"
                ],
                category: "international"
            },
            2: {
                title: "Hunza Valley Tour",
                emoji: "🏔️",
                duration: "7 Days / 6 Nights",
                price: "From PKR 85,000",
                image: "https://images.unsplash.com/photo-1564574662336-88c9f5a6c8d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
                includes: ["Transportation", "Hotel Accommodation", "Guided Sightseeing", "All Meals", "Trekking Guide"],
                description: "Discover the breathtaking beauty of Hunza Valley, known for its stunning mountain scenery, friendly locals, and rich culture. This adventure package takes you through some of Pakistan's most spectacular landscapes.",
                itinerary: [
                    "Day 1: Arrival in Islamabad, travel to Naran",
                    "Day 2: Journey to Hunza, stop at Nanga Parbat viewpoint",
                    "Day 3: Visit Karimabad, Baltit and Altit forts",
                    "Day 4: Excursion to Attabad Lake and Passu Cones",
                    "Day 5: Rakaposhi base camp trek",
                    "Day 6: Free day for exploration and shopping",
                    "Day 7: Return to Islamabad, departure"
                ],
                category: "adventure"
            },
            3: {
                title: "Bali Honeymoon Package",
                emoji: "🌊",
                duration: "6 Days / 5 Nights",
                price: "From $899",
                image: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1172&q=80",
                includes: ["Luxury Resort Stay", "Sightseeing Tours", "Airport Transfers", "Romantic Dinner", "Spa Session"],
                description: "Celebrate your love in paradise with our romantic Bali honeymoon package. Experience luxury resorts, beautiful beaches, and cultural wonders in this perfect getaway for couples.",
                itinerary: [
                    "Day 1: Arrival in Bali, transfer to luxury resort",
                    "Day 2: Ubud tour - Monkey Forest, rice terraces, art market",
                    "Day 3: Beach day with water sports, sunset dinner cruise",
                    "Day 4: Temple tour - Uluwatu, Tanah Lot with Kecak dance",
                    "Day 5: Couples spa treatment, romantic beach dinner",
                    "Day 6: Free time, departure"
                ],
                category: "honeymoon"
            },
            4: {
                title: "Turkey Explorer",
                emoji: "🕌",
                duration: "8 Days / 7 Nights",
                price: "From $1,199",
                image: "https://images.unsplash.com/photo-1524231757912-21f4d509b0f3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1471&q=80",
                includes: ["Flights", "Hotel Accommodation", "Guided Tours", "Daily Breakfast", "Bosphorus Cruise"],
                description: "Journey through Turkey's rich history and diverse landscapes, from the bustling bazaars of Istanbul to the fairy chimneys of Cappadocia. Experience the crossroads of civilizations.",
                itinerary: [
                    "Day 1: Arrival in Istanbul, hotel check-in",
                    "Day 2: Istanbul tour - Hagia Sophia, Blue Mosque, Grand Bazaar",
                    "Day 3: Bosphorus cruise, Topkapi Palace, Spice Market",
                    "Day 4: Flight to Cappadocia, sunset viewpoint",
                    "Day 5: Hot air balloon ride, Goreme Open Air Museum",
                    "Day 6: Underground city, pottery workshop",
                    "Day 7: Return to Istanbul, free day for shopping",
                    "Day 8: Departure"
                ],
                category: "international"
            }
        };
        
       
        // Filter packages
        categoryBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                // Update active button
                categoryBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                
                const category = this.getAttribute('data-category');
                const packageCards = document.querySelectorAll('.package-card');
                
                packageCards.forEach(card => {
                    if (category === 'all' || card.getAttribute('data-category') === category) {
                        card.style.display = 'block';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, 10);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
        
        // View package details
        viewDetailsBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const packageId = this.getAttribute('data-id');
                const packageData = packages[packageId];
                
                if (packageData) {
                    // Create modal content
                    modalBody.innerHTML = `
                        <img src="${packageData.image}" alt="${packageData.title}" class="package-image" style="width: 100%; height: 300px; object-fit: cover; border-radius: var(--border-radius) var(--border-radius) 0 0;">
                        
                        <div style="padding: 40px;">
                            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 30px;">
                                <div>
                                    <h2 style="font-size: 28px; color: var(--light); margin-bottom: 10px;">${packageData.emoji} ${packageData.title}</h2>
                                    <div style="display: flex; align-items: center; gap: 8px; color: var(--gray);">
                                        <i class="fas fa-clock"></i> ${packageData.duration}
                                    </div>
                                </div>
                                <div style="font-size: 24px; font-weight: 700; color: var(--primary-yellow);">
                                    ${packageData.price}
                                </div>
                            </div>
                            
                            <div style="margin-bottom: 30px;">
                                <h3 style="color: var(--primary-yellow); margin-bottom: 15px; font-size: 20px;">Package Description</h3>
                                <p style="color: var(--light); line-height: 1.7;">${packageData.description}</p>
                            </div>
                            
                            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 30px; margin-bottom: 30px;">
                                <div>
                                    <h3 style="color: var(--primary-yellow); margin-bottom: 15px; font-size: 20px;">What's Included</h3>
                                    <ul style="list-style: none; padding-left: 0;">
                                        ${packageData.includes.map(item => `<li style="color: var(--light); margin-bottom: 10px; padding-left: 20px; position: relative;">
                                            <span style="color: var(--primary-yellow); position: absolute; left: 0;">✓</span> ${item}
                                        </li>`).join('')}
                                    </ul>
                                </div>
                                
                                <div>
                                    <h3 style="color: var(--primary-yellow); margin-bottom: 15px; font-size: 20px;">Itinerary</h3>
                                    <ul style="list-style: none; padding-left: 0;">
                                        ${packageData.itinerary.map(item => `<li style="color: var(--light); margin-bottom: 10px; padding-left: 20px; position: relative;">
                                            <span style="color: var(--primary-yellow); position: absolute; left: 0;">•</span> ${item}
                                        </li>`).join('')}
                                    </ul>
                                </div>
                            </div>
                            
                            <div style="display: flex; gap: 15px; margin-top: 30px;">
                                <button class="btn btn-primary" id="modalBookBtn" data-id="${packageId}" data-name="${packageData.title}" data-price="${packageData.price.replace(/[^0-9]/g, '')}">
                                    <i class="fas fa-calendar-check"></i> Book This Package
                                </button>
                                <button class="btn btn-secondary" id="modalContactBtn">
                                    <i class="fas fa-headset"></i> Contact for Customization
                                </button>
                            </div>
                        </div>
                    `;
                    
                    // Set up booking button in modal
                    document.getElementById('modalBookBtn').addEventListener('click', function() {
                        const item = {
                            id: this.getAttribute('data-id'),
                            name: this.getAttribute('data-name'),
                            price: parseInt(this.getAttribute('data-price')),
                            image: packageData.image
                        };
                        
                        addToCart(item);
                        packageModal.classList.remove('active');
                        document.body.style.overflow = 'auto';
                    });
                    
                    // Set up contact button in modal
                    document.getElementById('modalContactBtn').addEventListener('click', function() {
                        packageModal.classList.remove('active');
                        document.body.style.overflow = 'auto';
                        window.location.href = 'contact.html';
                    });
                    
                    // Show modal
                    packageModal.classList.add('active');
                    document.body.style.overflow = 'hidden';
                }
            });
        });
        
        // Book now buttons
        bookNowBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const item = {
                    id: this.getAttribute('data-id'),
                    name: this.getAttribute('data-name'),
                    price: parseInt(this.getAttribute('data-price')),
                    image: this.closest('.package-card').querySelector('.package-image').src
                };
                
                addToCart(item);
            });
        });
        
        // Close modal
        modalClose.addEventListener('click', () => {
            packageModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
        
        // Close modal when clicking outside
        packageModal.addEventListener('click', (e) => {
            if (e.target === packageModal) {
                packageModal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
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
        
        // Add hover effect to package cards
        document.addEventListener('DOMContentLoaded', () => {
            const cards = document.querySelectorAll('.package-card');
            cards.forEach(card => {
                card.addEventListener('mouseenter', () => {
                    card.style.boxShadow = '0 25px 50px rgba(255, 193, 7, 0.15)';
                });
                
                card.addEventListener('mouseleave', () => {
                    card.style.boxShadow = '';
                });
            });
        });
  