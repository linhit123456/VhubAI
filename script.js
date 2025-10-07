// Product form navigation function
function showProductForm(productType) {
    // Hide all sections first
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    // Show the parameters section
    const parametersSection = document.getElementById('parameters');
    if (parametersSection) {
        parametersSection.classList.add('active');
    }

    // Update parameters for the selected product
    if (typeof updateParametersForProduct === 'function') {
        updateParametersForProduct(productType);
    }

    // Update product title
    const productTitle = document.getElementById('product-title');
    if (productTitle) {
        const productNames = {
            'occlusal': 'Occlusal Night Guard Parameters',
            'bite-plane': 'Bite Plane Night Guard Parameters',
            'michigan': 'Michigan Night Guard Parameters'
        };
        productTitle.textContent = productNames[productType] || 'Night Guard Parameters';
    }
}

// Section navigation function
function showSection(sectionName) {
    try {
        const sections = document.querySelectorAll('.section');
        if (sections && sections.length > 0) {
            sections.forEach(section => {
                if (section && section.classList && typeof section.classList.remove === 'function') {
                    section.classList.remove('active');
                }
            });
        }

        const targetSection = document.getElementById(sectionName);
        if (targetSection && targetSection.classList && typeof targetSection.classList.add === 'function') {
            targetSection.classList.add('active');
        }

        // Reset form if navigating away from order
        if (sectionName !== 'product-form' && typeof resetOrderForm === 'function') {
            resetOrderForm();
        }

        // Scroll to top when changing sections
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
        console.error('Error in showSection:', error);
    }
}


// Image rotation functionality
function initializeImageRotation() {
    const images = ['32.png', '13.png', '22.png'];
    const imageElement = document.getElementById('rotating-hero-image');
    let currentIndex = 0;

    if (imageElement) {
        setInterval(() => {
            currentIndex = (currentIndex + 1) % images.length;
            const imagePath = `attached_assets/${images[currentIndex]}`;

            // Add fade effect
            imageElement.style.opacity = '0';

            setTimeout(() => {
                imageElement.src = imagePath;
                imageElement.style.opacity = '1';
            }, 300);
        }, 3000); // Change every 3 seconds
    }
}

// Enhanced animations and interactions
document.addEventListener('DOMContentLoaded', function() {
    try {
        // Initialize image rotation
        initializeImageRotation();

        // Initialize FAQ functionality
        if (typeof initializeFAQ === 'function') {
            initializeFAQ();
        }

        // Initialize form functionality
        if (typeof initializeFormHandlers === 'function') {
            initializeFormHandlers();
        }

        // Initialize upload functionality
        if (typeof initializeUploadHandlers === 'function') {
            initializeUploadHandlers();
        }

        // Initialize back to top buttons
        if (typeof initializeBackToTop === 'function') {
            initializeBackToTop();
        }

        // Add entrance animations
        if (typeof addEntranceAnimations === 'function') {
            addEntranceAnimations();
        }

        // Enhanced file upload interactions
        if (typeof enhanceFileUploads === 'function') {
            enhanceFileUploads();
        }

        // Add floating elements
        if (typeof createFloatingElements === 'function') {
            createFloatingElements();
        }

        // Initialize tooltip system
        if (typeof initializeTooltips === 'function') {
            initializeTooltips();
        }

        // Initialize scroll animations
        if (typeof initializeScrollAnimations === 'function') {
            initializeScrollAnimations();
        }

        // Initialize all other functionality
        if (typeof initializeSliders === 'function') {
            initializeSliders();
        }
        if (typeof initializeParameterSliders === 'function') {
            initializeParameterSliders();
        }
        if (typeof initializeFileUploads === 'function') {
            initializeFileUploads();
        }
        if (typeof initializePaymentOptions === 'function') {
            initializePaymentOptions();
        }
        if (typeof initializeUploadCheckboxes === 'function') {
            initializeUploadCheckboxes();
        }
        if (typeof initializeMobileNavigation === 'function') {
            initializeMobileNavigation();
        }
        if (typeof initializePasswordStrength === 'function') {
            initializePasswordStrength();
        }
    } catch (error) {
        console.error('Error during initialization:', error);
    }
});

function addEntranceAnimations() {
    const animatedElements = document.querySelectorAll('.feature-card, .product-card, .form-section');

    if (animatedElements && animatedElements.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry && entry.isIntersecting && entry.target && entry.target.classList) {
                    setTimeout(() => {
                        if (entry.target && entry.target.classList && typeof entry.target.classList.add === 'function') {
                            entry.target.classList.add('animate-fadeInUp');
                        }
                    }, index * 100);
                }
            });
        }, { threshold: 0.1 });

        animatedElements.forEach(el => {
            if (el && el.classList && observer && typeof observer.observe === 'function') {
                observer.observe(el);
            }
        });
    }
}

function enhanceFileUploads() {
    const uploadAreas = document.querySelectorAll('.upload-area');

    if (uploadAreas && uploadAreas.length > 0) {
        uploadAreas.forEach(area => {
            if (area) {
                let dragCounter = 0;

                area.addEventListener('dragenter', function(e) {
                    e.preventDefault();
                    dragCounter++;
                    this.classList.add('drag-over');
                });

                area.addEventListener('dragleave', function(e) {
                    e.preventDefault();
                    dragCounter--;
                    if (dragCounter <= 0) {
                        this.classList.remove('drag-over');
                        dragCounter = 0;
                    }
                });

                area.addEventListener('drop', function(e) {
                    e.preventDefault();
                    dragCounter = 0;
                    this.classList.remove('drag-over');
                });

                area.addEventListener('dragover', function(e) {
                    e.preventDefault();
                });
            }
        });
    }
}

