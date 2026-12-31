export default {
  use:{launchOptions:{executablePath:process.env.CHROMIUM_PATH}},
  webServer:process.env.ATLAS_TEST ? {
    reuseExistingServer:true,command:"node node_modules/vite/bin/vite.js preview --bypass-lock --host 127.0.0.1 --port 4288 --strictPort --base /dc-reimagined/",
    url:"http://127.0.0.1:4288/dc-reimagined/"
  }:process.env.LOGIN_TEST ? {command:"node node_modules/vite/bin/vite.js preview --bypass-lock --outDir login-dist --host 127.0.0.1 --port 4173 --strictPort",url:"http://127.0.0.1:4173"}:undefined
};
