import axios from 'axios';

const myApiKey = '30604189-8e45b74ccc7e3af0dfc4ff4c6';

const getParams = (query, page) => ({
    key: myApiKey,
    q: query,
    image_type: 'photo',
    orientation: 'horizontal',
    safesearch: 'true',
    page: page,
    per_page: 15,
});

export async function getImagesByQuery(query, page) {
    const response = await axios.get('https://pixabay.com/api/', {
        params: getParams(query, page),
    });

    return response.data;
}
