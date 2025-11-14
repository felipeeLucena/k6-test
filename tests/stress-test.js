import http from 'k6/http';
import { check, sleep } from 'k6';
import { BASE_URL } from '../src/config.js';

export const options = {
  stages: [
    { duration: '20s', target: 10 },
    { duration: '20s', target: 30 },
    { duration: '20s', target: 50 },
    { duration: '20s', target: 80 },
    { duration: '20s', target: 0 },
  ],
  thresholds: {
    http_req_duration: ['p(95)<800'],
    http_req_failed: ['rate<0.05'],
  },
};

export default function () {
  const res = http.get(`${BASE_URL}/posts`);

  check(res, {
    'status 200': (r) => r.status === 200,
  });

  sleep(1);
}
