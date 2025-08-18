export function doRequest(
  method: string,
  endpoint: string,
  authToken: string | null,
  data: any,
  successCallback: (response: any) => void,
  failCallback: (reason: any) => void
) {
  const BASE_URL = `https://dwt-test.resf.pe.kr:57394`;

  const options: any = {
    method: method,
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json"
    }
  };
  if (!(method in ['GET', 'OPTIONS']) && data !== null) {
    options['body'] = JSON.stringify(data);
  }
  if (authToken !== null) {
    options['headers']['Authorization'] = `Token ${authToken}`;
  }

  fetch(BASE_URL + endpoint, options).then(
    (response) => {
      response.json().then((result) => {
        response.ok ? successCallback(result) : failCallback(result);
      }, failCallback);
    }, failCallback
  );
}