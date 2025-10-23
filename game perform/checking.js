import https from 'k6/http';
import { check, sleep } from 'k6';

export let options = {
  stages: [
    { duration: '5s', target: 100 }, // Tăng dần lên 100 user trong 5s
    { duration: '15s', target: 100 }, // Giữ 100 user trong 15s
    { duration: '5s', target: 0 }, // Giảm dần về 0
  ],
};

export default function () {
  // Tạo username ngẫu nhiên (giả lập nhiều người chơi)
  const userId = Math.floor(Math.random() * 100) + 1;
  const url = 'https://api.mygame.com/login';
  const payload = JSON.stringify({
    username: `player_${userId}`,
    password: '123456',
  });

  const params = {
    headers: { 'Content-Type': 'application/json' },
  };

  let res = http.post(url, payload, params);

  // Kiểm tra kết quả trả về
  check(res, {
    'status is 200': (r) => r.status === 200,
    'response time < 1000ms': (r) => r.timings.duration < 1000,
  });

  // Giả lập mỗi user đợi 1s trước khi gửi tiếp
  sleep(1);
}
