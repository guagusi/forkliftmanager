const https = require('https');
const fs = require('fs');
const path = require('path');

const imageUrl = 'https://lh3.googleusercontent.com/rd-gg-dl/ABS2GSnCprK3PsEQ2dDQwrAUQvD89ZhqwcDFGw1D5ALUA5193DFQUlXiFhaPCxOjrpVnT3qQnsxHKrifQvylKZOk7JmLakonateytSeAzgqODMmWDseMtP76nPp1cIr-S9lt1HgWumcl6YWdc_6x2O9j3Ry5-vcnz1LliKo5R9WSX3gik_e1U4IvhvgHwmogUwepVuioSQIxl8xATBg_ln_xevLOmuZ9J7q4CEfvlli3LuV0jyowsjWYX2-Qcz4qju_rIBandpyOm5G8XaBb9MgqM_ChEM8FfSmog3wE5B8meCyGymtGMH9zO51Bqr-4CWgHck2HkElYfD72vDIwG8bEY1_R71s2yzxfNv73As-kzaNY5dbcF0iTcUVNVAtgEC9WmS5UP78UhOs9sTe6VvSy7s5kbTN0gVvwSvqwkybPAxskyXGXudUXHsisDSRs607flZS5fsh4jVjFS3MO06mJNGZVxdj6zLSIYEdOvzg4LVbmTbNqcLVUsoSGG_QI99deezp78hm1ZVXGM1nEgiMGQEEmGe16flYXBshXtt5H5wz3c7rsO94MMPmDLoBNlhwUqTI5vFfd3IFYp6kaku05l9q7vRvfx_J2WEdI9KnI5bBlbaft8OVAyK9PSQBlmzgDVPjvwR2xCN9UOsAiDPrCIYwqOf9CqAQ4YULf7RZ2Dtmow7Xty6UU0WNe5056eT7CmsbxhY-8C0eXFuezxnQW-HKDUjXYNh8hikj-l_FOZupPGpRxeC5_QKmmhWNmLYvgNYRlYB4lRFihTyNqdG7ohS39RFVBfKtgOQ04We4paQ9edtORAnU5mQdYc8O02k5d8gfjiKk7OCP5dTGgRzz35DIu3u1bbXsqM-FWjyjgf9tnUGCvT4Xe_GjZ4h8dt2JttfOg2hwj9-1iyW9NA-3JvxC8SCqIvtYBFFsqXtKbmr-RF59miawR5NQ9IjAF99NOCMKLCbG4x7ZTBgPPW60_ZxRQtAP4XJTr8vb7foRBAjVxjgt3_6D0GVmEque0W5f1NE6bFGGqJ2efGoMcfpLfF7h0bjsKYuRjMaQJSkTleGMw2-jubzIZ4mX6XHwPrhdu3rs5b8H-8bqRLkpN8TLeRwub5hdHY_dIDXfUniaU9RWXHyIkqm2SrY1UPLvGmBbbZRPMTCVsl7bGxVNUfjZSbZt4HqYbd9gKNIlM1MFvrJ3RNJT7xb3gLSc=s1024-rj';

const outputDir = path.join(__dirname, 'public', 'images');
const outputPath = path.join(outputDir, 'battery-icon.png');

// Ensure directory exists
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

const file = fs.createWriteStream(outputPath);

https.get(imageUrl, {
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
  }
}, (response) => {
  if (response.statusCode === 200) {
    response.pipe(file);
    file.on('finish', () => {
      file.close();
      console.log('图片下载成功:', outputPath);
    });
  } else {
    console.error('下载失败，状态码:', response.statusCode);
    fs.unlinkSync(outputPath);
  }
}).on('error', (err) => {
  console.error('下载错误:', err.message);
  fs.unlinkSync(outputPath);
});

