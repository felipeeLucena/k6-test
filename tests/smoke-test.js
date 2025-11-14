import http from 'k6/http';
import { check, sleep } from 'k6';
import { BASE_URL } from '../src/config.js';

export const options = {
  vus: 1,        
  duration: '30s',  
};

export default function () {
  const res = http.get(`${BASE_URL}/posts`);

  check(res, {
    'status é 200': (r) => r.status === 200,
    'resposta em menos de 500ms': (r) => r.timings.duration < 500,
  });

  sleep(1);
}
