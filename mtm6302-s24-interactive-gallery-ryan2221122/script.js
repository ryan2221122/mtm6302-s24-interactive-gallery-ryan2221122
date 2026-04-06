// Array of objects storing all image data
const imageData = [
    { 
        thumb: "images/products-_DSC_7392-16x20_1.webp",  // small thumbnail path
        hd: "images/products-_DSC_7392-16x20_1.webp",     // full size image path
        desc: "Grand Canyon View"                          // caption text
    },
    { 
        thumb: "images/BRYCE-CANYON-scaled.webp",          // small thumbnail path
        hd: "images/BRYCE-CANYON-scaled.webp",             // full size image path
        desc: "Bryce Canyon Hoodoos"                       // caption text
    },
    { 
        thumb: "images/landscape-photogaphy-white-sands.webp",  // small thumbnail path
        hd: "images/landscape-photogaphy-white-sands.webp",     // full size image path
        desc: "White Sands Desert"                               // caption text
    },
    { 
        thumb: "images/landscape-photography.webp",        // small thumbnail path
        hd: "images/landscape-photography.webp",           // full size image path
        desc: "Antelope Canyon"                            // caption text
    },
    { 
        thumb: "images/monument-valley-sunset-scaled.webp", // small thumbnail path
        hd: "images/monument-valley-sunset-scaled.webp",    // full size image path
        desc: "Monument Valley Sunset"                      // caption text
    }
];

// Grab the gallery container div from the HTML
const gallery = document.querySelector('#gallery-container');

// Grab the lightbox overlay div from the HTML
const lightbox = document.querySelector('#lightbox');

// Grab the HD image element inside the lightbox
const hdImg = document.querySelector('#hd-image');

// Grab the caption paragraph inside the lightbox
const caption = document.querySelector('#caption-text');

// Grab the close button inside the lightbox
const closeBtn = document.querySelector('#close-btn');


// Loop through every object in imageData
imageData.forEach((item, index) => {

    // Create a new <img> element in memory
    const img = document.createElement('img');

    // Set the src to the thumbnail path from the object
    img.src = item.thumb;

    // Set the alt text to the description for accessibility
    img.alt = item.desc;

    // Store the HD path as a custom data attribute on the element
    img.dataset.hd = item.hd;

    // Store the caption as a custom data attribute on the element
    img.dataset.caption = item.desc;

    // Store the index so we know which image was clicked
    img.dataset.index = index;

    // Add the finished <img> to the gallery div in the HTML
    gallery.appendChild(img);
});


// One click listener on the gallery handles ALL images (Event Delegation)
gallery.addEventListener('click', (e) => {

    // Check that what was clicked is actually an image
    if (e.target.tagName === 'IMG') {

        // Set the lightbox HD image src from the clicked image's data attribute
        hdImg.src = e.target.dataset.hd;

        // Set the caption text from the clicked image's data attribute
        caption.textContent = e.target.dataset.caption;

        // Add the 'active' class to make the lightbox visible
        lightbox.classList.add('active');
    }
});


// Click the HD image itself to close the lightbox
hdImg.addEventListener('click', () => {
    lightbox.classList.remove('active'); // removing 'active' hides the lightbox
});


// Click the ✕ close button to close the lightbox
closeBtn.addEventListener('click', () => {
    lightbox.classList.remove('active');
});


// Click the dark backdrop (outside the image) to close the lightbox
lightbox.addEventListener('click', (e) => {

    // e.target === lightbox means the click was on the backdrop, not the image
    if (e.target === lightbox) {
        lightbox.classList.remove('active');
    }
});


// Press the Escape key anywhere on the page to close the lightbox
document.addEventListener('keydown', (e) => {

    // e.key checks which key was pressed
    if (e.key === 'Escape') {
        lightbox.classList.remove('active');
    }
});