// Order Steps Management
document.addEventListener('DOMContentLoaded', function() {
    // Step navigation
    const nextToStep2Btn = document.getElementById('next-to-step2');
    const backToStep1Btn = document.getElementById('back-to-step1');
    const nextToStep3Btn = document.getElementById('next-to-step3');
    const backToStep2Btn = document.getElementById('back-to-step2');
    const submitOrderBtn = document.getElementById('submit-order');

    // Step elements
    const step1 = document.getElementById('step1');
    const step2 = document.getElementById('step2');
    const step3 = document.getElementById('step3');
    const step4 = document.getElementById('step4');

    // Payment method
    const paymentMethod = document.getElementById('payment-method');

    // Payment details sections
    const walletDetails = document.getElementById('wallet-details');
    const instapayDetails = document.getElementById('instapay-details');

    // Form fields
    const walletNumber = document.getElementById('wallet-number');
    const instapayUsername = document.getElementById('instapay-username');
    const transactionId = document.getElementById('transaction-id');
    const psnEmail = document.getElementById('psn-email');
    const psnPassword = document.getElementById('psn-password');
    const securityImageInput = document.getElementById('security-image-input');
    const paymentProofInput = document.getElementById('payment-proof-input');
    const gameVersion = document.getElementById('game-version');
    const termsCheckbox = document.getElementById('terms');

    // Payment method change handler
    paymentMethod.addEventListener('change', function() {
        const selectedMethod = this.value;

        // Hide all payment details sections
        walletDetails.style.display = 'none';
        instapayDetails.style.display = 'none';

        // Show relevant payment details section
        if (selectedMethod === 'instapay') {
            instapayDetails.style.display = 'block';
        } else {
            walletDetails.style.display = 'block';
        }

        // Enable/disable next button
        nextToStep2Btn.disabled = false;
    });

    // Step 1 to Step 2
    nextToStep2Btn.addEventListener('click', function() {
        if (!paymentMethod.value) {
            alert('يرجى اختيار طريقة الدفع');
            return;
        }

        // Hide step 1, show step 2
        step1.classList.remove('active');
        step2.classList.add('active');

        // Update payment details based on selected method
        const selectedMethod = paymentMethod.value;
        if (selectedMethod === 'instapay') {
            walletDetails.style.display = 'none';
            instapayDetails.style.display = 'block';
        } else {
            walletDetails.style.display = 'block';
            instapayDetails.style.display = 'none';
        }
    });

    // Step 2 to Step 1
    backToStep1Btn.addEventListener('click', function() {
        step2.classList.remove('active');
        step1.classList.add('active');
        nextToStep2Btn.disabled = true;
    });

    // Step 2 to Step 3
    nextToStep3Btn.addEventListener('click', function() {
        let isValid = true;
        let errorMessage = '';

        // Validate based on payment method
        if (paymentMethod.value === 'instapay') {
            if (!instapayUsername.value) {
                isValid = false;
                errorMessage = 'يرجى إدخال اسم المستخدم';
            }
        } else {
            if (!walletNumber.value) {
                isValid = false;
                errorMessage = 'يرجى إدخال رقم المحفظة';
            }
        }

        if (!transactionId.value) {
            isValid = false;
            errorMessage = 'يرجى إدخال رقم العملية';
        }

        if (!paymentProofInput.files.length) {
            isValid = false;
            errorMessage = 'يرجى رفع صورة إثبات الدفع';
        }

        if (!isValid) {
            alert(errorMessage);
            return;
        }

        // Hide step 2, show step 3
        step2.classList.remove('active');
        step3.classList.add('active');

        // Enable/disable next button
        nextToStep3Btn.disabled = true;
    });

    // Step 3 to Step 2
    backToStep2Btn.addEventListener('click', function() {
        step3.classList.remove('active');
        step2.classList.add('active');
        nextToStep3Btn.disabled = false;
    });

    // Submit order
    submitOrderBtn.addEventListener('click', function() {
        // Validate required fields
        if (!psnEmail.value || !psnPassword.value || !securityImageInput.files.length || !gameVersion.value) {
            alert('يرجى ملء جميع الحقول المطلوبة');
            return;
        }

        if (!termsCheckbox.checked) {
            alert('يجب الموافقة على الشروط والأحكام');
            return;
        }

        // Hide step 3, show step 4
        step3.classList.remove('active');
        step4.classList.add('active');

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

        // Here you would normally send the data to your server
        console.log('Order submitted with data:', {
            package: document.getElementById('selected-package').textContent,
            price: document.getElementById('selected-price').textContent,
            paymentMethod: paymentMethod.value,
            walletNumber: walletNumber.value,
            instapayUsername: instapayUsername.value,
            transactionId: transactionId.value,
            psnEmail: psnEmail.value,
            gameVersion: gameVersion.value
        });
    });

    // File upload handlers (reuse existing code)
    const fileInputs = document.querySelectorAll('input[type="file"]');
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

    // Function to show image preview (reuse existing code)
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