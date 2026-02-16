// Attendre que le DOM soit chargé
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM chargé ! Le projet est prêt.');
    
    // Initialiser les événements
    initEvents();
    
    // Initialiser les formulaires
    initForms();
    
    // Initialiser l'exercice pratique
    initCardForm();
});

// ============================================
// SECTION 2 : Sélection d'éléments
// ============================================

function selectById() {
    const element = document.getElementById('demo-element');
    const resultBox = document.getElementById('selection-result');
    
    if (element) {
        resultBox.innerHTML = `
            <strong>✅ Élément trouvé !</strong><br>
            ID: <code>demo-element</code><br>
            Type: <code>${element.tagName}</code><br>
            Contenu: ${element.textContent.substring(0, 50)}...
        `;
        resultBox.classList.add('show');
        
        // Mettre en surbrillance
        element.style.border = '3px solid #4CAF50';
        element.style.backgroundColor = '#e8f5e9';
        setTimeout(() => {
            element.style.border = '';
            element.style.backgroundColor = '';
        }, 2000);
    }
}

function selectByClass() {
    const elements = document.querySelectorAll('.demo-paragraph');
    const resultBox = document.getElementById('selection-result');
    
    if (elements.length > 0) {
        resultBox.innerHTML = `
            <strong>✅ ${elements.length} élément(s) trouvé(s) !</strong><br>
            Classe: <code>.demo-paragraph</code><br>
            Méthode: <code>querySelectorAll('.demo-paragraph')</code>
        `;
        resultBox.classList.add('show');
        
        // Mettre en surbrillance
        elements.forEach(el => {
            el.style.backgroundColor = '#fff3e0';
            el.style.padding = '5px';
            setTimeout(() => {
                el.style.backgroundColor = '';
                el.style.padding = '';
            }, 2000);
        });
    }
}

function selectAll() {
    const elements = document.querySelectorAll('p');
    const resultBox = document.getElementById('selection-result');
    
    resultBox.innerHTML = `
        <strong>✅ ${elements.length} paragraphe(s) trouvé(s) !</strong><br>
        Sélecteur: <code>p</code><br>
        Méthode: <code>querySelectorAll('p')</code>
    `;
    resultBox.classList.add('show');
}

// ============================================
// SECTION 3 : Modifier le contenu
// ============================================

function modifyText() {
    const element = document.getElementById('text-target');
    const newText = document.getElementById('new-text').value;
    
    if (element) {
        element.textContent = newText;
        showCodePreview('style-code', `element.textContent = "${newText}";`);
    }
}

function modifyHTML() {
    const element = document.getElementById('text-target');
    const newText = document.getElementById('new-text').value;
    
    if (element) {
        element.innerHTML = `<strong>${newText}</strong> <em>(avec HTML)</em>`;
        showCodePreview('style-code', `element.innerHTML = "<strong>${newText}</strong>";`);
    }
}

// ============================================
// SECTION 4 : Modifier les styles
// ============================================

function applyStyles() {
    const element = document.getElementById('style-target');
    const color = document.getElementById('color-picker').value;
    const fontSize = document.getElementById('font-size').value;
    const codeBox = document.getElementById('style-code');
    
    if (element) {
        element.style.color = color;
        element.style.fontSize = fontSize + 'px';
        element.style.fontWeight = 'bold';
        
        const code = `element.style.color = "${color}";\nelement.style.fontSize = "${fontSize}px";`;
        showCodePreview('style-code', code);
    }
}

function resetStyles() {
    const element = document.getElementById('style-target');
    const colorPicker = document.getElementById('color-picker');
    const fontSizeSlider = document.getElementById('font-size');
    
    if (element) {
        element.style.color = '';
        element.style.fontSize = '';
        element.style.fontWeight = '';
        
        colorPicker.value = '#4CAF50';
        fontSizeSlider.value = 16;
        
        document.getElementById('style-code').classList.remove('show');
    }
}

// ============================================
// SECTION 5 : Créer/Supprimer des éléments
// ============================================

