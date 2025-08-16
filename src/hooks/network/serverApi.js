export function doRequest(method, endpoint, data, successCallback, failCallback) {
  const BASE_URL = `https://dwt-test.resf.pe.kr:57394`;

  const options = {
    method: method,
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json"
    }
  };
  if (!(method in ['GET', 'OPTIONS']) && data !== null) {
    options['body'] = JSON.stringify(data);
  }

  console.log(method, BASE_URL + endpoint, options['body']);

  fetch(BASE_URL + endpoint, options).then(
    (response) => {
      response.json().then((result) => {
        response.ok ? successCallback(result) : failCallback(result);
      }, failCallback);
    }, failCallback
  );
}