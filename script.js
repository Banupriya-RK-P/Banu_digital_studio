 const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbx5R4jkb3iF-xXBhFh2CqWDNvYWcSdqsqb0jL2ic7-ZaNAapQbdvFZcT5ExLFPK4v2jOg/exec';

        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();

            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;

            if (!name || !email) {
                showError();
                return;
            }

            const submitButton = this.querySelector('button[type="submit"]');
            submitButton.disabled = true;
            submitButton.textContent = 'Sending...';

            const url = SCRIPT_URL + '?' + new URLSearchParams({
                name: name,
                email: email,
                phone: phone
            });

            fetch(url, {
                method: 'GET',
                mode: 'no-cors'
            })
            .then(() => {
                showSuccess();
                document.getElementById('contactForm').reset();
                submitButton.disabled = false;
                submitButton.textContent = 'Send Message';
            })
            .catch(() => {
                showError();
                submitButton.disabled = false;
                submitButton.textContent = 'Send Message';
            });
        });

        function showSuccess() {
            const successMsg = document.getElementById('successMessage');
            successMsg.style.display = 'block';
            setTimeout(() => {
                successMsg.style.display = 'none';
            }, 5000);
        }

        function showError() {
            const errorMsg = document.getElementById('errorMessage');
            errorMsg.style.display = 'block';
            setTimeout(() => {
                errorMsg.style.display = 'none';
            }, 5000);
        }

        document.querySelectorAll('.faq-question').forEach(question => {
            question.addEventListener('click', function() {
                this.parentElement.classList.toggle('open');
            });
        });

        // PORTFOLIO GALLERY
        let currentImageIndex = 0;
        const galleryItems = document.querySelectorAll('.gallery-item');
        const totalImages = galleryItems.length;

        function openGallery() {
            document.getElementById('galleryModal').classList.add('active');
            currentImageIndex = 0;
            showImage(0);
        }

        function closeGallery() {
            document.getElementById('galleryModal').classList.remove('active');
        }

        function showImage(index) {
            galleryItems.forEach(item => item.classList.remove('active'));
            galleryItems[index].classList.add('active');
            document.getElementById('galleryCounter').textContent = index + 1;
            
            const prevBtn = document.getElementById('prevBtn');
            const nextBtn = document.getElementById('nextBtn');
            
            prevBtn.disabled = index === 0;
            nextBtn.disabled = index === totalImages - 1;
        }

        function nextImage() {
            if (currentImageIndex < totalImages - 1) {
                currentImageIndex++;
                showImage(currentImageIndex);
            }
        }

        function previousImage() {
            if (currentImageIndex > 0) {
                currentImageIndex--;
                showImage(currentImageIndex);
            }
        }

        document.getElementById('galleryModal').addEventListener('click', function(e) {
            if (e.target === this) {
                closeGallery();
            }
        });

        document.addEventListener('keydown', function(e) {
            if (document.getElementById('galleryModal').classList.contains('active')) {
                if (e.key === 'ArrowRight') nextImage();
                if (e.key === 'ArrowLeft') previousImage();
                if (e.key === 'Escape') closeGallery();
            }
        });