function addListItem() {
    const input = document.getElementById('new-item');
    const list = document.getElementById('dynamic-list');
    const codeBox = document.getElementById('create-code');
    
    if (input.value.trim() === '') {
        alert('Veuillez entrer un texte !');
        return;
    }
    
    // Créer un nouvel élément <li>
    const newItem = document.createElement('li');
    newItem.textContent = input.value;
    
    // Ajouter au DOM
    list.appendChild(newItem);
    
    // Afficher le code
    const code = `const newItem = document.createElement('li');\nnewItem.textContent = "${input.value}";\nlist.appendChild(newItem);`;
    showCodePreview('create-code', code);
    
    // Vider l'input
    input.value = '';
    
    // Animation
    newItem.style.opacity = '0';
    newItem.style.transform = 'translateY(-10px)';
    setTimeout(() => {
        newItem.style.transition = 'all 0.3s';
        newItem.style.opacity = '1';
        newItem.style.transform = 'translateY(0)';
    }, 10);
}

function removeLastItem() {
    const list = document.getElementById('dynamic-list');
    const items = list.querySelectorAll('li');
    
    if (items.length > 0) {
        const lastItem = items[items.length - 1];
        lastItem.style.transition = 'all 0.3s';
        lastItem.style.opacity = '0';
        lastItem.style.transform = 'translateX(-20px)';
        
        setTimeout(() => {
            lastItem.remove();
            showCodePreview('create-code', 'lastItem.remove();');
        }, 300);
    } else {
        alert('La liste est vide !');
    }
}

function clearList() {
    const list = document.getElementById('dynamic-list');
    
    if (confirm('Voulez-vous vraiment vider toute la liste ?')) {
        list.innerHTML = '';
        document.getElementById('create-code').classList.remove('show');
    }
}

// ============================================
// SECTION 6 : Événements
// ============================================

function initEvents() {
    const clickBtn = document.getElementById('click-btn');
    const hoverArea = document.getElementById('hover-area');
    const inputEvent = document.getElementById('input-event');
    
    // Événement click
    if (clickBtn) {
        clickBtn.addEventListener('click', function() {
            logEvent('click', 'Bouton cliqué !');
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 100);
        });
    }
    
    // Événement mouseover
    if (hoverArea) {
        hoverArea.addEventListener('mouseenter', function() {
            logEvent('mouseenter', 'Zone survolée !');
            this.style.transform = 'scale(1.05)';
        });
        
        hoverArea.addEventListener('mouseleave', function() {
            logEvent('mouseleave', 'Souris sortie de la zone');
            this.style.transform = '';
        });
    }
    
    // Événement input
    if (inputEvent) {
        inputEvent.addEventListener('input', function() {
            logEvent('input', `Texte saisi: "${this.value}"`);
        });
        
        inputEvent.addEventListener('focus', function() {
            logEvent('focus', 'Champ de saisie activé');
            this.style.borderColor = '#4CAF50';
        });
        
        inputEvent.addEventListener('blur', function() {
            logEvent('blur', 'Champ de saisie désactivé');
            this.style.borderColor = '';
        });
    }
}

function logEvent(type, message) {
    const eventList = document.getElementById('event-list');
    const timestamp = new Date().toLocaleTimeString();
    
    const eventItem = document.createElement('div');
    eventItem.className = 'event-item';
    eventItem.innerHTML = `<strong>[${timestamp}]</strong> ${type.toUpperCase()}: ${message}`;
    
    eventList.insertBefore(eventItem, eventList.firstChild);
    
    // Limiter à 10 événements
    while (eventList.children.length > 10) {
        eventList.removeChild(eventList.lastChild);
    }
}

// ============================================
// SECTION 7 : Manipulation des classes
// ============================================

function toggleClass() {
    const element = document.getElementById('class-target');
    if (element) {
        element.classList.toggle('active');
        logClassState(element);
    }
}

function addClass() {
    const element = document.getElementById('class-target');
    if (element) {
        element.classList.add('highlight');
        logClassState(element);
    }
}

function removeClass() {
    const element = document.getElementById('class-target');
    if (element) {
        element.classList.remove('highlight');
        logClassState(element);
    }
}

function resetClasses() {
    const element = document.getElementById('class-target');
    if (element) {
        element.className = 'box';
        logClassState(element);
    }
}

