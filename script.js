class AdvancedImageGallery {
    constructor() {
        this.galleryElement = document.getElementsByClassName('gallery')[0];
        this.loadBtn = document.getElementsByClassName('load')[0];
        this.clearBtn = document.getElementsByClassName('reset')[0];
        this.images = [];
        this.currentImageIndex = 0;

        this.init();
    }

    init() {
        this.imagePaths = [
            'images/kitty1.jpg',
            'images/kitty2.jpg',
            'images/kitty3.jpg',
            'images/kitty4.jpg',
            'images/kitty5.jpg',
            'images/kitty6.jpg',
            'images/kitty7.jpg',
            'images/kitty8.jpg',
            'images/kitty9.jpg',
            'images/kitty10.jpg',
            'images/kitty11.jpg',
        ];

        if (this.loadBtn && this.clearBtn) {
            this.loadBtn.addEventListener('click', () => this.loadImages());
            this.clearBtn.addEventListener('click', () => this.clearGallery());
            this.clearBtn.disabled = true;
        } else {
            console.error('Кнопки не найдены! Проверьте классы: load и reset');
        }
    }

    async loadImages() {
    this.clearGallery();
    this.loadBtn.disabled = true;
    this.loadBtn.textContent = 'Загрузка...';


    const loadPromises = this.imagePaths.map(path => this.loadImage(path));

    try {
        const loadedImages = await Promise.all(loadPromises);
        console.log('Результат загрузки:', loadedImages);
        
        loadedImages.forEach((img, index) => {
            if (img) {
                this.galleryElement.appendChild(img);
                this.images.push(img);
            }
        });
    } catch (error) {
        console.error('Ошибка загрузки изображений:', error);
    } finally {
        this.loadBtn.disabled = false;
        this.loadBtn.textContent = 'Загрузить';
        this.updateButtonsState();
    }
}

    loadImage(src) {
        return new Promise((resolve) => {
            const img = new Image();
            img.src = src;
            img.alt = 'Gallery image';
            img.loading = 'lazy';
            
            img.onload = () => resolve(img);
            img.onerror = () => {
                const errorImg = new Image();
                errorImg.src = 'https://via.placeholder.com/150/ff0000/ffffff?text=Error';
                errorImg.alt = 'Failed to load';
                resolve(errorImg);
            };
        });
    }

    clearGallery() {
        while (this.galleryElement && this.galleryElement.firstChild) {
            this.galleryElement.removeChild(this.galleryElement.firstChild);
        }
        this.images = [];
        this.updateButtonsState();
    }
    
    updateButtonsState() {
        if (this.clearBtn) {
            this.clearBtn.disabled = this.images.length === 0;
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new AdvancedImageGallery();
});