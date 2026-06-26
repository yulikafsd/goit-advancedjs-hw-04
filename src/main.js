import iziToast from 'izitoast';

import { getImagesByQuery } from './js/pixabay-api';
import {
    createGallery,
    clearGallery,
    showLoader,
    hideLoader,
    showLoadMoreButton,
    hideLoadMoreButton,
} from './js/render-functions';

const form = document.querySelector('.form');
const loadBtn = document.querySelector('.load-more-button');
let page;
let value;
let totalPages;

const onSubmit = async e => {
    e.preventDefault();

    if (loadBtn.classList.contains('visible')) {
        hideLoadMoreButton();
    }

    page = 1;

    value = form.elements['search-text'].value.trim();

    if (value == '') {
        iziToast.warning({
            position: 'topRight',
            message: 'Your search query is empty. Please try again!',
        });
        form.reset();
        return;
    }

    clearGallery();
    showLoader();

    try {
        const data = await getImagesByQuery(value, page);

        if (data.totalHits === 0) {
            iziToast.error({
                position: 'topRight',
                message:
                    'Sorry, there are no images matching your search query. Please try again!',
            });
            return;
        }

        totalPages = Math.ceil(data.totalHits / 15);
        createGallery(data.hits);

        if (page < totalPages) {
            showLoadMoreButton();
        }
    } catch (error) {
        iziToast.error({
            position: 'topRight',
            message: error.message,
        });
    } finally {
        hideLoader();
        form.reset();
    }
};

const onClick = async e => {
    hideLoadMoreButton();
    showLoader();
    page += 1;

    try {
        const data = await getImagesByQuery(value, page);
        createGallery(data.hits);

        setTimeout(() => {
            const galleryItemElem = document.querySelector('.gallery-item');

            if (galleryItemElem) {
                const rect = galleryItemElem.getBoundingClientRect();
                window.scrollBy({
                    top: rect.height * 2,
                    behavior: 'smooth',
                });
            }
        }, 100);

        if (page === totalPages) {
            iziToast.info({
                position: 'topRight',
                message: "We're sorry, there are no more posts to load",
            });
        } else {
            showLoadMoreButton();
        }
    } catch (error) {
        iziToast.error({
            position: 'topRight',
            message: error.message,
        });
    } finally {
        hideLoader();
    }
};

form.addEventListener('submit', onSubmit);
loadBtn.addEventListener('click', onClick);
