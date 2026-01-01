// File Upload Handler
document.addEventListener('DOMContentLoaded', function() {
    // File upload handlers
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
                showImagePreview(file, this.id);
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