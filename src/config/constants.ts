// 后端配置选项
export const customBackendDirectives = {
  "localhost:25500/sub? 本地版": "http://localhost:25500/sub?",
  "fly-sub.fly.dev/sub?": "https://fly-sub.fly.dev/sub?",
  "sub.koyeb.app/sub?": "https://sub.koyeb.app/sub?",
  "sub.firefly.prod.page/sub?": "https://sub.firefly.prod.page/sub?",
  "render-sub.onrender.com/sub?": "https://render-sub.onrender.com/sub?",
  "flysub.lm-firefly.workers.dev/sub?": "https://flysub.lm-firefly.workers.dev/sub?",
  "sub.lm-firefly.workers.dev/sub?": "https://sub.lm-firefly.workers.dev/sub?",
  "rensub.lm-firefly.workers.dev/sub?": "https://rensub.lm-firefly.workers.dev/sub?",
  "blitz.lm-firefly.workers.dev/sub?": "https://blitz.lm-firefly.workers.dev/sub?",
};

export const clashDnsOptions = {
  "默认不开启TUN/TAP": "",
  tap: "tap",
  "win-tun": "win-tun",
  "linux-tun": "linux-tun",
  "meta-tun": "meta-tun",
};
