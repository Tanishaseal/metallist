document.addEventListener('DOMContentLoaded', () => {
      const form = document.getElementById('contactForm');
      const statusBox = document.getElementById('contactFormStatus');
      const fileInput = document.getElementById('contactFile');
      const fileDropText = document.getElementById('fileDropText');
      const submitBtn = document.getElementById('contactSubmitBtn');
      const defaultDropHtml = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: var(--color-primary);"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="3" x2="12" y2="15"/></svg> Click or drag PDF/DOCX file here`;

      // Helper to safely escape text to prevent DOM-based XSS
      const escapeHtml = (str) => {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
      };

      const showStatus = (message, isError = false) => {
        statusBox.style.display = 'block';
        if (isError) {
          statusBox.style.backgroundColor = '#fef2f2';
          statusBox.style.color = '#991b1b';
          statusBox.style.border = '1px solid #f87171';
        } else {
          statusBox.style.backgroundColor = '#dcfce7';
          statusBox.style.color = '#166534';
          statusBox.style.border = '1px solid #86efac';
        }
        statusBox.innerHTML = message;
        statusBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      };

      if (fileInput && fileDropText) {
        fileInput.addEventListener('change', () => {
          if (fileInput.files && fileInput.files[0]) {
            const file = fileInput.files[0];
            const maxSizeBytes = 3 * 1024 * 1024; // Keep base64 JSON below the hosting request limit
            const validExts = /\.(pdf|doc|docx)$/i;

            if (!validExts.test(file.name)) {
              showStatus('<strong>Invalid File Type:</strong> Only PDF and DOC/DOCX documents are permitted.', true);
              fileInput.value = '';
              fileDropText.innerHTML = defaultDropHtml;
              return;
            }

            if (file.size > maxSizeBytes) {
              showStatus('<strong>File Too Large:</strong> Document must be no larger than 3 MB.', true);
              fileInput.value = '';
              fileDropText.innerHTML = defaultDropHtml;
              return;
            }

            // Safe sanitized display to prevent DOM XSS
            const safeName = escapeHtml(file.name);
            const sizeKb = (file.size / 1024).toFixed(1);
            fileDropText.innerHTML = `<strong>Selected file:</strong> ${safeName} (${sizeKb} KB)`;
            statusBox.style.display = 'none';
          }
        });
      }

      if (form) {
        form.addEventListener('submit', async (e) => {
          e.preventDefault();

          const nameInput = document.getElementById('contactName');
          const emailInput = document.getElementById('contactEmail');
          const messageInput = document.getElementById('contactMessage');

          const name = nameInput ? nameInput.value.trim() : '';
          const email = emailInput ? emailInput.value.trim() : '';
          const message = messageInput ? messageInput.value.trim() : '';

          // Client-side validations
          if (name.length < 2) {
            showStatus('<strong>Validation Error:</strong> Please enter your full name.', true);
            if (nameInput) nameInput.focus();
            return;
          }

          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(email)) {
            showStatus('<strong>Validation Error:</strong> Please provide a valid email address.', true);
            if (emailInput) emailInput.focus();
            return;
          }

          if (message.length < 10) {
            showStatus('<strong>Validation Error:</strong> Please describe your project inquiry (minimum 10 characters).', true);
            if (messageInput) messageInput.focus();
            return;
          }

          submitBtn.disabled = true;
          submitBtn.textContent = 'Submitting...';

          try {
            const file = fileInput.files[0];
            let attachment;
            if (file) {
              if (file.size > 3 * 1024 * 1024 || !/\.(pdf|doc|docx)$/i.test(file.name)) {
                throw new Error('Attach a PDF, DOC, or DOCX file no larger than 3 MB.');
              }
              const content = await new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = () => resolve(reader.result.split(',')[1]);
                reader.onerror = () => reject(new Error('Unable to read the selected file.'));
                reader.readAsDataURL(file);
              });
              attachment = { name: file.name, content };
            }
            const response = await fetch('/api/contact', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ name, email, message, attachment, website: document.getElementById('contactWebsite').value })
            });
            const result = await response.json().catch(() => ({}));
            if (!response.ok || result.ok !== true) {
              throw new Error(result.error || 'Sending is unavailable. Please email contact@metalist.co.in directly.');
            }
            showStatus('Thank you! Your inquiry has been accepted for delivery to contact@metalist.co.in.');
            form.reset();
            fileDropText.innerHTML = defaultDropHtml;
          } catch (error) {
            showStatus(escapeHtml(error.message || 'Could not confirm sending. Please try again later.'), true);
          } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Submit Inquiry';
          }
        });
      }
    });
  