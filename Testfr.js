import http from 'k6/http';
import { check } from 'k6';

const fileData = open('/qa2.jpg', 'b'); // Ảnh đưuọc để trong cùng thư mục với script k6

export let options = {
    vus: 200,
    iterations: 1000,
};

export default function () {
    const url = 'https://hrmtest.thinhcuong.vn/face_recognize/api/recognize';

    const headers = {
        'Authorization': 'Bearer ', // Thêm token sau Bearer
        'Cookie': 'session_id=0c79dcdeac25ff267b4cd60273e49ade4081f324',
    };

    const payload = {
        files: http.file(fileData, 'file.jpg'),
        long: '105.79197163079141',
        lat: '20.99981860408374',
    };

    let res = http.post(url, payload, { headers });

    check(res, {
        'status is 200': (r) => r.status === 200,
        'response has flag': (r) => r.body.includes('"flag"'),
    });

    console.log(res.body);
}
