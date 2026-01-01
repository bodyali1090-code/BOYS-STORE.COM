// Get DOM elements
const modal = document.getElementById('order-modal');
const selectPackageBtns = document.querySelectorAll('.select-package');
const closeBtn = document.querySelector('.close');
const selectedPackageSpan = document.getElementById('selected-package');
const selectedPriceSpan = document.getElementById('selected-price');
const paymentOptions = document.querySelectorAll('input[name="payment"]');
const paymentDetails = document.getElementById('payment-details');
const fileInputs = document.querySelectorAll('input[type="file"]');
const termsCheckbox = document.getElementById('terms');

// Payment details
const paymentInfo = {
    'vodafone-cash': {
        name: 'Vodafone Cash',
        note: 'يرجى إرسال المبلغ مع حفظ صورة إثبات التحويل'
    },
    'etisalat-cash': {
        name: 'Etisalat Cash',
        note: 'يرجى إرسال المبلغ مع حفظ صورة إثبات التحويل'
    },
    'orange-cash': {
        name: 'Orange Cash',
        note: 'يرجى إرسال المبلغ مع حفظ صورة إثبات التحويل'
    },
    'we-cash': {
        name: 'WE Cash',
        note: 'يرجى إرسال المبلغ مع حفظ صورة إثبات التحويل'
    },
    'instapay': {
        name: 'InstaPay',
        note: 'يرجى إرسال المبلغ مع حفظ صورة إثبات التحويل'
    }
};

// Add event listeners to package selection buttons
selectPackageBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        const package = this.getAttribute('data-package');
        const price = this.getAttribute('data-price');

        selectedPackageSpan.textContent = package;
        selectedPriceSpan.textContent = price;

        modal.style.display = 'block';
        updatePaymentDetails();
    });
});

// Close modal when clicking on close button
closeBtn.addEventListener('click', function() {
    modal.style.display = 'none';
});

// Close modal when clicking outside of it
window.addEventListener('click', function(event) {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});

// Update payment details based on selected payment method
paymentOptions.forEach(option => {
    option.addEventListener('change', updatePaymentDetails);
});

function updatePaymentDetails() {
    const selectedPayment = document.querySelector('input[name="payment"]:checked').value;
    const info = paymentInfo[selectedPayment];

    paymentDetails.innerHTML = `
        <p><strong>${info.name}:</strong> ${info.number}</p>
        <p>${info.note}</p>
    `;

    // Show/hide visa note based on payment method
    const visaNote = document.getElementById('visa-note');
    if (visaNote) {
        if (selectedPayment === 'visa') {
            visaNote.style.display = 'block';
        } else {
            visaNote.style.display = 'none';
        }
    }
}

// Handle file input changes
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

// Handle form submission
document.getElementById('order-form').addEventListener('submit', function(e) {
    e.preventDefault();
    // Check if terms are accepted
    if (!termsCheckbox.checked) {
        alert('يجب الموافقة على الشروط والأحكام');
        return;
    }

    // Validate required fields
    const requiredFields = [
        'transaction-id',
        'psn-email',
        'psn-password',
        'security-image-input'
    ];

    let isValid = true;
    let firstInvalidField = null;

    requiredFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (field) {
            if (field.type === 'file') {
                // Check if file is uploaded
                if (!field.files.length) {
                    isValid = false;
                    field.parentElement.classList.add('error');
                    const fileNameId = field.getAttribute('data-file-name');
                    if (fileNameId) {
                        const fileNameElement = document.getElementById(fileNameId);
                        fileNameElement.style.color = 'red';
                        fileNameElement.textContent = 'يرجى رفع الصورة المطلوبة';
                    }
                    if (!firstInvalidField) firstInvalidField = field;
                } else {
                    field.parentElement.classList.remove('error');
                    const fileNameId = field.getAttribute('data-file-name');
                    if (fileNameId) {
                        const fileNameElement = document.getElementById(fileNameId);
                        fileNameElement.style.color = '#666';
                    }
                }
            } else if (!field.value) {
                isValid = false;
                field.style.borderColor = 'red';
                if (!firstInvalidField) firstInvalidField = field;
            } else {
                field.style.borderColor = '';
            }
        }
    });

    // Check if game version is selected
    const gameVersion = document.getElementById('game-version');
    if (gameVersion && !gameVersion.value) {
        isValid = false;
        gameVersion.style.borderColor = 'red';
        if (!firstInvalidField) firstInvalidField = gameVersion;
    } else if (gameVersion) {
        gameVersion.style.borderColor = '';
    }

    if (!isValid) {
        alert('يرجى ملء جميع الحقول المطلوبة ورفع الصور المطلوبة');
        // Scroll to the first invalid field
        if (firstInvalidField) {
            firstInvalidField.scrollIntoView({ behavior: 'smooth', block: 'center' });
            firstInvalidField.focus();
        }
        return;
    }

    // If all validations pass, show success message
    // Show order status
    const orderStatus = document.getElementById('order-status');
    const statusText = document.getElementById('status-text');

    orderStatus.style.display = 'block';
    statusText.textContent = 'Pending / Awaiting Review';

    // Scroll to order status
    orderStatus.scrollIntoView({ behavior: 'smooth', block: 'center' });

    // Disable submit button
    const submitBtn = document.querySelector('.submit-btn');
    submitBtn.disabled = true;
    submitBtn.textContent = 'تم إرسال الطلب';

    // Show success message
    setTimeout(() => {
        alert('تم إرسال طلبك بنجاح! سيتم مراجعته والرد عليك في أقرب وقت ممكن.');
    }, 1000);

    // Reset form
    const modalContent = document.querySelector('.modal-content');
    const inputs = modalContent.querySelectorAll('input[type="text"], input[type="email"], input[type="password"], input[type="file"], select');
    inputs.forEach(input => {
        if (input.type === 'file') {
            // Reset file input
            input.value = '';
            // Reset file name display
            const fileNameId = input.getAttribute('data-file-name');
            if (fileNameId) {
                document.getElementById(fileNameId).textContent = 'لم يتم اختيار ملف';
            }
        } else {
            input.value = '';
        }
    });

    // Reset checkboxes
    const checkboxes = modalContent.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach(checkbox => {
        checkbox.checked = false;
    });

    // Reset radio buttons to first option
    const firstRadio = modalContent.querySelector('input[type="radio"]');
    if (firstRadio) {
        firstRadio.checked = true;
        updatePaymentDetails();
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});