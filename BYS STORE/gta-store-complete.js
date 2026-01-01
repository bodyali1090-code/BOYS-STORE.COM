// GTA Store Payment Flow
document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements
    const modal = document.getElementById('order-modal');
    const selectPackageBtns = document.querySelectorAll('.select-package');
    const closeBtn = document.querySelector('.close');
    const selectedPackageSpan = document.getElementById('selected-package');
    const selectedPriceSpan = document.getElementById('selected-price');
    const fileInputs = document.querySelectorAll('input[type="file"]');

    // Step navigation
    const nextToStep2Btn = document.getElementById('next-to-step2');
    const backToStep1Btn = document.getElementById('back-to-step1');
    const nextToStep3Btn = document.getElementById('next-to-step3');
    const nextToStep4Btn = document.getElementById('next-to-step4');
    const backToStep4Btn = document.getElementById('back-to-step4');
    const nextToStep5Btn = document.getElementById('next-to-step5');
    const backToStep5Btn = document.getElementById('back-to-step5');
    const submitOrderBtn = document.getElementById('submit-order');
    const openChatBtn = document.getElementById('open-chat');

    // Step elements
    const step1 = document.getElementById('step1');
    const step2 = document.getElementById('step2');
    const step3 = document.getElementById('step3');
    const step4 = document.getElementById('step4');
    const step5 = document.getElementById('step5');

    // Package selection
    const packageOptions = document.querySelectorAll('.package-option');

    // Payment options
    const paymentOptions = document.querySelectorAll('.payment-option');

    // Payment details sections
    const walletDetails = document.getElementById('wallet-details');
    const instapayDetails = document.getElementById('instapay-details');
    const visaDetails = document.getElementById('visa-details');

    // Form fields
    const walletNumber = document.getElementById('wallet-number');
    const instapayUsername = document.getElementById('instapay-username');
    const referenceNumber = document.getElementById('reference-number');
    const transactionId = document.getElementById('transaction-id');
    const psnEmail = document.getElementById('psn-email');
    const psnPassword = document.getElementById('psn-password');
    const gameVersion = document.getElementById('game-version');
    const securityImageInput = document.getElementById('security-image-input');
    const paymentProofInput = document.getElementById('payment-proof-input');

    // Open modal when package is selected
    selectPackageBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const packageInfo = this.dataset;
            selectedPackageSpan.textContent = packageInfo.package;
            selectedPriceSpan.textContent = packageInfo.price;
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        });
    });

    // Close modal
    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });

    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Package selection in modal
    packageOptions.forEach(option => {
        option.addEventListener('click', function() {
            // Remove selected class from all options
            packageOptions.forEach(opt => opt.classList.remove('selected'));

            // Add selected class to clicked option
            this.classList.add('selected');

            // Update selected package info
            const packageInfo = this.dataset;
            selectedPackageSpan.textContent = packageInfo.package;
            selectedPriceSpan.textContent = packageInfo.price;

            // Enable next button
            nextToStep2Btn.disabled = false;
        });
    });

    // Payment option selection
    paymentOptions.forEach(option => {
        option.addEventListener('click', function() {
            // Remove selected class from all options
            paymentOptions.forEach(opt => opt.classList.remove('selected'));

            // Add selected class to clicked option
            this.classList.add('selected');

            // Get payment method
            const paymentMethod = this.dataset.payment;

            // Hide all payment details sections
            walletDetails.style.display = 'none';
            instapayDetails.style.display = 'none';
            visaDetails.style.display = 'none';

            // Show relevant payment details section
            if (paymentMethod === 'instapay') {
                instapayDetails.style.display = 'block';
            } else if (paymentMethod === 'visa') {
                visaDetails.style.display = 'block';
            } else {
                walletDetails.style.display = 'block';
            }

            // Enable next button
            nextToStep3Btn.disabled = false;
        });
    });

    // Step 1 to Step 2
    nextToStep2Btn.addEventListener('click', function() {
        // Check if package is selected
        const selectedPackage = document.querySelector('.package-option.selected');
        if (!selectedPackage) {
            alert('يرجى اختيار الباقة');
            return;
        }

        // Hide step 1, show step 2
        step1.classList.remove('active');
        step2.classList.add('active');
    });

    // Step 2 to Step 1
    backToStep1Btn.addEventListener('click', function() {
        step2.classList.remove('active');
        step1.classList.add('active');
    });

    // Step 2 to Step 3
    nextToStep3Btn.addEventListener('click', function() {
        // Check if payment method is selected
        const selectedPayment = document.querySelector('.payment-option.selected');
        if (!selectedPayment) {
            alert('يرجى اختيار طريقة الدفع');
            return;
        }

        // Hide step 2, show step 3
        step2.classList.remove('active');
        step3.classList.add('active');
    });

    // Step 3 to Step 4
    nextToStep4Btn.addEventListener('click', function() {
        let isValid = true;
        let errorMessage = '';

        // Validate based on payment method
        const selectedPayment = document.querySelector('.payment-option.selected');
        const paymentMethod = selectedPayment.dataset.payment;

        if (paymentMethod === 'instapay') {
            if (!instapayUsername.value) {
                isValid = false;
                errorMessage = 'يرجى إدخال اسم المستخدم';
            }
            if (!referenceNumber.value) {
                isValid = false;
                errorMessage = 'يرجى إدخال رقم المرجع';
            }
            if (!paymentProofInput.files.length) {
                isValid = false;
                errorMessage = 'يرجى رفع صورة الدفع';
            }
        } else if (paymentMethod === 'visa') {
            if (!document.getElementById('card-number').value) {
                isValid = false;
                errorMessage = 'يرجى إدخال رقم البطاقة';
            }
            if (!document.getElementById('card-name').value) {
                isValid = false;
                errorMessage = 'يرجى إدخال اسم حامل البطاقة';
            }
            if (!document.getElementById('card-expiry').value) {
                isValid = false;
                errorMessage = 'يرجى إدخال تاريخ الانتهاء';
            }
            if (!document.getElementById('card-cvv').value) {
                isValid = false;
                errorMessage = 'يرجى إدخال CVV';
            }
        } else {
            if (!walletNumber.value) {
                isValid = false;
                errorMessage = 'يرجى إدخال رقم المحفظة';
            }
            if (!transactionId.value) {
                isValid = false;
                errorMessage = 'يرجى إدخال رقم العملية';
            }
        }

        if (!isValid) {
            alert(errorMessage);
            return;
        }

        // Hide step 3, show step 4
        step3.classList.remove('active');
        step4.classList.add('active');
    });

    // Step 4 to Step 3
    backToStep4Btn.addEventListener('click', function() {
        step4.classList.remove('active');
        step3.classList.add('active');
    });

    // Step 4 to Step 5
    nextToStep5Btn.addEventListener('click', function() {
        // Validate required fields
        if (!psnEmail.value || !psnPassword.value || !gameVersion.value) {
            alert('يرجى ملء جميع الحقول المطلوبة');
            return;
        }

        // Hide step 4, show step 5
        step4.classList.remove('active');
        step5.classList.add('active');
    });

    // Step 5 to Step 4
    backToStep5Btn.addEventListener('click', function() {
        step5.classList.remove('active');
        step4.classList.add('active');
    });

    // Submit order
    submitOrderBtn.addEventListener('click', function() {
        // Validate security image
        if (!securityImageInput.files.length) {
            alert('يرجى رفع صورة كود PSN');
            return;
        }

        // Show order status
        const statusText = document.getElementById('status-text');
        statusText.textContent = 'Pending / Awaiting Review';

        // Disable submit button
        submitOrderBtn.disabled = true;
        submitOrderBtn.textContent = 'تم إرسال الطلب';

        // Show success message
        setTimeout(() => {
            alert('تم إرسال طلبك بنجاح! سيتم مراجعته والرد عليك في أقرب وقت ممكن.');
        }, 1000);

        // Here you would normally send data to your server
        console.log('Order submitted with data:', {
            package: selectedPackageSpan.textContent,
            price: selectedPriceSpan.textContent,
            paymentMethod: document.querySelector('.payment-option.selected').dataset.payment,
            walletNumber: walletNumber.value,
            instapayUsername: instapayUsername.value,
            referenceNumber: referenceNumber.value,
            transactionId: transactionId.value,
            psnEmail: psnEmail.value,
            gameVersion: gameVersion.value
        });
    });

    // Open chat
    openChatBtn.addEventListener('click', function() {
        alert('سيتم فتح نافذة الدردشة مع فريق الدعم');
        // In a real implementation, you would open a chat interface
        // openChatInterface();
    });

    // File upload handlers
    fileInputs.forEach(input => {
        input.addEventListener('change', function() {
            const fileName = this.getAttribute('data-file-name');
            const file = this.files[0];
            const fileLabel = document.getElementById(fileName);
            const fileContainer = this.parentElement;

            if (file) {
                // Check file type (only images)
                if (!file.type.match('image.*')) {
                    alert('يرجى رفع صورة فقط (PNG, JPG, JPEG)');
                    this.value = '';
                    fileLabel.textContent = 'لم يتم اختيار ملف';
                    fileContainer.classList.remove('error');
                    return;
                }

                // Check file size (max 5MB)
                if (file.size > 5 * 1024 * 1024) {
                    alert('حجم الصورة كبير جدًا. يرجى رفع صورة بحجم أقصى 5 ميجابايت');
                    this.value = '';
                    fileLabel.textContent = 'لم يتم اختيار ملف';
                    fileContainer.classList.remove('error');
                    return;
                }

                fileLabel.textContent = file.name;
                fileContainer.classList.remove('error');

                // Show preview of uploaded image
                if (this.id === 'payment-proof-input' || this.id === 'security-image-input') {
                    showImagePreview(file, this.id);
                }
            } else {
                fileLabel.textContent = 'لم يتم اختيار ملف';
                fileContainer.classList.remove('error');

                // Remove preview if exists
                const previewId = this.id + '-preview';
                const preview = document.getElementById(previewId);
                if (preview) {
                    preview.remove();
                }
            }
        });
    });

    // Function to show image preview
    function showImagePreview(file, inputId) {
        // Remove existing preview if any
        const existingPreview = document.getElementById(inputId + '-preview');
        if (existingPreview) {
            existingPreview.remove();
        }

        // Create new preview
        const reader = new FileReader();
        reader.onload = function(e) {
            const preview = document.createElement('div');
            preview.id = inputId + '-preview';
            preview.className = 'image-preview';
            preview.innerHTML = `
                <img src="${e.target.result}" alt="Preview">
                <button type="button" class="remove-preview" data-input="${inputId}">✕</button>
            `;

            // Insert preview after file input container
            document.getElementById(inputId).parentElement.after(preview);

            // Add event listener to remove button
            preview.querySelector('.remove-preview').addEventListener('click', function() {
                const inputId = this.getAttribute('data-input');
                const input = document.getElementById(inputId);
                input.value = '';
                const fileName = input.getAttribute('data-file-name');
                document.getElementById(fileName).textContent = 'لم يتم اختيار ملف';
                preview.remove();
            });
        };
        reader.readAsDataURL(file);
    }
});