function logClassState(element) {
    const classes = element.className.split(' ').filter(c => c);
    console.log('Classes actuelles:', classes);
}

// ============================================
// SECTION 8 : Manipulation des formulaires
// ============================================

function initForms() {
    const form = document.getElementById('demo-form');
    
    if (form) {
        // Gérer la soumission du formulaire
        form.addEventListener('submit', function(e) {
            e.preventDefault(); // Empêcher le rechargement de la page
            
            if (validateForm()) {
                handleFormSubmit();
            }
        });
        
        // Validation en temps réel
        const nameInput = document.getElementById('form-name');
        const emailInput = document.getElementById('form-email');
        
        if (nameInput) {
            nameInput.addEventListener('blur', function() {
                validateField(this, 'name-error', 'Le nom est requis');
            });
        }
        
        if (emailInput) {
            emailInput.addEventListener('blur', function() {
                validateEmailField(this, 'email-error');
            });
        }
    }
}

function validateForm() {
    const nameInput = document.getElementById('form-name');
    const emailInput = document.getElementById('form-email');
    let isValid = true;
    
    // Valider le nom
    if (!validateField(nameInput, 'name-error', 'Le nom est requis')) {
        isValid = false;
    }
    
    // Valider l'email
    if (!validateEmailField(emailInput, 'email-error')) {
        isValid = false;
    }
    
    return isValid;
}

function validateField(input, errorId, errorMessage) {
    const errorElement = document.getElementById(errorId);
    
    if (input.value.trim() === '') {
        input.classList.add('invalid');
        if (errorElement) {
            errorElement.textContent = errorMessage;
        }
        return false;
    } else {
        input.classList.remove('invalid');
        if (errorElement) {
            errorElement.textContent = '';
        }
        return true;
    }
}

function validateEmailField(input, errorId) {
    const errorElement = document.getElementById(errorId);
    const email = input.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (email === '') {
        input.classList.add('invalid');
        if (errorElement) {
            errorElement.textContent = 'L\'email est requis';
        }
        return false;
    } else if (!emailRegex.test(email)) {
        input.classList.add('invalid');
        if (errorElement) {
            errorElement.textContent = 'Format d\'email invalide';
        }
        return false;
    } else {
        input.classList.remove('invalid');
        if (errorElement) {
            errorElement.textContent = '';
        }
        return true;
    }
}

function handleFormSubmit() {
    const formData = getFormData();
    const resultBox = document.getElementById('form-result');
    
    // Afficher les données
    resultBox.innerHTML = `
        <h4>✅ Formulaire soumis avec succès !</h4>
        <pre>${JSON.stringify(formData, null, 2)}</pre>
    `;
    resultBox.classList.add('show');
    
    // Afficher le code
    showCodePreview('form-code', `// Récupérer les données du formulaire\nconst formData = new FormData(form);\nconst data = Object.fromEntries(formData);\n\n// Ou manuellement :\nconst name = document.getElementById('form-name').value;\nconst email = document.getElementById('form-email').value;`);
    
    // Réinitialiser après 5 secondes (optionnel)
    setTimeout(() => {
        resultBox.classList.remove('show');
    }, 10000);
}

function getFormData() {
    const form = document.getElementById('demo-form');
    const formData = new FormData(form);
    const data = {};
    
    // Récupérer les valeurs des champs texte
    data.name = document.getElementById('form-name').value;
    data.email = document.getElementById('form-email').value;
    data.age = document.getElementById('form-age').value;
    data.country = document.getElementById('form-country').value;
    data.bio = document.getElementById('form-bio').value;
    
    // Récupérer les checkboxes sélectionnées
    const languages = [];
    document.querySelectorAll('input[name="languages"]:checked').forEach(checkbox => {
        languages.push(checkbox.value);
    });
    data.languages = languages;
    
    // Récupérer le radio button sélectionné
    const levelRadio = document.querySelector('input[name="level"]:checked');
    data.level = levelRadio ? levelRadio.value : '';
    
    return data;
}