function createFloatingElements() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    for (let i = 0; i < 5; i++) {
        const floatingElement = document.createElement('div');
        floatingElement.className = 'floating-element';
        floatingElement.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: linear-gradient(45deg, #667eea, #764ba2);
            border-radius: 50%;
            opacity: 0.3;
            animation: float ${5 + Math.random() * 5}s ease-in-out infinite;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            z-index: 1;
        `;
        hero.appendChild(floatingElement);
    }
}

function initializeTooltips() {
    const tooltips = document.querySelectorAll('[title]');

    tooltips.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
        });
    });
}

function initializeScrollAnimations() {
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (navbar && navbar.style) {
            if (window.scrollY > 100) {
                navbar.style.background = 'rgba(255, 255, 255, 0.98)';
                navbar.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.15)';
            } else {
                navbar.style.background = 'rgba(255, 255, 255, 0.95)';
                navbar.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.1)';
            }
        }
    });
}

// Global state variables - initialize at top level
let currentProduct = 'occlusal'; // Default to occlusal
let uploadedFiles = {
    upper: null,
    lower: null
};

// Section Navigation - Core function
function showSection(sectionId) {
    // Hide all sections
    const sections = document.querySelectorAll('.section');
    if (sections && sections.length > 0) {
        sections.forEach(section => {
            if (section && section.classList && typeof section.classList.remove === 'function') {
                section.classList.remove('active');
            }
        });
    }

    // Show target section
    const targetSection = document.getElementById(sectionId);
    if (targetSection && targetSection.classList && typeof targetSection.classList.add === 'function') {
        targetSection.classList.add('active');
    }
}

// Enhanced smooth transitions between sections
function showSectionWithAnimation(sectionId) {
    const sections = document.querySelectorAll('.section');
    const targetSection = document.getElementById(sectionId);

    // Fade out current section
    if (sections && sections.length > 0) {
        sections.forEach(section => {
            if (section && section.classList && section.classList.contains && section.classList.contains('active')) {
                if (section.style) {
                    section.style.opacity = '0';
                    section.style.transform = 'translateY(20px)';
                }
                setTimeout(() => {
                    if (section && section.classList && section.classList.remove) {
                        section.classList.remove('active');
                    }
                }, 300);
            }
        });
    }

    // Fade in target section
    if (targetSection && targetSection.classList && targetSection.classList.add && targetSection.style) {
        setTimeout(() => {
            targetSection.classList.add('active');
            targetSection.style.opacity = '0';
            targetSection.style.transform = 'translateY(20px)';

            setTimeout(() => {
                if (targetSection.style) {
                    targetSection.style.transition = 'all 0.4s ease';
                    targetSection.style.opacity = '1';
                    targetSection.style.transform = 'translateY(0)';
                }
            }, 50);
        }, 300);
    }
}

// ID Tag Input Toggle Function
function toggleCustomIdInput() {
    const select = document.getElementById('idTagSelect');
    const patientIdContainer = document.getElementById('patientIdContainer');
    const caseNumberContainer = document.getElementById('caseNumberContainer');
    const customContainer = document.getElementById('customIdContainer');

    // Hide all containers first
    if (patientIdContainer) {
        patientIdContainer.style.display = 'none';
        patientIdContainer.classList.remove('show');
    }
    if (caseNumberContainer) {
        caseNumberContainer.style.display = 'none';
        caseNumberContainer.classList.remove('show');
    }
    if (customContainer) {
        customContainer.style.display = 'none';
        customContainer.classList.remove('show');
    }

    if (select) {
        const selectedValue = select.value;
        let targetContainer = null;
        let targetInput = null;

        switch (selectedValue) {
            case 'patient-id':
                targetContainer = patientIdContainer;
                targetInput = document.getElementById('patientIdInput');
                break;
            case 'case-number':
                targetContainer = caseNumberContainer;
                targetInput = document.getElementById('caseNumberInput');
                break;
            case 'custom':
                targetContainer = customContainer;
                targetInput = document.getElementById('customIdTagInput');
                break;
        }

        if (targetContainer) {
            targetContainer.style.display = 'block';
            targetContainer.classList.add('show');
            // Focus on the input field
            setTimeout(() => {
                if (targetInput) targetInput.focus();
            }, 300);
        }
    }
}

function initializeUploadCheckboxes() {
    const checkboxes = document.querySelectorAll('.jaw-checkbox');

    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const jawType = this.id.includes('upper') ? 'upper' : 'lower';
            const uploadArea = document.getElementById(jawType + '-jaw-upload');
            const statusDiv = uploadArea.querySelector('.upload-status');

            if (!this.checked) {
                // Clear the uploaded file when unchecked
                if (jawType === 'upper') {
                    uploadedFiles.upper = null;
                } else {
                    uploadedFiles.lower = null;
                }

                // Reset upload area appearance
                uploadArea.style.borderColor = 'rgba(102, 126, 234, 0.3)';
                uploadArea.style.backgroundColor = 'rgba(255, 255, 255, 0.5)';
                statusDiv.innerHTML = '';
                statusDiv.classList.remove('success');

                // Clear file input
                uploadArea.querySelector('.file-input').value = '';

                updateUploadSummary();
            }
        });
    });
}

function showProductForm(productType) {
    // Ensure currentProduct is set globally
    window.currentProduct = productType;
    currentProduct = productType;

    // Update product title
    const productNames = {
        'occlusal': 'Occlusal Night Guard',
        'bite-plane': 'Bite Plane Night Guard',
        'michigan': 'Michigan Night Guard'
    };

    const productTitle = document.getElementById('product-title');
    if (productTitle) {
        productTitle.textContent = productNames[productType] + ' Parameters';
    }

    // Update parameters based on product type
    updateParametersForProduct(productType);

    // Show product form section
    showSection('product-form');

    // Reset status tracker
    resetStatusTracker();

    // Log for debugging
    console.log('Product selected:', productType);
}

function updateParametersForProduct(productType) {
    const parameterConfigs = {
        'occlusal': {
            angle: { min: 0, max: 3, step: 1, default: 1, unit: '°' },
            thickness: { min: 1.0, max: 3.0, step: 0.1, default: 1.5, unit: ' mm' },
            offset: { min: 0.008, max: 0.05, step: 0.001, default: 0.03, unit: ' mm' },
            blockout: { min: 0, max: 3, step: 1, default: 1, labels: ['0%', '10%', '15%', '20%'] },
            wallThickness: { min: 1.2, max: 2.0, step: 0.1, default: 1.5, unit: ' mm' },
            retention: { min: 0.00, max: 0.10, step: 0.01, default: 0.02, unit: ' mm' },
            boundary: { min: 0, max: 7, step: 1, default: 6, unit: '' }
        },
        'bite-plane': {
            angle: { min: 0, max: 3, step: 1, default: 1, unit: '°' },
            thickness: { min: 1.5, max: 4.0, step: 0.1, default: 2.5, unit: ' mm' },
            offset: { min: 0.01, max: 0.08, step: 0.001, default: 0.03, unit: ' mm' },
            blockout: { min: 0, max: 3, step: 1, default: 1, labels: ['0%', '10%', '15%', '20%'] },
            wallThickness: { min: 1.0, max: 1.8, step: 0.1, default: 1.5, unit: ' mm' },
            retention: { min: 0.01, max: 0.08, step: 0.01, default: 0.02, unit: ' mm' },
            boundary: { min: 0, max: 7, step: 1, default: 6, unit: '' }
        },
        'michigan': {
            angle: { min: 0, max: 4, step: 1, default: 1, unit: '°' },
            thickness: { min: 2.0, max: 5.0, step: 0.1, default: 2.5, unit: ' mm' },
            offset: { min: 0.005, max: 0.04, step: 0.001, default: 0.03, unit: ' mm' },
            blockout: { min: 0, max: 3, step: 1, default: 1, labels: ['0%', '10%', '15%', '20%'] },
            wallThickness: { min: 1.5, max: 2.5, step: 0.1, default: 1.5, unit: ' mm' },
            retention: { min: 0.00, max: 0.12, step: 0.01, default: 0.02, unit: ' mm' },
            boundary: { min: 0, max: 7, step: 1, default: 6, unit: '' }
        }
    };

    const config = parameterConfigs[productType];
    if (!config) return;

    // Update sliders with product-specific configurations
    const sliders = [
        { id: 'angle-slider', param: 'angle' },
        { id: 'thickness-slider', param: 'thickness' },
        { id: 'offset-slider', param: 'offset' },
        { id: 'blockout-slider', param: 'blockout' },
        { id: 'wall-thickness-slider', param: 'wallThickness' },
        { id: 'retention-slider', param: 'retention' },
        { id: 'boundary-slider', param: 'boundary' }
    ];

    sliders.forEach(({ id, param }) => {
        const element = document.getElementById(id);
        const paramConfig = config[param];

        if (element && paramConfig) {
            // Handle sliders
            element.min = paramConfig.min;
            element.max = paramConfig.max;
            element.step = paramConfig.step;
            element.value = paramConfig.default;

            // Update display value
            const valueDisplay = element.parentNode.querySelector('.slider-value');
            if (valueDisplay) {
                updateSliderValue(element, valueDisplay);
            }
        }
    });
}

// Status Tracker
function resetStatusTracker() {
    const statusSteps = document.querySelectorAll('.status-step');
    if (statusSteps && statusSteps.length > 0) {
        statusSteps.forEach(step => {
            if (step && step.classList && typeof step.classList.remove === 'function') {
                step.classList.remove('active');
            }
        });
    }
    const uploadStep = document.querySelector('.status-step[data-step="upload"]');
    if (uploadStep && uploadStep.classList && typeof uploadStep.classList.add === 'function') {
        uploadStep.classList.add('active');
    }
}

function updateStatusTracker(currentStep) {
    const steps = ['upload', 'payment', 'processing', 'download', 'complete'];
    const currentIndex = steps.indexOf(currentStep);

    const statusSteps = document.querySelectorAll('.status-step');
    if (statusSteps) {
        statusSteps.forEach((step, index) => {
            if (step && step.classList) {
                if (index <= currentIndex) {
                    if (step.classList.add) {
                        step.classList.add('active');
                    }
                } else {
                    if (step.classList.remove) {
                        step.classList.remove('active');
                    }
                }
            }
        });
    }
}

// Slider Management
function initializeSliders() {
    const sliders = document.querySelectorAll('.slider');

    sliders.forEach(slider => {
        const valueDisplay = slider.parentNode.querySelector('.value-display');

        slider.addEventListener('input', function() {
            let value = this.value;
            let unit = 'mm';

            // Handle decimal values for offset
            if (this.id === 'offset') {
                value = parseFloat(value).toFixed(1);
            }

            if (valueDisplay) {
                valueDisplay.textContent = value + unit;
            }
        });
    });
}

// Parameter Slider Management
function initializeParameterSliders() {
    const parameterSliders = document.querySelectorAll('.parameter-slider');

    parameterSliders.forEach(slider => {
        const valueDisplay = slider.parentNode.querySelector('.slider-value');

        slider.addEventListener('input', function() {
            if (this.id.startsWith('subgingival-') || this.id.startsWith('supragingival-')) {
                updateBoundarySliderValue(this, valueDisplay);
            } else {
                updateSliderValue(this, valueDisplay);
            }
        });
    });
}

// Boundary dropdown and slider management
function updateBoundaryOptions() {
    const dropdown = document.getElementById('boundary-type-dropdown');
    const selectedType = dropdown.value;

    // Hide all containers
    document.getElementById('subgingival-container').style.display = 'none';
    document.getElementById('equigingival-container').style.display = 'none';
    document.getElementById('supragingival-container').style.display = 'none';

    // Show selected container
    const containerToShow = document.getElementById(selectedType + '-container');
    if (containerToShow) {
        containerToShow.style.display = 'block';
    }
}

function updateBoundarySliderValue(slider, valueDisplay) {
    if (!valueDisplay) return;

    const value = parseFloat(slider.value);
    let displayText = '';
    let isDefault = false;

    if (slider.id === 'subgingival-slider') {
        isDefault = value === 3;
        displayText = `${value}mm` + (isDefault ? ' (Default)' : '');
    } else if (slider.id === 'supragingival-slider') {
        isDefault = value === 3;
        displayText = `${value}mm` + (isDefault ? ' (Default)' : '');
    }

    valueDisplay.textContent = displayText;
}

function updateSliderValue(slider, valueDisplay) {
    if (!valueDisplay) return;

    const sliderId = slider.id;
    let value = parseFloat(slider.value);
    let displayText = '';

    // Get current product configuration
    const productType = currentProduct;
    const parameterConfigs = {
        'occlusal': {
            angle: { default: 1 },
            thickness: { default: 1.5 },
            offset: { default: 0.03 },
            blockout: { default: 1, labels: ['0%', '10%', '15%', '20%'] },
            wallThickness: { default: 1.5 },
            retention: { default: 0.02 },
            boundary: { default: 6 }
        },
        'bite-plane': {
            angle: { default: 1 },
            thickness: { default: 2.5 },
            offset: { default: 0.03 },
            blockout: { default: 1, labels: ['0%', '10%', '15%', '20%'] },
            wallThickness: { default: 1.5 },
            retention: { default: 0.02 },
            boundary: { default: 6 }
        },
        'michigan': {
            angle: { default: 1 },
            thickness: { default: 2.5 },
            offset: { default: 0.025 },
            blockout: { default: 1, labels: ['0%', '10%', '15%', '20%'] },
            wallThickness: { default: 1.5 },
            retention: { default: 0.02 },
            boundary: { default: 6 }
        }
    };

    const config = parameterConfigs[productType] || parameterConfigs['occlusal'];
    let isDefault = false;

    switch (sliderId) {
        case 'angle-slider':
            isDefault = value === config.angle.default;
            displayText = value + '°' + (isDefault ? ' (Default)' : '');
            break;
        case 'thickness-slider':
            isDefault = value === config.thickness.default;
            displayText = value.toFixed(1) + ' mm' + (isDefault ? ' (Default)' : '');
            break;
        case 'offset-slider':
            isDefault = value === config.offset.default;
            displayText = value.toFixed(3) + ' mm' + (isDefault ? ' (Default)' : '');
            break;
        case 'blockout-slider':
            isDefault = value === config.blockout.default;
            const blockoutLabels = config.blockout.labels;
            displayText = (blockoutLabels[value] || value.toString()) + (isDefault ? ' (Default)' : '');
            break;
        case 'wall-thickness-slider':
            isDefault = value === config.wallThickness.default;
            displayText = value.toFixed(1) + ' mm' + (isDefault ? ' (Default)' : '');
            break;
        case 'retention-slider':
            isDefault = value === config.retention.default;
            displayText = value.toFixed(2) + ' mm' + (isDefault ? ' (Default)' : '');
            break;
        case 'boundary-slider':
            isDefault = value === config.boundary.default;
            displayText = getBoundaryDisplayText(value) + (isDefault ? ' (Default)' : '');
            break;
        default:
            displayText = value.toString();
    }

    valueDisplay.textContent = displayText;
}

function getBoundaryDisplayText(value) {
    const boundaryLabels = [
        'Subgingival 3mm',
        'Subgingival 2mm',
        'Subgingival 1mm',
        'Equigingival',
        'Supragingival 1mm',
        'Supragingival 2mm',
        'Supragingival 3mm',
        'Supragingival 4mm'
    ];
    return boundaryLabels[value] || value.toString();
}

// File Upload Management
function initializeFileUploads() {
    const uploadAreas = document.querySelectorAll('.upload-area');

    uploadAreas.forEach(area => {
        const fileInput = area.querySelector('.file-input');
        const uploadBtn = area.querySelector('.upload-btn');
        const statusDiv = area.querySelector('.upload-status');

        if (fileInput && statusDiv) {
            // Handle file selection
            fileInput.addEventListener('change', function(e) {
                const file = e.target.files[0];
                if (file) {
                    handleFileUpload(file, area, statusDiv);
                }
            });
        }

        // Handle drag and drop
        area.addEventListener('dragover', function(e) {
            e.preventDefault();
            area.style.borderColor = '#3498db';
            area.style.backgroundColor = '#f8f9fa';
        });

        area.addEventListener('dragleave', function(e) {
            e.preventDefault();
            area.style.borderColor = '#bdc3c7';
            area.style.backgroundColor = '';
        });

        area.addEventListener('drop', function(e) {
            e.preventDefault();
            area.style.borderColor = '#bdc3c7';
            area.style.backgroundColor = '';

            const file = e.dataTransfer.files[0];
            if (file && isValidFileType(file)) {
                if (fileInput) {
                    const dt = new DataTransfer();
                    dt.items.add(file);
                    fileInput.files = dt.files;
                }
                const statusDiv = area.querySelector('.upload-status');
                handleFileUpload(file, area, statusDiv);
            }
        });
    });
}

function isValidFileType(file) {
    const validTypes = ['.ply', '.stl', '.obj', '.dcm'];
    const fileExtension = '.' + file.name.split('.').pop().toLowerCase();
    return validTypes.includes(fileExtension);
}

function handleFileUpload(file, area, statusDiv) {
    if (!statusDiv) return;

    if (!isValidFileType(file)) {
        statusDiv.innerHTML = '<span style="color: #e74c3c;">Invalid file type</span>';
        return;
    }

    // Simulate upload progress
    statusDiv.innerHTML = '<span style="color: #f39c12;">Uploading...</span>';

    setTimeout(() => {
        statusDiv.innerHTML = '<span style="color: #27ae60;">✓ ' + file.name + ' uploaded successfully</span>';
        statusDiv.classList.add('success');

        // Store uploaded file info and update checkbox
        if (area.id && area.id.includes('upper')) {
            uploadedFiles.upper = file;
            const upperCheck = document.getElementById('upper-jaw-check');
            if (upperCheck) upperCheck.checked = true;
        } else {
            uploadedFiles.lower = file;
            const lowerCheck = document.getElementById('lower-jaw-check');
            if (lowerCheck) lowerCheck.checked = true;
        }

        // Update area appearance
        area.style.borderColor = '#27ae60';
        area.style.backgroundColor = '#f8fff8';

        updateUploadSummary();
        checkUploadCompletion();
    }, 2000);
}

function updateUploadSummary() {
    const uploadCount = (uploadedFiles.upper ? 1 : 0) + (uploadedFiles.lower ? 1 : 0);
    const summarySpan = document.getElementById('upload-count');

    if (summarySpan) {
        if (uploadCount === 0) {
            summarySpan.textContent = '0 of 2 scans uploaded';
            summarySpan.style.color = '#7f8c8d';
        } else if (uploadCount === 1) {
            summarySpan.textContent = '1 of 2 scans uploaded';
            summarySpan.style.color = '#f39c12';
        } else {
            summarySpan.textContent = '2 of 2 scans uploaded';
            summarySpan.style.color = '#27ae60';
        }
    }
}

function checkUploadCompletion() {
    const uploadCount = (uploadedFiles.upper ? 1 : 0) + (uploadedFiles.lower ? 1 : 0);

    // Allow progress if at least one file is uploaded
    if (uploadCount >= 1) {
        updateStatusTracker('payment');
    }
}

// Payment Options
function initializePaymentOptions() {
    const paymentRadios = document.querySelectorAll('input[name="payment"]');
    const cardForm = document.getElementById('card-form');

    paymentRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            if (cardForm) {
                if (this.value === 'card') {
                    cardForm.style.display = 'grid';
                } else {
                    cardForm.style.display = 'none';
                }
            }
        });
    });
}

// AI Processing Popup Functions
function showAIProcessingPopup() {
    const overlay = document.getElementById('ai-processing-overlay');
    const popup = document.getElementById('ai-processing-popup');

    if (overlay && popup) {
        // Reset any previous state
        overlay.style.display = 'flex';
        overlay.style.alignItems = 'center';
        overlay.style.justifyContent = 'center';

        // Show overlay first
        overlay.classList.add('show');

        // Add show class with slight delay for animation
        setTimeout(() => {
            popup.classList.add('show');
        }, 100);

        // Start the AI processing simulation after popup is visible
        setTimeout(() => {
            simulateAIProcessing();
        }, 300);
    }
}

function hideAIProcessingPopup() {
    const overlay = document.getElementById('ai-processing-overlay');
    const popup = document.getElementById('ai-processing-popup');

    if (overlay && popup) {
        popup.classList.remove('show');
        setTimeout(() => {
            overlay.classList.remove('show');
        }, 500);
    }
}

function simulateAIProcessing() {
    const stages = [
        {
            text: 'Initializing AI Neural Networks...',
            icon: 'fa-brain',
            duration: 3500,
            stage: 'initializing',
            progress: 20
        },
        {
            text: 'Analyzing Jaw Structure & Geometry...',
            icon: 'fa-search',
            duration: 4000,
            stage: 'analyzing',
            progress: 45
        },
        {
            text: 'Generating Optimal Night Guard Design...',
            icon: 'fa-cogs',
            duration: 4500,
            stage: 'generating',
            progress: 70
        },
        {
            text: 'Optimizing Parameters & Fit...',
            icon: 'fa-magic',
            duration: 3500,
            stage: 'optimizing',
            progress: 90
        },
        {
            text: 'Finalizing & Preparing Download...',
            icon: 'fa-check-circle',
            duration: 3000,
            stage: 'finalizing',
            progress: 100
        }
    ];

    let currentStage = 0;
    const textElement = document.getElementById('ai-processing-text');
    const logoWrapper = document.querySelector('.ai-logo-wrapper');
    const statusDots = document.querySelectorAll('.status-dot');
    const progressBar = document.querySelector('.ai-progress-fill');

    // Add floating particles
    addFloatingParticles();

    function updateStage() {
        if (currentStage < stages.length) {
            const stage = stages[currentStage];

            if (textElement) {
                // Add typing effect
                typeText(textElement, stage.text, 50);
            }

            // Update logo wrapper class for stage-specific animations
            if (logoWrapper) {
                logoWrapper.className = `ai-logo-wrapper ${stage.stage}`;
            }

            // Update progress bar
            if (progressBar) {
                progressBar.style.width = stage.progress + '%';
            }

            // Update status dots with delay for visual effect
            statusDots.forEach((dot, index) => {
                setTimeout(() => {
                    if (index <= currentStage) {
                        dot.classList.add('active');
                    } else {
                        dot.classList.remove('active');
                    }
                }, index * 200);
            });

            currentStage++;
            setTimeout(updateStage, stage.duration);
        } else {
            // Processing complete
            setTimeout(completeAIProcessing, 2500);
        }
    }

    updateStage();
}

function typeText(element, text, speed = 80) {
    element.textContent = '';
    let i = 0;

    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }

    type();
}

function addFloatingParticles() {
    const container = document.querySelector('.ai-processing-container');
    if (!container) return;

    // Remove existing particles
    const existingParticles = container.querySelector('.ai-floating-particles');
    if (existingParticles) existingParticles.remove();

    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'ai-floating-particles';

    // Create 6 energy particles with staggered delays
    for (let i = 0; i < 6; i++) {
        const particle = document.createElement('div');
        particle.className = 'ai-particle';
        particle.style.animationDelay = `${i * 0.7}s`;
        particle.style.animationDuration = `${4 + (i * 0.3)}s`;
        particlesContainer.appendChild(particle);
    }

    container.appendChild(particlesContainer);
}

function initializeFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', function() {
                const isActive = item.classList.contains('active');

                // Close all other FAQ items
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                    }
                });

                // Toggle current item
                if (isActive) {
                    item.classList.remove('active');
                } else {
                    item.classList.add('active');
                }
            });
        }
    });
}

function initializeFormHandlers() {
    // Add slider value updates
    const sliders = document.querySelectorAll('.parameter-slider');
    sliders.forEach(slider => {
        if (slider) {
            slider.addEventListener('input', function() {
                const valueDisplay = slider.parentNode.querySelector('.slider-value');
                if (valueDisplay) {
                    let value = slider.value;
                    let unit = '';

                    // Determine unit based on slider ID
                    if (slider.id.includes('thickness') || slider.id.includes('wall') || slider.id.includes('offset') || slider.id.includes('retention')) {
                        unit = ' mm';
                    } else if (slider.id.includes('angle')) {
                        unit = '°';
                    } else if (slider.id.includes('blockout')) {
                        const values = ['0%', '10%', '25%', '50%'];
                        value = values[parseInt(value)] || value + '%';
                        unit = '';
                    }

                    valueDisplay.textContent = value + unit;
                }
            });
        }
    });
}

function initializeUploadHandlers() {
    const uploadAreas = document.querySelectorAll('.upload-area');
    uploadAreas.forEach(area => {
        if (area) {
            const fileInput = area.querySelector('.file-input');
            const checkbox = area.querySelector('.jaw-checkbox');
            const statusDiv = area.querySelector('.upload-status');

            if (fileInput) {
                fileInput.addEventListener('change', function() {
                    const file = this.files[0];
                    if (file) {
                        if (checkbox) checkbox.checked = true;
                        if (statusDiv) {
                            statusDiv.textContent = `File uploaded: ${file.name}`;
                            statusDiv.className = 'upload-status success';
                        }
                        updateUploadCount();
                    }
                });
            }

            // Drag and drop functionality
            area.addEventListener('dragover', function(e) {
                e.preventDefault();
                area.classList.add('drag-over');
            });

            area.addEventListener('dragleave', function(e) {
                e.preventDefault();
                area.classList.remove('drag-over');
            });

            area.addEventListener('drop', function(e) {
                e.preventDefault();
                area.classList.remove('drag-over');

                const files = e.dataTransfer.files;
                if (files.length > 0 && fileInput) {
                    fileInput.files = files;
                    const event = new Event('change', { bubbles: true });
                    fileInput.dispatchEvent(event);
                }
            });
        }
    });
}

function updateUploadCount() {
    const checkedBoxes = document.querySelectorAll('.jaw-checkbox:checked');
    const countElement = document.getElementById('upload-count');
    if (countElement) {
        countElement.textContent = `${checkedBoxes.length} of 2 scans uploaded`;
    }
}

function initializeBackToTop() {
    const backToTopButtons = document.querySelectorAll('.back-to-top');

    window.addEventListener('scroll', function() {
        backToTopButtons.forEach(button => {
            if (button) {
                if (window.pageYOffset > 300) {
                    button.classList.add('show');
                } else {
                    button.classList.remove('show');
                }
            }
        });
    });
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Navigation and section management
function showSection(sectionId) {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        if (section) {
            section.classList.remove('active');
        }
    });

    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    }
}

function showProductForm(productType) {
    showSection('product-form');

    const titleElement = document.getElementById('product-title');
    if (titleElement) {
        const titles = {
            'occlusal': 'Occlusal Night Guard Configuration',
            'bite-plane': 'Bite Plane Night Guard Configuration',
            'michigan': 'Michigan Night Guard Configuration'
        };
        titleElement.textContent = titles[productType] || 'Night Guard Configuration';
    }
}

// Authentication modal management
function openAuthModal(mode) {
    const modal = document.getElementById('auth-modal');
    const modalTitle = document.getElementById('modal-title');
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');

    if (modal && modalTitle && loginForm && signupForm) {
        modal.classList.add('active');

        if (mode === 'login') {
            modalTitle.textContent = 'Sign In to Vhub AI';
            loginForm.classList.add('active');
            signupForm.classList.remove('active');
        } else if (mode === 'signup') {
            modalTitle.textContent = 'Create Your Vhub AI Account';
            signupForm.classList.add('active');
            loginForm.classList.remove('active');
        }
    }
}

function closeAuthModal() {
    const modal = document.getElementById('auth-modal');
    if (modal) {
        modal.classList.remove('active');
    }
}

function switchAuthForm(mode) {
    const modalTitle = document.getElementById('modal-title');
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');

    if (modalTitle && loginForm && signupForm) {
        if (mode === 'login') {
            modalTitle.textContent = 'Sign In to Vhub AI';
            loginForm.classList.add('active');
            signupForm.classList.remove('active');
        } else if (mode === 'signup') {
            modalTitle.textContent = 'Create Your Vhub AI Account';
            signupForm.classList.add('active');
            loginForm.classList.remove('active');
        }
    }
}

function handleLogin() {
    // Simulate login process
    closeAuthModal();
    alert('Login successful!');
}

function handleSignup() {
    // Simulate signup process
    closeAuthModal();
    alert('Account created successfully!');
}

// Form functionality
function toggleCustomIdInput() {
    const select = document.getElementById('idTagSelect');
    const patientContainer = document.getElementById('patientIdContainer');
    const caseContainer = document.getElementById('caseNumberContainer');
    const customContainer = document.getElementById('customIdContainer');

    if (select && patientContainer && caseContainer && customContainer) {
        // Hide all containers first
        patientContainer.style.display = 'none';
        caseContainer.style.display = 'none';
        customContainer.style.display = 'none';

        // Show relevant container based on selection
        const value = select.value;
        if (value === 'patient-id') {
            patientContainer.style.display = 'block';
        } else if (value === 'case-number') {
            caseContainer.style.display = 'block';
        } else if (value === 'custom') {
            customContainer.style.display = 'block';
        }
    }
}

function updateBoundaryOptions() {
    const dropdown = document.getElementById('boundary-type-dropdown');
    const subgingivalContainer = document.getElementById('subgingival-container');
    const equigingivalContainer = document.getElementById('equigingival-container');
    const supragingivalContainer = document.getElementById('supragingival-container');

    if (dropdown && subgingivalContainer && equigingivalContainer && supragingivalContainer) {
        // Hide all containers
        subgingivalContainer.style.display = 'none';
        equigingivalContainer.style.display = 'none';
        supragingivalContainer.style.display = 'none';

        // Show relevant container
        const value = dropdown.value;
        if (value === 'subgingival') {
            subgingivalContainer.style.display = 'block';
        } else if (value === 'equigingival') {
            equigingivalContainer.style.display = 'block';
        } else if (value === 'supragingival') {
            supragingivalContainer.style.display = 'block';
        }
    }
}

// Order management
function submitOrder() {
    // Show order review modal
    showOrderReview();
}

function showOrderReview() {
    const modal = document.getElementById('order-review-overlay');
    if (modal) {
        modal.classList.add('active');
        populateOrderReview();
    }
}

function closeOrderReview() {
    const modal = document.getElementById('order-review-overlay');
    if (modal) {
        modal.classList.remove('active');
    }
}

function populateOrderReview() {
    // This would populate the review modal with form data
    // Implementation depends on form structure
}

function editOrder() {
    closeOrderReview();
}

function confirmOrder() {
    closeOrderReview();
    showAIProcessingPopup();
}

// Status tracker
function updateStatusTracker(step) {
    const steps = document.querySelectorAll('.status-step');
    const stepOrder = ['upload', 'payment', 'processing', 'download', 'complete'];
    const currentStepIndex = stepOrder.indexOf(step);

    steps.forEach((stepElement, index) => {
        if (stepElement) {
            if (index <= currentStepIndex) {
                stepElement.classList.add('active');
            } else {
                stepElement.classList.remove('active');
            }
        }
    });
}

function completeAIProcessing() {
    // Mark as complete and stop animations
    const logoWrapper = document.querySelector('.ai-logo-wrapper');
    if (logoWrapper) {
        logoWrapper.className = 'ai-logo-wrapper complete';
    }

    const textElement = document.getElementById('ai-processing-text');
    const statusText = document.querySelector('.status-text');

    if (textElement) {
        textElement.innerHTML = '✅ <strong>AI Processing Complete!</strong><br>Your night guard design is ready.';
    }

    if (statusText) {
        statusText.textContent = '🎉 Processing Finished!';
    }

    // Update progress bar to 100%
    const progressBar = document.querySelector('.ai-progress-fill');
    if (progressBar) {
        progressBar.style.width = '100%';
    }

    // Update all status dots to active
    const statusDots = document.querySelectorAll('.status-dot');
    statusDots.forEach(dot => {
        dot.classList.add('active');
    });

    // Update main status tracker to processing
    updateStatusTracker('processing');

    // Auto progress to download phase
    setTimeout(() => {
        startDownloadPhase();
    }, 4000);
}

function startDownloadPhase() {
    const textElement = document.getElementById('ai-processing-text');
    const statusText = document.querySelector('.status-text');
    const popup = document.getElementById('ai-processing-popup');

    // Update popup title for download phase
    const popupTitle = popup.querySelector('.popup-title');
    if (popupTitle) {
        popupTitle.innerHTML = '📥 <strong>Download Phase</strong>';
    }

    // Update to download phase
    if (textElement) {
        textElement.innerHTML = '📁 <strong>Preparing Files for Download...</strong><br>Generating STL files optimized for production';
    }

    if (statusText) {
        statusText.textContent = '📁 Generating Production Files...';
    }

    // Update status tracker to download
    updateStatusTracker('download');

    // Show download progress simulation
    simulateDownloadProgress();

    // Auto progress to complete after download simulation
    setTimeout(() => {
        completeDownloadPhase();
    }, 4000);
}

function simulateDownloadProgress() {
    const progressBar = document.querySelector('.ai-progress-fill');
    const statusText = document.querySelector('.status-text');

    const downloadSteps = [
        { text: ' Generating STL file...', progress: 75 },
        { text: ' Optimizing for manufacturing...', progress: 85 },
        { text: ' Packaging files...', progress: 95 },
        { text: ' Files ready for download!', progress: 100 }
    ];

    let currentStep = 0;

    function updateDownloadStep() {
        if (currentStep < downloadSteps.length) {
            const step = downloadSteps[currentStep];

            if (statusText) {
                statusText.textContent = step.text;
            }

            if (progressBar) {
                progressBar.style.width = step.progress + '%';
            }

            currentStep++;
            setTimeout(updateDownloadStep, 1200);
        }
    }

    updateDownloadStep();
}

function completeDownloadPhase() {
    const textElement = document.getElementById('ai-processing-text');
    const statusText = document.querySelector('.status-text');
    const popup = document.getElementById('ai-processing-popup');

    // Update popup title for complete phase
    const popupTitle = popup.querySelector('.popup-title');
    if (popupTitle) {
        popupTitle.innerHTML = ' <strong>Order Complete!</strong>';
    }

    // Update to complete phase
    if (textElement) {
        textElement.innerHTML = ' <strong>Order Successfully Completed!</strong><br>Your night guard CAD design files are ready for download and 3D Printing.';
    }

    if (statusText) {
        statusText.textContent = ' Thank You for using our service - Ready to Download!';
    }

    // Update status tracker to complete
    updateStatusTracker('complete');

    // Update main submit button to show completion
    const submitBtn = document.querySelector('.submit-btn');
    if (submitBtn) {
        submitBtn.innerHTML = '<i class="fas fa-check-circle"></i> ORDER COMPLETE!';
        submitBtn.style.background = 'linear-gradient(135deg, #27ae60, #2ecc71)';
        submitBtn.disabled = true;
    }

    // Show success animation
    showSuccessAnimation();

    // Show completion actions after complete
    setTimeout(() => {
        showCompletionActions();
    }, 3500);
}

function showSuccessAnimation() {
    const logoWrapper = document.querySelector('.ai-logo-wrapper');
    if (logoWrapper) {
        // Add success class for special animations
        logoWrapper.classList.add('success-complete');

        // Create success particles
        const successParticles = document.createElement('div');
        successParticles.className = 'success-particles';
        successParticles.innerHTML = `
            <div class="success-particle"><i class="fas fa-check-circle"></i></div>
            <div class="success-particle"><i class="fas fa-star"></i></div>
            <div class="success-particle"><i class="fas fa-award"></i></div>
            <div class="success-particle"><i class="fas fa-medal"></i></div>
            <div class="success-particle"><i class="fas fa-trophy"></i></div>
            <div class="success-particle"><i class="fas fa-thumbs-up"></i></div>
        `;
        logoWrapper.appendChild(successParticles);

        // Remove particles after animation
        setTimeout(() => {
            if (successParticles.parentNode) {
                successParticles.remove();
            }
        }, 3000);
    }
}

function showDownloadInterface() {
    // Update submit button to download state
    const submitBtn = document.querySelector('.submit-btn');
    if (submitBtn) {
        submitBtn.innerHTML = '<i class="fas fa-download"></i> Download Your Night Guard';
        submitBtn.style.background = 'linear-gradient(135deg, #27ae60, #2ecc71)';
    }
    // Call downloadFiles when the button is clicked
    //submitBtn.onclick = downloadFiles;
}

function showCompletionActions() {
    const popup = document.getElementById('ai-processing-popup');
    if (!popup) return;

    // Remove existing actions if any
    const existingActions = popup.querySelector('.popup-actions');
    if (existingActions) {
        existingActions.remove();
    }

    // Create completion actions section
    const actionsHTML = `
        <div class="popup-actions" style="margin-top: 2rem; display: flex; gap: 1rem; justify-content: center;">
            <button class="popup-btn primary" onclick="downloadAndClose()" style="background: linear-gradient(135deg, #27ae60, #2ecc71); color: white; border: none; padding: 12px 24px; border-radius: 12px; font-weight: 600; cursor: pointer; transition: all 0.3s ease;">
                <i class="fas fa-download"></i>
                Download & Close
            </button>
            <button class="popup-btn secondary" onclick="hideAIProcessingPopup()" style="background: #f8f9fa; color: #6c757d; border: 1px solid #dee2e6; padding: 12px 24px; border-radius: 12px; font-weight: 600; cursor: pointer; transition: all 0.3s ease;">
                <i class="fas fa-times"></i>
                Close
            </button>
        </div>
    `;

    // Add actions to popup
    const processingMessage = popup.querySelector('.processing-message');
    if (processingMessage) {
        processingMessage.insertAdjacentHTML('beforeend', actionsHTML);
    }

    // Update main page status tracker to complete
    updateStatusTracker('complete');
}

function downloadAndClose() {
    // Simulate file download
    const link = document.createElement('a');
    link.href = '#'; // In real implementation, this would be the actual file URL
    link.download = 'night_guard_design.stl';
    link.click();

    // Update status and close popup
    updateStatusTracker('complete');
    hideAIProcessingPopup();
    showDownloadInterface();

    // Show success message
    setTimeout(() => {
        alert('🎉 Files downloaded successfully! Your night guard design is complete.');
    }, 500);
}

// Add hover effects for popup buttons
document.addEventListener('DOMContentLoaded', function() {
    // Event delegation for dynamically added buttons
    document.addEventListener('mouseenter', function(e) {
        if (e.target.classList.contains('popup-btn')) {
            if (e.target.classList.contains('primary')) {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 8px 25px rgba(39, 174, 96, 0.3)';
            } else if (e.target.classList.contains('secondary')) {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.1)';
            }
        }
    }, true);

    document.addEventListener('mouseleave', function(e) {
        if (e.target.classList.contains('popup-btn')) {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = 'none';
        }
    }, true);
});

function downloadFiles() {
    // Simulate file download
    updateStatusTracker('complete');

    const submitBtn = document.querySelector('.submit-btn');
    if (submitBtn) {
        submitBtn.innerHTML = '<i class="fas fa-check"></i> Order Complete!';
        submitBtn.style.background = 'linear-gradient(135deg, #27ae60, #2ecc71)';
        submitBtn.disabled = true;

        // Show new order button
        setTimeout(() => {
            const formActions = document.querySelector('.form-actions');
            if (formActions) {
                formActions.innerHTML = `
                    <button class="submit-btn" onclick="startNewOrder()" style="background: linear-gradient(135deg, #00E5FF, #A259FF);">
                        <i class="fas fa-plus"></i>
                        Start New Order
                    </button>
                `;
            }
        }, 2000);
    }
}

// Order Submission - Show Review First
function submitOrder() {
    console.log('submitOrder function called');

    // Validation - require at least one file
    const uploadCount = (uploadedFiles.upper ? 1 : 0) + (uploadedFiles.lower ? 1 : 0);

    if (uploadCount === 0) {
        alert('Please upload at least one jaw scan before submitting.');
        return;
    }

    const paymentMethodRadio = document.querySelector('input[name="payment"]:checked');
    if (!paymentMethodRadio) {
        alert('Please select a payment method.');
        return;
    }

    const paymentMethod = paymentMethodRadio.value;

    if (paymentMethod === 'card') {
        const cardNumber = document.querySelector('input[placeholder="Card Number"]');
        const cardName = document.querySelector('input[placeholder="Cardholder Name"]');

        if (!cardNumber || !cardName || !cardNumber.value || !cardName.value) {
            alert('Please fill in all credit card information.');
            return;
        }
    }

    // Show order review instead of immediately processing
    showOrderReview();
}

// Order Review Functions
function showOrderReview() {
    populateOrderReview();
    const overlay = document.getElementById('order-review-overlay');
    if (overlay) {
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeOrderReview() {
    const overlay = document.getElementById('order-review-overlay');
    if (overlay) {
        overlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

function populateOrderReview() {
    // Product Information
    const productImages = {
        'occlusal': 'attached_assets/9.png',
        'bite-plane': 'attached_assets/10.png',
        'michigan': 'attached_assets/11.png'
    };

    const productNames = {
        'occlusal': 'Occlusal Night Guard',
        'bite-plane': 'Bite Plane Night Guard',
        'michigan': 'Michigan Night Guard'
    };

    const productDescriptions = {
        'occlusal': 'Full coverage protection for bruxism',
        'bite-plane': 'Anterior guidance with posterior disclusion',
        'michigan': 'University of Michigan design standard'
    };

    // Update product info - ensure currentProduct has a value
    const selectedProduct = currentProduct || 'occlusal'; // Default to occlusal if not set

    const productImage = document.getElementById('review-product-image');
    const productName = document.getElementById('review-product-name');
    const productDescription = document.getElementById('review-product-description');
    const archInfo = document.getElementById('review-arch');

    if (productImage) {
        productImage.src = productImages[selectedProduct] || 'attached_assets/9.png';
        productImage.alt = productNames[selectedProduct] || 'Night Guard';
        // Add error handling for image loading
        productImage.onerror = function() {
            this.src = 'attached_assets/9.png'; // Fallback image
        };
    }

    if (productName) {
        productName.textContent = productNames[selectedProduct] || 'Occlusal Night Guard';
    }

    if (productDescription) {
        productDescription.textContent = productDescriptions[selectedProduct] || 'Full coverage protection for bruxism';
    }

    // Get selected arch
    const selectedArch = document.querySelector('input[name="arch"]:checked');
    if (archInfo && selectedArch) {
        archInfo.textContent = selectedArch.value.charAt(0).toUpperCase() + selectedArch.value.slice(1) + ' Arch';
    } else if (archInfo) {
        archInfo.textContent = 'Upper Arch'; // Default value
    }

    // Parameters
    updateReviewParameter('review-angle', 'angle-slider', '°');
    updateReviewParameter('review-thickness', 'thickness-slider', ' mm');
    updateReviewParameter('review-offset', 'offset-slider', ' mm');
    updateReviewParameter('review-wall-thickness', 'wall-thickness-slider', ' mm');
    updateReviewParameter('review-retention', 'retention-slider', ' mm');

    // Smoothing (blockout)
    const blockoutSlider = document.getElementById('blockout-slider');
    const reviewSmoothing = document.getElementById('review-smoothing');
    if (blockoutSlider && reviewSmoothing) {
        const blockoutLabels = ['0%', '10%', '15%', '20%'];
        reviewSmoothing.textContent = blockoutLabels[parseInt(blockoutSlider.value)] || blockoutSlider.value;
    }

    // Boundary
    const boundaryDropdown = document.getElementById('boundary-type-dropdown');
    const reviewBoundary = document.getElementById('review-boundary');
    if (boundaryDropdown && reviewBoundary) {
        let boundaryText = boundaryDropdown.options[boundaryDropdown.selectedIndex].text;

        // Add specific measurements for sub/supragingival
        if (boundaryDropdown.value === 'subgingival') {
            const subSlider = document.getElementById('subgingival-slider');
            if (subSlider) boundaryText += ` ${subSlider.value}mm`;
        } else if (boundaryDropdown.value === 'supragingival') {
            const supraSlider = document.getElementById('supragingival-slider');
            if (supraSlider) boundaryText += ` ${supraSlider.value}mm`;
        }

        reviewBoundary.textContent = boundaryText;
    }

    // ID Tag
    const idTagSelect = document.getElementById('idTagSelect');
    const reviewIdTag = document.getElementById('review-id-tag');
    if (idTagSelect && reviewIdTag) {
        let idTagText = 'None';
        if (idTagSelect.value !== 'none') {
            const inputs = {
                'patient-id': document.getElementById('patientIdInput'),
                'case-number': document.getElementById('caseNumberInput'),
                'custom': document.getElementById('customIdTagInput')
            };
            const input = inputs[idTagSelect.value];
            if (input && input.value) {
                idTagText = input.value;
            } else {
                idTagText = idTagSelect.options[idTagSelect.selectedIndex].text;
            }
        }
        reviewIdTag.textContent = idTagText;
    }

    // CAM Orientation
    const camSelect = document.querySelector('.setting-item:last-child select');
    const reviewCamOrientation = document.getElementById('review-cam-orientation');
    if (camSelect && reviewCamOrientation) {
        reviewCamOrientation.textContent = camSelect.options[camSelect.selectedIndex].text;
    }

    // Uploaded Files
    const upperFileDiv = document.getElementById('review-upper-file');
    const lowerFileDiv = document.getElementById('review-lower-file');
    const upperFilename = document.getElementById('review-upper-filename');
    const lowerFilename = document.getElementById('review-lower-filename');

    if (uploadedFiles.upper && upperFileDiv && upperFilename) {
        upperFileDiv.style.display = 'flex';
        upperFilename.textContent = uploadedFiles.upper.name;
    } else if (upperFileDiv) {
        upperFileDiv.style.display = 'none';
    }

    if (uploadedFiles.lower && lowerFileDiv && lowerFilename) {
        lowerFileDiv.style.display = 'flex';
        lowerFilename.textContent = uploadedFiles.lower.name;
    } else if (lowerFileDiv) {
        lowerFileDiv.style.display = 'none';
    }

    // Payment Method
    const paymentMethodRadio = document.querySelector('input[name="payment"]:checked');
    const reviewPaymentMethod = document.getElementById('review-payment-method');
    if (paymentMethodRadio && reviewPaymentMethod) {
        const paymentLabel = paymentMethodRadio.parentNode.querySelector('label').textContent.trim();
        reviewPaymentMethod.textContent = paymentLabel;
    }
}

function updateReviewParameter(reviewId, sliderId, unit) {
    const slider = document.getElementById(sliderId);
    const reviewElement = document.getElementById(reviewId);
    if (slider && reviewElement) {
        let value = parseFloat(slider.value);
        if (sliderId === 'offset-slider' || sliderId === 'retention-slider') {
            reviewElement.textContent = value.toFixed(3) + unit;
        } else if (sliderId === 'thickness-slider' || sliderId === 'wall-thickness-slider') {
            reviewElement.textContent = value.toFixed(1) + unit;
        } else {
            reviewElement.textContent = value + unit;
        }
    }
}

function editOrder() {
    closeOrderReview();
    // Optionally scroll to specific section or highlight areas that need attention
    // Scroll to the form section to allow editing
    const formSection = document.getElementById('product-form');
    if (formSection) {
        formSection.scrollIntoView({ behavior: 'smooth' });
    }
}

function confirmOrder() {
    closeOrderReview();

    // Now proceed with the original order processing
    // Show processing animation on submit button
    const submitBtn = document.querySelector('.submit-btn');
    if (submitBtn) {
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> ORDER PROCESSING...';
        submitBtn.disabled = true;
        submitBtn.style.background = 'linear-gradient(135deg, #00E5FF, #A259FF)';
        submitBtn.style.cursor = 'not-allowed';
    }

    // Update status tracker to processing
    updateStatusTracker('processing');

    // Show AI popup immediately with processing notification
    showProcessingNotification();

    // Show detailed AI popup after brief delay
    setTimeout(() => {
        showAIProcessingPopup();
    }, 800);
}

// Show immediate processing notification
function showProcessingNotification() {
    // Create and show a quick notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #667eea, #764ba2);
        color: white;
        padding: 15px 25px;
        border-radius: 12px;
        box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
        z-index: 10001;
        display: flex;
        align-items: center;
        gap: 10px;
        font-weight: 600;
        animation: slideInRight 0.3s ease-out;
    `;

    notification.innerHTML = `
        <i class="fas fa-cogs fa-spin" style="color: #fff;"></i>
        <span>🚀  Your order is being processed...</span>
    `;

    document.body.appendChild(notification);

    // Remove notification after 3 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.3s ease-in';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }
    }, 3000);
}

