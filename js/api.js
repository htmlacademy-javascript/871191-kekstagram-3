const BASE_URL = 'https://32.javascript.htmlacademy.pro/kekstagram';

const checkResponse = (response) => {
  if (!response.ok) {
    throw new Error('Ошибка запроса');
  }
  return response;
};

const getData = () => fetch(`${BASE_URL}/data`).then(checkResponse).then((response) => response.json());
const sendData = (body) => fetch(`${BASE_URL}/`, { method: 'POST', body }).then(checkResponse);

export { getData, sendData };