function resetForm() {
    const form = document.getElementById('demo-form');
    const resultBox = document.getElementById('form-result');
    
    if (form) {
        form.reset();
        
        // Réinitialiser les erreurs
        document.querySelectorAll('.invalid').forEach(el => {
            el.classList.remove('invalid');
        });
        document.querySelectorAll('.error-message').forEach(el => {
            el.textContent = '';
        });
        
        // Masquer le résultat
        resultBox.classList.remove('show');
        document.getElementById('form-code').classList.remove('show');
        
        showCodePreview('form-code', 'form.reset(); // Réinitialise tous les champs');
    }
}

function fillForm() {
    // Pré-remplir le formulaire avec des données d'exemple
    document.getElementById('form-name').value = 'Jean Dupont';
    document.getElementById('form-email').value = 'jean.dupont@example.com';
    document.getElementById('form-age').value = '28';
    document.getElementById('form-country').value = 'fr';
    document.getElementById('form-bio').value = 'Développeur web passionné par JavaScript et le DOM !';
    
    // Cocher des checkboxes
    document.querySelector('input[value="javascript"]').checked = true;
    document.querySelector('input[value="python"]').checked = true;
    
    // Sélectionner un radio button
    document.querySelector('input[value="intermediate"]').checked = true;
    
    showCodePreview('form-code', `// Pré-remplir un champ\ndocument.getElementById('form-name').value = 'Jean Dupont';\n\n// Cocher une checkbox\ndocument.querySelector('input[value="javascript"]').checked = true;\n\n// Sélectionner un radio button\ndocument.querySelector('input[value="intermediate"]').checked = true;`);
}

// Fonction pour afficher les données (bouton séparé)
window.getFormData = function() {
    const data = getFormData();
    const resultBox = document.getElementById('form-result');
    
    resultBox.innerHTML = `
        <h4>📋 Données du formulaire :</h4>
        <pre>${JSON.stringify(data, null, 2)}</pre>
    `;
    resultBox.classList.add('show');
    
    showCodePreview('form-code', `// Récupérer la valeur d'un input\nelement.value\n\n// Récupérer les checkboxes cochées\ndocument.querySelectorAll('input[type="checkbox"]:checked')\n\n// Récupérer le radio sélectionné\ndocument.querySelector('input[type="radio"]:checked')`);
};

// ============================================
// SECTION 9 : Exercice pratique - Formulaire de carte
// ============================================

function initCardForm() {
    const form = document.getElementById('card-form');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            createCard();
        });
    }
}

function createCard() {
    const nameInput = document.getElementById('card-name');
    const roleInput = document.getElementById('card-role');
    const colorInput = document.getElementById('card-color');
    const cardsOutput = document.getElementById('cards-output');
    
    const name = nameInput.value.trim();
    const role = roleInput.value.trim();
    const color = colorInput.value;
    
    if (name === '' || role === '') {
        alert('Veuillez remplir tous les champs !');
        return;
    }
    
    // Créer l'élément de la carte
    const card = document.createElement('div');
    card.className = 'card';
    card.style.borderLeftColor = color;
    
    // Créer le contenu
    card.innerHTML = `
        <h4>${name}</h4>
        <p>${role}</p>
        <button onclick="deleteCard(this)">Supprimer</button>
    `;
    
    // Ajouter au DOM
    cardsOutput.appendChild(card);
    
    // Animation
    card.style.opacity = '0';
    card.style.transform = 'scale(0.8)';
    setTimeout(() => {
        card.style.transition = 'all 0.3s';
        card.style.opacity = '1';
        card.style.transform = 'scale(1)';
    }, 10);
    
    // Réinitialiser le formulaire
    nameInput.value = '';
    roleInput.value = '';
    colorInput.value = '#4CAF50';
}

function deleteCard(button) {
    const card = button.parentElement;
    card.style.transition = 'all 0.3s';
    card.style.opacity = '0';
    card.style.transform = 'scale(0.8)';
    
    setTimeout(() => {
        card.remove();
    }, 300);
}

// ============================================
// Fonctions utilitaires
// ============================================

function showCodePreview(elementId, code) {
    const codeBox = document.getElementById(elementId);
    if (codeBox) {
        codeBox.textContent = code;
        codeBox.classList.add('show');
    }
}

// Exposer deleteCard globalement pour les onclick
window.deleteCard = deleteCard;