function startNewOrder() {
    // Reset the form and go back to products
    resetOrderForm();
    showSection('products');
}

function resetOrderForm() {
    // Reset uploaded files
    uploadedFiles = { upper: null, lower: null };

    // Reset file inputs and status
    document.querySelectorAll('.file-input').forEach(input => input.value = '');
    document.querySelectorAll('.upload-status').forEach(status => {
        status.innerHTML = '';
        status.classList.remove('success', 'error');
    });
    document.querySelectorAll('.jaw-checkbox').forEach(checkbox => checkbox.checked = false);

    // Reset upload areas
    document.querySelectorAll('.upload-area').forEach(area => {
        area.style.borderColor = '';
        area.style.backgroundColor = '';
    });

    // Reset status tracker
    resetStatusTracker();

    // Reset submit button
    const submitBtn = document.querySelector('.submit-btn');
    if (submitBtn) {
        submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Submit Order';
        submitBtn.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
        submitBtn.style.cursor = 'pointer';
        submitBtn.disabled = false;
        submitBtn.onclick = submitOrder;
    }

    // Update upload summary
    updateUploadSummary();
}

// Authentication Modal Functions
function openAuthModal(type) {
    const modal = document.getElementById('auth-modal');
    const title = document.getElementById('modal-title');

    if (type === 'login') {
        title.textContent = 'Sign In to Vhub AI';
        switchAuthForm('login');
    } else {
        title.textContent = 'Create Your Vhub AI Account';
        switchAuthForm('signup');
    }

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeAuthModal() {
    const modal = document.getElementById('auth-modal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';

    // Reset forms
    resetAuthForms();
}

function switchAuthForm(type) {
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const title = document.getElementById('modal-title');

    if (type === 'login') {
        loginForm.classList.add('active');
        signupForm.classList.remove('active');
        title.textContent = 'Sign In to Vhub AI';
    } else {
        signupForm.classList.add('active');
        loginForm.classList.remove('active');
        title.textContent = 'Create Your Vhub AI Account';
    }
}

function resetAuthForms() {
    // Reset all form inputs
    document.querySelectorAll('.auth-form input').forEach(input => {
        input.value = '';
    });

    // Reset checkboxes
    document.querySelectorAll('.auth-form input[type="checkbox"]').forEach(checkbox => {
        checkbox.checked = false;
    });

    // Reset password strength
    const strengthFill = document.querySelector('.strength-fill');
    const strengthText = document.querySelector('.strength-text');
    if (strengthFill) {
        strengthFill.style.width = '0%';
        strengthText.textContent = 'Password strength';
    }
}

// Password Strength Checker
function initializePasswordStrength() {
    const passwordInput = document.getElementById('signup-password');

    if (passwordInput) {
        passwordInput.addEventListener('input', function() {
            checkPasswordStrength(this.value);
        });
    }
}

function checkPasswordStrength(password) {
    const strengthFill = document.querySelector('.strength-fill');
    const strengthText = document.querySelector('.strength-text');

    if (!strengthFill || !strengthText) return;

    let strength = 0;
    let feedback = '';

    // Length check
    if (password.length >= 8) strength += 25;

    // Uppercase check
    if (/[A-Z]/.test(password)) strength += 25;

    // Lowercase check
    if (/[a-z]/.test(password)) strength += 25;

    // Number or special character check
    if (/[0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) strength += 25;

    strengthFill.style.width = strength + '%';

    if (strength === 0) {
        feedback = 'Password strength';
        strengthFill.style.background = '#e9ecef';
    } else if (strength <= 25) {
        feedback = 'Weak password';
        strengthFill.style.background = '#e74c3c';
    } else if (strength <= 50) {
        feedback = 'Fair password';
        strengthFill.style.background = '#f39c12';
    } else if (strength <= 75) {
        feedback = 'Good password';
        strengthFill.style.background = '#3498db';
    } else {
        feedback = 'Strong password';
        strengthFill.style.background = '#27ae60';
    }

    strengthText.textContent = feedback;
}

// Authentication Handlers
function handleLogin() {
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    if (!email || !password) {
        alert('Please fill in all required fields');
        return;
    }

    // Show loading state
    const submitBtn = document.querySelector('#login-form .submit-auth-btn');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Signing In...';
    submitBtn.disabled = true;

    // Simulate login process
    setTimeout(() => {
        // Simulate successful login
        alert('Login successful! Welcome to Vhub AI');
        closeAuthModal();

        // Update navbar to show user info
        updateNavbarForLoggedInUser('user@example.com');

        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }, 2000);
}

function handleSignup() {
    const firstName = document.getElementById('signup-firstname').value;
    const lastName = document.getElementById('signup-lastname').value;
    const email = document.getElementById('signup-email').value;
    const company = document.getElementById('signup-company').value;
    const password = document.getElementById('signup-password').value;
    const confirmPassword = document.getElementById('signup-confirm-password').value;
    const termsAgreed = document.getElementById('terms-agree').checked;

    if (!firstName || !lastName || !email || !password || !confirmPassword || !termsAgreed) {
        alert('Please fill in all required fields and agree to the terms');
        return;
    }

    if (password !== confirmPassword) {
        alert('Passwords do not match');
        return;
    }

    // Show loading state
    const submitBtn = document.querySelector('#signup-form .submit-auth-btn');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating Account...';
    submitBtn.disabled = true;

    // Simulate signup process
    setTimeout(() => {
        // Simulate successful signup
        alert('Account created successfully! Welcome to Vhub AI');
        closeAuthModal();

        // Update navbar to show user info
        updateNavbarForLoggedInUser(email);

        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }, 2000);
}

// Responsive navigation toggle (for mobile)
function toggleMobileNav() {
    const navLinks = document.querySelector('.nav-links');
    if (navLinks) {
        navLinks.classList.toggle('mobile-active');
    }
}

// Scroll to top function
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Back to top functionality
function initializeBackToTop() {
    const backToTopButtons = document.querySelectorAll('.back-to-top');

    window.addEventListener('scroll', () => {
        backToTopButtons.forEach(btn => {
            if (window.scrollY > 300) {
                btn.classList.add('show');
            } else {
                btn.classList.remove('show');
            }
        });
    });
}

// Enhanced mobile navigation
function initializeMobileNavigation() {
    const navbar = document.querySelector('.navbar');
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;

        // Hide navbar on scroll down, show on scroll up (mobile only)
        if (window.innerWidth <= 768) {
            if (currentScrollY > lastScrollY && currentScrollY > 100) {
                navbar.style.transform = 'translateY(-100%)';
            } else {
                navbar.style.transform = 'translateY(0)';
            }
        }

        lastScrollY = currentScrollY;

        // Update navbar background
        if (currentScrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.15)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.1)';
        }
    });
}

// Utility Functions
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

function updateNavbarForLoggedInUser(email) {
    // Implementation for updating navbar after login
    console.log('User logged in:', email);
}

// FAQ Functionality
function initializeFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        if (question) {
            question.addEventListener('click', function() {
                // Toggle active state
                item.classList.toggle('active');

                // Close other FAQ items (optional - for accordion behavior)
                // Uncomment the lines below if you want only one FAQ open at a time
                /*
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                    }
                });
                */
            });
        }
    });
}